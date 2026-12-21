import { getPostgresPool } from "../pool.postgres"
import { InvisibleParticipantId, InvisibleParticipantStatus } from "./invisible.types"

const client = getPostgresPool()

export async function createInvisibleGroup(): Promise<string> {
	const groupResult = await client.query(
		`INSERT INTO invisible_groups DEFAULT VALUES
		RETURNING id`
	)

	const groupId: string = groupResult.rows[0].id

	return groupId
};

export async function addParticipantsToGroup(groupId: string, names: string[], shuffledNames: string[]): Promise<InvisibleParticipantId[]> {
	const values: string[] = []
    const params: string[] = []

	names.forEach((name, index) => {
        const offset = index * 3
        values.push(`($${offset + 1}, $${offset + 2}, $${offset + 3})`)
        params.push(groupId, name, shuffledNames[index])
    })

	// Insert participants and their assignments
	const query = `
        INSERT INTO invisible_participants
            (group_id, name, assigned_to)
        VALUES ${values.join(", ")}
        RETURNING id, name
    `

	const result = await client.query(query, params)

	return result.rows
}

export async function getGroupParticipants(groupId: string): Promise<InvisibleParticipantStatus[] | null> {
	const groupExists = await client.query(
        `SELECT 1 FROM invisible_groups WHERE id = $1`,
        [groupId]
    )

    if (groupExists.rowCount === 0) {
        return null
    }
	
	const result = await client.query(`
		SELECT id, name, checked
        FROM invisible_participants
        WHERE group_id = $1
        ORDER BY name ASC
		`,[groupId]
    )

	return result.rows
}

export async function getInvisibleAssignment(participantId: string): Promise<String | null> {
	const result = await client.query(
        `UPDATE invisible_participants
         SET checked = TRUE
         WHERE id = $1
         RETURNING assigned_to`,
        [participantId]
    )

    if (result.rowCount === 0) {
        return null
    }

	return result.rows[0].assigned_to
}

export async function deleteInvisibleGroup(groupId: string): Promise<boolean> {
	const result = await client.query(
        `DELETE FROM invisible_groups
         WHERE id = $1
         RETURNING id`,
        [groupId]
    )

    return (result.rowCount ?? 0) > 0
}