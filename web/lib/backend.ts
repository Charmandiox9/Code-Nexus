import "server-only";
import type { SignInProfile } from "./session";
import type { Locale } from "./i18n";

export type LessonExample = {
  id: string;
  title: string;
  explanation: string;
  code: string;
  expectedOutput: string;
  previewHtml?: string | null;
};

export type LessonLabFile = { path: string; content: string };

export type LessonExercise = {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  initialCode: string;
  expectedOutput: string;
  previewHtml?: string | null;
  labFiles?: LessonLabFile[] | null;
};

export type UnitExamQuestion = {
  id: string;
  prompt: string;
  codeSnippet?: string | null;
  options: string[];
};

export type UnitExamPracticalTask = {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  initialCode: string;
  expectedOutput: string;
  previewHtml?: string | null;
  labFiles?: LessonLabFile[] | null;
};

export type UnitExam = {
  id: string;
  conceptId: string;
  title: string;
  description: string;
  passingScore: number;
  xpReward: number;
  theoryQuestions: UnitExamQuestion[];
  practicalTasks: UnitExamPracticalTask[];
};

export type Lesson = {
  id: string;
  title: string;
  type: string;
  xpReward: number;
  orderIndex: number;
  content?: {
    instructions?: string | null;
    theory?: string | null;
    context?: string | null;
    comparison?: string | null;
    previewHtml?: string | null;
    initialCode?: string | null;
    expectedOutput?: string | null;
    examples?: LessonExample[] | null;
    exercises?: LessonExercise[] | null;
    labFiles?: LessonLabFile[] | null;
  } | null;
  language?: { slug: string; name?: string } | null;
};

export type Concept = {
  id: string;
  slug: string;
  title: string;
  description: string;
  orderIndex: number;
  lessons: Lesson[];
  exam?: UnitExam | null;
};

export type LessonExerciseProgress = {
  lessonId: string;
  status: string;
  completedExercises: string[];
  updatedAt: string;
};

export type UnitExamProgress = {
  examId: string;
  passed: boolean;
  theoryScore: number;
  theoryPassed: boolean;
  passedPracticals: string[];
  attemptsCount: number;
};

export type LearningProgress = {
  completedLessons: string[];
  lessonProgress: LessonExerciseProgress[];
  examProgress: UnitExamProgress[];
};

export type UnitExamQuestionFeedback = {
  questionId: string;
  correct: boolean;
  selectedIndex: number;
  correctIndex: number;
  explanation: string;
};

export type UnitExamTheoryResult = {
  examId: string;
  theoryScore: number;
  passingScore: number;
  theoryPassed: boolean;
  examPassed: boolean;
  xpAwarded: number;
  questionResults: UnitExamQuestionFeedback[];
};

export type Profile = {
  level: number;
  xp: number;
  currentStreak: number;
  completedLessons: string[];
  user: { id: string; username: string; displayName?: string | null; defaultDisplayName?: string; avatarUrl?: string | null } | null;
};

const endpoint = process.env.BACKEND_GRAPHQL_URL ?? "http://localhost:3000/graphql";

export class SessionExpiredError extends Error {
  constructor() { super("La sesión venció. Inicia sesión otra vez."); }
}

export async function queryBackend<T>(query: string, variables?: Record<string, unknown>, token?: string): Promise<T> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  if (!response.ok) throw new Error(`CodeNexus API respondió ${response.status}`);
  const payload = (await response.json()) as { data?: T; errors?: { message: string }[] };
  if (payload.errors?.length) throw new Error(payload.errors[0].message);
  if (!payload.data) throw new Error("CodeNexus API no devolvió datos");
  return payload.data;
}

export async function getCurriculum(languageSlug?: string, locale: Locale = "es") {
  const data = await queryBackend<{ concepts: Concept[] }>(`query WebCurriculum($languageSlug: String, $locale: String) {
    concepts(languageSlug: $languageSlug, locale: $locale) {
      id slug title description orderIndex
      lessons {
        id title type xpReward orderIndex
        ${languageSlug ? `content {
          instructions theory context comparison initialCode expectedOutput previewHtml labFiles { path content }
          examples { id title explanation code expectedOutput previewHtml }
          exercises { id title prompt hint initialCode expectedOutput previewHtml labFiles { path content } }
        }` : ''}
        language { slug name }
      }
      exam {
        id conceptId title description passingScore xpReward
        ${languageSlug ? `theoryQuestions { id prompt codeSnippet options }
        practicalTasks { id title prompt hint initialCode expectedOutput previewHtml labFiles { path content } }` : ''}
      }
    }
  }`, { languageSlug, locale });
  return data.concepts;
}

export async function validateWebSession(userId: string, token: string) {
  const data = await queryBackend<{ validateWebSession: boolean }>(`query ValidateWebSession($userId: String!) {
    validateWebSession(userId: $userId)
  }`, { userId }, token);
  return data.validateWebSession;
}

export async function getProfile(userId: string, token: string, signInProfile?: SignInProfile | null) {
  if (!(await validateWebSession(userId, token))) throw new SessionExpiredError();
  const data = await queryBackend<{ gamificationProfile: Profile }>(`query WebProfile($userId: String!) {
    gamificationProfile(userId: $userId) {
      level xp currentStreak completedLessons
      user { id username displayName avatarUrl }
    }
  }`, { userId }, token);
  const profile = data.gamificationProfile;
  if (!profile.user) return profile;
  const defaultDisplayName = signInProfile?.displayName || profile.user.username;
  return {
    ...profile,
    user: {
      ...profile.user,
      username: profile.user.displayName || defaultDisplayName,
      defaultDisplayName,
      avatarUrl: signInProfile ? signInProfile.avatarUrl : profile.user.avatarUrl,
    },
  };
}

export async function updateDisplayName(userId: string, displayName: string | null, token: string) {
  const data = await queryBackend<{ updateUser: { id: string; displayName: string | null } }>(`mutation WebUpdateDisplayName($input: UpdateUserInput!) {
    updateUser(input: $input) { id displayName }
  }`, { input: { id: userId, displayName } }, token);
  return data.updateUser;
}

export async function getLearningProgress(userId: string, token: string): Promise<LearningProgress> {
  if (!(await validateWebSession(userId, token))) throw new SessionExpiredError();
  const data = await queryBackend<{ learningProgress: LearningProgress }>(`query WebLearningProgress($userId: String!) {
    learningProgress(userId: $userId) {
      completedLessons
      lessonProgress { lessonId status completedExercises updatedAt }
      examProgress { examId passed theoryScore theoryPassed passedPracticals attemptsCount }
    }
  }`, { userId }, token);
  return data.learningProgress;
}

export async function submitUnitExamTheory(
  examId: string,
  answers: { questionId: string; selectedIndex: number }[],
  token: string,
  locale: Locale = "es",
): Promise<UnitExamTheoryResult> {
  const data = await queryBackend<{ submitUnitExamTheory: UnitExamTheoryResult }>(`mutation WebSubmitUnitExamTheory($examId: String!, $answers: [ExamTheoryAnswerInput!]!, $locale: String) {
    submitUnitExamTheory(input: { examId: $examId, answers: $answers, locale: $locale }) {
      examId
      theoryScore
      passingScore
      theoryPassed
      examPassed
      xpAwarded
      questionResults {
        questionId
        correct
        selectedIndex
        correctIndex
        explanation
      }
    }
  }`, { examId, answers, locale }, token);
  return data.submitUnitExamTheory;
}
