"use client";

import { useCallback, useEffect, useState } from "react";
import type { Commitment, CommitmentStatus } from "./commitments";

const OWNER_KEY_STORAGE = "dbt-quest:owner-key:v1";

/**
 * The owner key is a random per-device secret. It scopes every API call and
 * forms the private calendar-feed URL, so it should be treated as a bearer
 * token — anyone with it can read this person's commitments.
 */
export function getOwnerKey(): string {
  if (typeof window === "undefined") return "";
  let key = window.localStorage.getItem(OWNER_KEY_STORAGE);
  if (!key) {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    key = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    window.localStorage.setItem(OWNER_KEY_STORAGE, key);
  }
  return key;
}

export type NewCommitment = {
  title: string;
  why?: string;
  category?: string;
  location?: string;
  startsAt: string;
  endsAt?: string | null;
  remind24h?: boolean;
  remindMorning?: boolean;
  remind1h?: boolean;
};

export function useCommitments() {
  const [commitments, setCommitments] = useState<Commitment[]>([]);
  const [tokens, setTokens] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ownerKey, setOwnerKey] = useState("");

  const refresh = useCallback(async (key: string) => {
    try {
      const [cRes, tRes] = await Promise.all([
        fetch(`/api/commitments?owner=${key}`, { cache: "no-store" }),
        fetch(`/api/tokens?owner=${key}`, { cache: "no-store" }),
      ]);
      if (!cRes.ok) throw new Error(`commitments: ${cRes.status}`);
      const cJson = await cRes.json();
      setCommitments(cJson.commitments ?? []);
      if (tRes.ok) {
        const tJson = await tRes.json();
        setTokens(tJson.balance ?? 0);
      }
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load your plan");
    }
  }, []);

  useEffect(() => {
    const key = getOwnerKey();
    setOwnerKey(key);
    refresh(key).finally(() => setReady(true));
  }, [refresh]);

  const add = useCallback(
    async (input: NewCommitment) => {
      const res = await fetch(`/api/commitments?owner=${ownerKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error ?? "Could not save that");
      }
      await refresh(ownerKey);
    },
    [ownerKey, refresh],
  );

  /** Returns tokens awarded by this change (0 unless newly marked made_it). */
  const setStatus = useCallback(
    async (id: string, status: CommitmentStatus): Promise<number> => {
      const res = await fetch(`/api/commitments/${id}?owner=${ownerKey}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Could not update that");
      const json = await res.json();
      await refresh(ownerKey);
      return json.tokensAwarded ?? 0;
    },
    [ownerKey, refresh],
  );

  const remove = useCallback(
    async (id: string) => {
      await fetch(`/api/commitments/${id}?owner=${ownerKey}`, { method: "DELETE" });
      await refresh(ownerKey);
    },
    [ownerKey, refresh],
  );

  return {
    commitments,
    tokens,
    ready,
    error,
    ownerKey,
    add,
    setStatus,
    remove,
    refresh: () => refresh(ownerKey),
  };
}
