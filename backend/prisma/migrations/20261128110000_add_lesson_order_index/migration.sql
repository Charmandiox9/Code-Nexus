-- Add an explicit pedagogical order to lessons without changing their IDs or progress rows.
ALTER TABLE "lessons" ADD COLUMN "orderIndex" INTEGER NOT NULL DEFAULT 0;

-- Keep the previous XP-based ordering as a deterministic starting point until
-- the non-destructive seeder writes the declared order from each course seed.
WITH ranked_lessons AS (
  SELECT "id",
         ROW_NUMBER() OVER (PARTITION BY "conceptId" ORDER BY "xpReward" ASC, "id" ASC) AS "rank"
  FROM "lessons"
)
UPDATE "lessons" AS lesson
SET "orderIndex" = ranked_lessons."rank"
FROM ranked_lessons
WHERE lesson."id" = ranked_lessons."id";
