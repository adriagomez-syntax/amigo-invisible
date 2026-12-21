export class GroupNotfound extends Error {
	status = 404
	constructor(id: string) {
		super(`Group with ID ${id} not found!`)
	}
}

export class ParticipantNotfound extends Error {
	status = 404
	constructor(id: string) {
		super(`Participant with ID ${id} not found!`)
	}
}