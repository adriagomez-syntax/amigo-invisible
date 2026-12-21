import { ValidationError } from "../utils/errors"
import { checkValidUUID } from "../utils/utils"
import { GroupNotfound, ParticipantNotfound } from "./invisible.errors"
import { addParticipantsToGroup, createInvisibleGroup, deleteInvisibleGroup, getGroupParticipants, getInvisibleAssignment } from "./invisible.repo"
import { GroupCreated, InvisibleParticipantStatus } from "./invisible.types"

export async function createGroup(names: unknown): Promise<GroupCreated> {

	if (!Array.isArray(names) || !names.every((name): name is string => typeof name === "string")) {
        throw new ValidationError("Names must be an array of strings")
    }

    if (names.length < 2) {
        throw new ValidationError("At least two participants are required")
    }

    if (names.some(name => name.trim().length === 0)) {
        throw new ValidationError("Participant names cannot be empty")
    }
	
	const groupId = await createInvisibleGroup()

	// Shuffle participants to generate assignments
	const shuffledNames = [...names]

	for (let i = shuffledNames.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffledNames[i], shuffledNames[j]] = [shuffledNames[j], shuffledNames[i]]
	}

	// Prevent participants from drawing themselves
	// Retry with a new shuffle if necessary
	let validAssignment = false

	for (let attempt = 0; attempt < 1000; attempt++) {
		for (let i = shuffledNames.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[shuffledNames[i], shuffledNames[j]] = [shuffledNames[j], shuffledNames[i]]
		}

		validAssignment = names.every((name, index) => name !== shuffledNames[index])

		if (validAssignment) break
	}

	if (!validAssignment) {
		throw new Error("Could not generate a valid assignment")
	}

	const response = await addParticipantsToGroup(groupId, names, shuffledNames)
	
	return {
		id: groupId,
		participants: response
	}
}

export async function getParticipants(groupId: unknown): Promise<InvisibleParticipantStatus[]> {
	if (!checkValidUUID(groupId)) {
        throw new ValidationError("Invalid group ID")
    }

	const participants = await getGroupParticipants(groupId)
	if (participants === null) {
        throw new GroupNotfound(groupId)
    }

	return participants
}

export async function getAssingment(participantId: unknown): Promise<String> {
	if (!checkValidUUID(participantId)) {
        throw new ValidationError("Invalid participant ID")
    }

	const assignedName = await getInvisibleAssignment(participantId)
	if (assignedName === null) {
        throw new ParticipantNotfound(participantId);
    }

	return assignedName
}

export async function deleteGroup(groupId: unknown): Promise<void> {
	if (!checkValidUUID(groupId)) {
        throw new ValidationError("Invalid group ID")
    }

	const res = await deleteInvisibleGroup(groupId)
	if (!res) throw new GroupNotfound(groupId)
}