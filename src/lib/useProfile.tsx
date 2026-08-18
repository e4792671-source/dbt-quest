"use client";

// Profile + progress state, persisted to localStorage and shared app-wide
// through context. Context matters here: the header, the quiz, the daily quest
// and the profile page all read and write the same profile, so per-component
// useState would let them drift out of sync.
//
// Deliberately local-only for now: it works instantly with no auth friction.
// The shape mirrors what a Supabase `profiles` row will hold, so syncing this
// to Postgres later is a lift-and-shift rather than a rewrite.
//
// Adding a NEW field is safe without a migration — `load()` spreads stored data
// over a fresh default profile, so unknown-to-old-data fields get their default.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  XP_PER_CORRECT,
  XP_PER_CORRECT_RETRY,
  XP_PER_DIARY,
  XP_PER_QUEST,
  XP_PER_POSITIVE,
  XP_PER_REVIEW,
  XP_PER_DEARMAN,
  todayKey,
} from "./progress";

const STORAGE_KEY = "dbt-quest:profile:v1";

export type DiaryEntry = {
  date: string;
  mood: number;
  note: string;
  skillsUsed: string;
  /** 0–5. Optional so older entries stay valid. */
  urge?: number;
};

/** Accumulating positives / building mastery — the life-building side of DBT. */
export type PositiveEntry = {
  id: string;
  date: string;
  text: string;
  kind: "positive" | "mastery";
};

export type DearManDraft = {
  id: string;
  date: string;
  situation: string;
  describe: string;
  express: string;
  assert: string;
  reinforce: string;
};

export type Profile = {
  handle: string;
  avatar: string;
  xp: number;
  /** Question ids already answered correctly — XP is awarded once each. */
  answered: string[];
  diary: DiaryEntry[];
  positives: PositiveEntry[];
  dearMan: DearManDraft[];
  /** Dates (YYYY-MM-DD) on which the daily quest was completed. */
  questDays: string[];
  /** questionId -> ISO date it was last reviewed, for spaced repetition. */
  reviewed: Record<string, string>;
  badges: string[];
  /** What you're actually building toward. Optional, free text. */
  values: string;
  createdAt: string;
};

export const AVATARS = ["🦊", "🐢", "🦉", "🐙", "🦋", "🐺", "🦈", "🐝", "🦥", "🐉"];

function emptyProfile(): Profile {
  return {
    handle: "",
    avatar: "🦊",
    xp: 0,
    answered: [],
    diary: [],
    positives: [],
    dearMan: [],
    questDays: [],
    reviewed: {},
    badges: [],
    values: "",
    createdAt: new Date().toISOString(),
  };
}

function load(): Profile {
  if (typeof window === "undefined") return emptyProfile();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProfile();
    const parsed = JSON.parse(raw) as Partial<Profile>;
    return { ...emptyProfile(), ...parsed };
  } catch {
    return emptyProfile();
  }
}

function save(p: Profile) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // Storage full or blocked (private mode) — progress just won't persist.
  }
}

function newId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

