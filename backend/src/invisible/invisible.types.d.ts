export interface InvisibleParticipant extends InvisibleParticipantStatus {
    assigned_to: string
}

export interface InvisibleParticipantStatus {
	id: string
    name: string
    checked: boolean
}

export interface InvisibleParticipantId {
    id: string
    name: string
}

export interface GroupCreated {
    id: string
    participants: InvisibleParticipantId[]
}
