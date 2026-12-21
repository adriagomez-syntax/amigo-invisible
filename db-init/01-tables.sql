CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE invisible_groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE invisible_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id UUID NOT NULL REFERENCES invisible_groups(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    assigned_to VARCHAR(255) NOT NULL,
    checked BOOLEAN NOT NULL DEFAULT FALSE
);