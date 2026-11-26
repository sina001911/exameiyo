-- Add per-exam negative-marking factor (points deducted per wrong objective answer).
ALTER TABLE exams ADD COLUMN negative_score REAL NOT NULL DEFAULT 0;