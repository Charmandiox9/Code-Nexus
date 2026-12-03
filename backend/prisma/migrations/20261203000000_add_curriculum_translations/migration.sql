ALTER TABLE "languages" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE "concepts" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE "lessons" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE "unit_exams" ADD COLUMN "translations" JSONB NOT NULL DEFAULT '{}'::jsonb;
