-- Additive, idempotent migration for curriculum archiving, multi-exercise progress, and unit exams.

-- AlterTable: concepts
ALTER TABLE "concepts" ADD COLUMN IF NOT EXISTS "isArchived" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable: lessons
ALTER TABLE "lessons" ADD COLUMN IF NOT EXISTS "isArchived" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable: user_lesson_progress
ALTER TABLE "user_lesson_progress" ADD COLUMN IF NOT EXISTS "completedExercises" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "user_lesson_progress" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateTable: unit_exams
CREATE TABLE IF NOT EXISTS "unit_exams" (
    "id" TEXT NOT NULL,
    "conceptId" TEXT NOT NULL,
    "languageId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "passingScore" INTEGER NOT NULL DEFAULT 70,
    "xpReward" INTEGER NOT NULL DEFAULT 100,
    "theoryQuestions" JSONB NOT NULL,
    "practicalTasks" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "unit_exams_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX IF NOT EXISTS "unit_exams_conceptId_key" ON "unit_exams"("conceptId");

-- CreateTable: user_unit_exam_progress
CREATE TABLE IF NOT EXISTS "user_unit_exam_progress" (
    "userId" TEXT NOT NULL,
    "examId" TEXT NOT NULL,
    "passed" BOOLEAN NOT NULL DEFAULT false,
    "theoryScore" INTEGER NOT NULL DEFAULT 0,
    "theoryPassed" BOOLEAN NOT NULL DEFAULT false,
    "theoryAnswers" JSONB NOT NULL DEFAULT '{}',
    "passedPracticals" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "attemptsCount" INTEGER NOT NULL DEFAULT 0,
    "passedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_unit_exam_progress_pkey" PRIMARY KEY ("userId", "examId")
);

-- AddForeignKey
DO $$
BEGIN
    ALTER TABLE "unit_exams" ADD CONSTRAINT "unit_exams_conceptId_fkey" FOREIGN KEY ("conceptId") REFERENCES "concepts"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;

-- AddForeignKey
DO $$
BEGIN
    ALTER TABLE "unit_exams" ADD CONSTRAINT "unit_exams_languageId_fkey" FOREIGN KEY ("languageId") REFERENCES "languages"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;

-- AddForeignKey
DO $$
BEGIN
    ALTER TABLE "user_unit_exam_progress" ADD CONSTRAINT "user_unit_exam_progress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;

-- AddForeignKey
DO $$
BEGIN
    ALTER TABLE "user_unit_exam_progress" ADD CONSTRAINT "user_unit_exam_progress_examId_fkey" FOREIGN KEY ("examId") REFERENCES "unit_exams"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;
