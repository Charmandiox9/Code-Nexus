import "server-only";

export type Lesson = {
  id: string;
  title: string;
  type: string;
  xpReward: number;
  orderIndex: number;
  content?: {
    instructions?: string | null;
    theory?: string | null;
    initialCode?: string | null;
    expectedOutput?: string | null;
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
};

export type Profile = {
  level: number;
  xp: number;
  currentStreak: number;
  completedLessons: string[];
  user: { id: string; username: string; avatarUrl?: string | null } | null;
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

export async function getCurriculum() {
  const data = await queryBackend<{ concepts: Concept[] }>(`query WebCurriculum {
    concepts {
      id title description orderIndex
      lessons {
        id title type xpReward orderIndex
        content { instructions theory initialCode expectedOutput }
        language { slug name }
      }
    }
  }`);
  return data.concepts;
}

export async function validateWebSession(userId: string, token: string) {
  const data = await queryBackend<{ validateWebSession: boolean }>(`query ValidateWebSession($userId: String!) {
    validateWebSession(userId: $userId)
  }`, { userId }, token);
  return data.validateWebSession;
}

export async function getProfile(userId: string, token: string) {
  if (!(await validateWebSession(userId, token))) throw new SessionExpiredError();
  const data = await queryBackend<{ gamificationProfile: Profile }>(`query WebProfile($userId: String!) {
    gamificationProfile(userId: $userId) {
      level xp currentStreak completedLessons
      user { id username avatarUrl }
    }
  }`, { userId }, token);
  return data.gamificationProfile;
}
