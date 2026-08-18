"use client";

// Profile + progress state, persisted to localStorage and shared app-wide
// through context. Context matters here: the header, the quiz, and the profile
// page all read and write the same profile, so per-component useState would let
// them drift out of sync.
//
// Deliberately local-only for now: it works instantly with no auth friction.
// The shape mirrors what a Supabase `profiles` row will hold, so syncing this
// to Postgres later is a lift-and-shift rather than a rewrite.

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
  todayKey,
} from "./progress";

const STORAGE_KEY = "dbt-quest:profile:v1";

export type DiaryEntry = {
  date: string;
  mood: number;
  note: string;
  skillsUsed: string;
};

export type Profile = {
  handle: string;
  avatar: string;
  xp: number;
  /** Question ids already answered correctly — XP is awarded once each. */
  answered: string[];
  diary: DiaryEntry[];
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

type ProfileContextValue = {
  profile: Profile;
  ready: boolean;
  setHandle: (handle: string) => void;
  setAvatar: (avatar: string) => void;
  awardForQuestion: (questionId: string, firstTry: boolean) => number;
  saveDiary: (entry: Omit<DiaryEntry, "date">) => number;
  reset: () => void;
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

  /**
   * Award XP for a correct answer. Returns the XP actually granted — 0 if this
   * question was already answered correctly before, so XP can't be farmed by
   * replaying the same question. Full credit for a first-try correct answer,
   * partial credit if it took a retry.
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

  const reset = useCallback(() => {
    const fresh = emptyProfile();
    save(fresh);
    setProfile(fresh);
  }, []);

  return (
    <ProfileContext.Provider
      value={{
        profile,
        ready,
        setHandle,
        setAvatar,
        awardForQuestion,
        saveDiary,
        reset,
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
