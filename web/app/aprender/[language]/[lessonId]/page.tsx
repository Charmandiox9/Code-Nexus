import { redirect } from "next/navigation";
export default async function LegacyLesson({ params }: { params: Promise<{ language: string; lessonId: string }> }) { const { language, lessonId } = await params; redirect(`/es/aprender/${language}/${lessonId}`); }