type ProfileContextValue = {
  profile: Profile;
  ready: boolean;
  setHandle: (handle: string) => void;
  setAvatar: (avatar: string) => void;
  setValues: (values: string) => void;
  awardForQuestion: (questionId: string, firstTry: boolean) => number;
  recordReview: (questionId: string, correct: boolean) => number;
  saveDiary: (entry: Omit<DiaryEntry, "date">) => number;
  completeQuest: () => number;
  addPositive: (text: string, kind: PositiveEntry["kind"]) => number;
  removePositive: (id: string) => void;
  saveDearMan: (draft: Omit<DearManDraft, "id" | "date">) => number;
  removeDearMan: (id: string) => void;
  grantBadges: (ids: string[]) => void;
  reset: () => void;
  exportJson: () => string;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  // Guards against rendering stored values during hydration, which would
  // mismatch the server-rendered HTML.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProfile(load());
    setReady(true);
  }, []);

  // Keep other tabs/windows in sync.
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === STORAGE_KEY) setProfile(load());
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback((patch: Partial<Profile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      save(next);
      return next;
    });
  }, []);

  const setHandle = useCallback(
    (handle: string) => update({ handle: handle.trim().slice(0, 20) }),
    [update],
  );
  const setAvatar = useCallback((avatar: string) => update({ avatar }), [update]);
  const setValues = useCallback(
    (values: string) => update({ values: values.slice(0, 280) }),
    [update],
  );

  /**
   * Award XP for a correct answer. Returns the XP actually granted — 0 if this
   * question was already answered correctly before, so XP can't be farmed by
   * replaying the same question. Full credit first try, partial on a retry.
   */
  const awardForQuestion = useCallback(
    (questionId: string, firstTry: boolean): number => {
      let granted = 0;
      setProfile((prev) => {
        if (prev.answered.includes(questionId)) return prev;
        granted = firstTry ? XP_PER_CORRECT : XP_PER_CORRECT_RETRY;
        const next: Profile = {
          ...prev,
          xp: prev.xp + granted,
          answered: [...prev.answered, questionId],
          reviewed: { ...prev.reviewed, [questionId]: todayKey() },
        };
        save(next);
        return next;
      });
      return granted;
    },
    [],
  );

  /**
   * Spaced review of a question you already know. Always re-stamps the review
   * date so it drops back down the queue; only a correct answer pays XP.
   */
  const recordReview = useCallback(
    (questionId: string, correct: boolean): number => {
      let granted = 0;
      setProfile((prev) => {
        granted = correct ? XP_PER_REVIEW : 0;
        const next: Profile = {
          ...prev,
          xp: prev.xp + granted,
          reviewed: { ...prev.reviewed, [questionId]: todayKey() },
        };
        save(next);
        return next;
      });
      return granted;
    },
    [],
  );

  /** Save today's diary card. First entry of the day awards XP. */
  const saveDiary = useCallback((entry: Omit<DiaryEntry, "date">): number => {
    let granted = 0;
    const date = todayKey();
    setProfile((prev) => {
      const already = prev.diary.some((d) => d.date === date);
      granted = already ? 0 : XP_PER_DIARY;
      const next: Profile = {
        ...prev,
        xp: prev.xp + granted,
        diary: [{ ...entry, date }, ...prev.diary.filter((d) => d.date !== date)],
      };
      save(next);
      return next;
    });
    return granted;
  }, []);

  /** Mark today's practice quest done. Once per day. */
  const completeQuest = useCallback((): number => {
    let granted = 0;
    const date = todayKey();
    setProfile((prev) => {
      if (prev.questDays.includes(date)) return prev;
      granted = XP_PER_QUEST;
      const next: Profile = {
        ...prev,
        xp: prev.xp + granted,
        questDays: [date, ...prev.questDays],
      };
      save(next);
      return next;
    });
    return granted;
  }, []);

  /** Log something good or something that made you feel capable. */
  const addPositive = useCallback(
    (text: string, kind: PositiveEntry["kind"]): number => {
      const clean = text.trim();
      if (!clean) return 0;
      let granted = 0;
      const date = todayKey();
      setProfile((prev) => {
        // XP for the first few each day, so it stays a habit not a grind.
        const todayCount = prev.positives.filter((p) => p.date === date).length;
        granted = todayCount < 3 ? XP_PER_POSITIVE : 0;
        const next: Profile = {
          ...prev,
          xp: prev.xp + granted,
          positives: [
            { id: newId(), date, text: clean.slice(0, 200), kind },
            ...prev.positives,
          ],
        };
        save(next);
        return next;
      });
      return granted;
    },
    [],
  );

  const removePositive = useCallback((id: string) => {
    setProfile((prev) => {
      const next = { ...prev, positives: prev.positives.filter((p) => p.id !== id) };
      save(next);
      return next;
    });
  }, []);

  const saveDearMan = useCallback(
    (draft: Omit<DearManDraft, "id" | "date">): number => {
      let granted = 0;
      setProfile((prev) => {
        granted = XP_PER_DEARMAN;
        const next: Profile = {
          ...prev,
          xp: prev.xp + granted,
          dearMan: [
            { ...draft, id: newId(), date: todayKey() },
            ...prev.dearMan,
          ].slice(0, 50),
        };
        save(next);
        return next;
      });
      return granted;
    },
    [],
  );

  const removeDearMan = useCallback((id: string) => {
    setProfile((prev) => {
      const next = { ...prev, dearMan: prev.dearMan.filter((d) => d.id !== id) };
      save(next);
      return next;
    });
  }, []);

  const grantBadges = useCallback((ids: string[]) => {
    if (ids.length === 0) return;
    setProfile((prev) => {
      const fresh = ids.filter((id) => !prev.badges.includes(id));
      if (fresh.length === 0) return prev;
      const next = { ...prev, badges: [...prev.badges, ...fresh] };
      save(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    const fresh = emptyProfile();
    save(fresh);
    setProfile(fresh);
  }, []);

  const exportJson = useCallback(() => JSON.stringify(profile, null, 2), [profile]);

  return (
    <ProfileContext.Provider
      value={{
        profile,
        ready,
        setHandle,
        setAvatar,
        setValues,
        awardForQuestion,
        recordReview,
        saveDiary,
        completeQuest,
        addPositive,
        removePositive,
        saveDearMan,
        removeDearMan,
        grantBadges,
        reset,
        exportJson,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error("useProfile must be used inside <ProfileProvider>");
  }
  return ctx;
}
