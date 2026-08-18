"use client";

import Link from "next/link";
import { useState } from "react";
import { useCommitments } from "@/lib/useCommitments";
import {
  CATEGORIES,
  categoryOf,
  conflictedIds,
  findConflicts,
  formatWhen,
  needsOutcome,
  relativeTime,
  tokensToUsd,
  upcoming,
  type Commitment,
} from "@/lib/commitments";

export default function PlanPage() {
  const { commitments, tokens, ready, error, ownerKey, add, setStatus, remove } =
    useCommitments();
  const [showForm, setShowForm] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const next7 = upcoming(commitments, 7);
  const clashIds = conflictedIds(commitments);
  const clashes = findConflicts(commitments);
  const awaiting = needsOutcome(commitments);

  async function mark(c: Commitment, status: "made_it" | "missed") {
    setBusy(true);
    try {
      const awarded = await setStatus(c.id, status);
      if (awarded > 0) {
        setFlash(`+${awarded} tokens — that's ${tokensToUsd(awarded)}`);
      } else if (status === "missed") {
        setFlash("Logged. Missing one is information, not a verdict.");
      }
      setTimeout(() => setFlash(null), 4000);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex-1 flex flex-col items-center gap-5 px-4 py-8">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-extrabold text-[var(--xp-gold)]">
          What&apos;s Coming Up
        </h1>
        <p className="mt-1 text-[var(--ink-dim)]">
          Everything you&apos;ve committed to, in one place.
        </p>
      </div>

      {/* token balance — real money, so it gets prominence */}
      <div className="panel w-full max-w-md p-5 flex items-center justify-between">
        <div>
          <div className="text-sm text-[var(--ink-dim)]">Tokens earned</div>
          <div className="font-heading text-3xl font-bold text-[var(--xp-gold)]">
            {ready ? tokens : "—"}
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-[var(--ink-dim)]">Worth</div>
          <div className="font-heading text-2xl">{tokensToUsd(tokens)}</div>
        </div>
      </div>

      {flash && (
        <div
          className="w-full max-w-md rounded-2xl p-4 text-center font-heading"
          style={{
            background: "rgba(126,224,139,0.14)",
            color: "var(--interpersonal-green)",
          }}
        >
          {flash}
        </div>
      )}

      {error && (
        <div className="panel w-full max-w-md p-4 text-sm text-[var(--crisis-red)]">
          {error}
        </div>
      )}

      {/* clash warning — the whole point of the module */}
      {clashes.length > 0 && (
        <div
          className="w-full max-w-md rounded-2xl p-5 border"
          style={{
            borderColor: "var(--distress-orange)",
            background: "rgba(255,145,102,0.1)",
          }}
        >
          <div className="font-heading font-bold text-[var(--distress-orange)]">
            ⚠ Two things overlap
          </div>
          <div className="mt-2 flex flex-col gap-2 text-sm">
            {clashes.map(([a, b]) => (
              <div key={`${a.id}-${b.id}`}>
                <strong>{a.title}</strong> and <strong>{b.title}</strong> are at the
                same time on {formatWhen(a.startsAt).split(",")[0]}.
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--ink-dim)]">
            Better to find out now than on the day. Move one, or decide which one
            wins.
          </p>
        </div>
      )}

      {/* did you make it? */}
      {awaiting.length > 0 && (
        <div className="panel w-full max-w-md p-5">
          <h2 className="font-heading text-lg font-bold mb-1">Did you make it?</h2>
          <p className="text-sm text-[var(--ink-dim)] mb-3">
            No wrong answer — this just keeps the list honest.
          </p>
          <div className="flex flex-col gap-3">
            {awaiting.slice(0, 4).map((c) => (
              <div key={c.id} className="rounded-2xl bg-black/25 p-4">
                <div className="font-semibold">
                  {categoryOf(c.category).emoji} {c.title}
                </div>
                <div className="text-xs text-[var(--ink-dim)]">
                  {formatWhen(c.startsAt)}
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => mark(c, "made_it")}
                    disabled={busy}
                    className="btn-primary font-heading flex-1 py-2.5 text-sm disabled:opacity-50"
                  >
                    I made it
                  </button>
                  <button
                    onClick={() => mark(c, "missed")}
                    disabled={busy}
                    className="btn-game font-heading flex-1 py-2.5 text-sm disabled:opacity-50"
                  >
                    I missed it
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* next 7 days */}
      <div className="panel w-full max-w-md p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-heading text-lg font-bold">Next 7 days</h2>
          <span className="text-sm text-[var(--ink-dim)]">{next7.length}</span>
        </div>

        {!ready ? (
          <p className="text-[var(--ink-dim)] text-sm">Loading…</p>
        ) : next7.length === 0 ? (
          <p className="text-[var(--ink-dim)] text-sm">
            Nothing scheduled. Add the next thing you&apos;ve said yes to.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {next7.map((c) => {
              const cat = categoryOf(c.category);
              const clashing = clashIds.has(c.id);
              return (
                <div
                  key={c.id}
                  className="rounded-2xl bg-black/25 border p-4"
                  style={{
                    borderColor: clashing
                      ? "var(--distress-orange)"
                      : "rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl shrink-0">{cat.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold leading-tight">{c.title}</div>
                      <div className="text-xs text-[var(--ink-dim)] mt-0.5">
                        {formatWhen(c.startsAt)} · {relativeTime(c.startsAt)}
                      </div>
                      {c.why && (
                        <div className="text-xs text-[var(--ink-dim)] mt-1 italic">
                          {c.why}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => remove(c.id)}
                      aria-label={`Delete ${c.title}`}
                      className="text-xs text-[var(--ink-dim)] hover:text-[var(--crisis-red)] shrink-0"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <button
          onClick={() => setShowForm((v) => !v)}
          className="btn-primary font-heading w-full mt-4 py-3"
        >
          {showForm ? "Close" : "+ Add a commitment"}
        </button>
      </div>

      {showForm && (
        <AddForm
          onAdd={async (input) => {
            await add(input);
            setShowForm(false);
            setFlash("Added. It'll show up in your calendar shortly.");
            setTimeout(() => setFlash(null), 4000);
          }}
        />
      )}

      {/* calendar subscription — how reminders actually arrive */}
      {ready && ownerKey && <CalendarSetup ownerKey={ownerKey} />}

      <Link href="/" className="btn-game font-heading px-6 py-3">
        ← Back to Quest
      </Link>
    </main>
  );
}

function AddForm({
  onAdd,
}: {
  onAdd: (input: {
    title: string;
    why?: string;
    category?: string;
    startsAt: string;
    remind24h: boolean;
    remindMorning: boolean;
    remind1h: boolean;
  }) => Promise<void>;
}) {
  const [title, setTitle] = useState("");
  const [why, setWhy] = useState("");
  const [category, setCategory] = useState("other");
  const [when, setWhen] = useState("");
  const [r24, setR24] = useState(true);
  const [rMorning, setRMorning] = useState(true);
  const [r1, setR1] = useState(true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const canSave = title.trim().length > 0 && when.length > 0;

  return (
    <div className="panel w-full max-w-md p-5">
      <h2 className="font-heading text-lg font-bold mb-3">New commitment</h2>

      <label className="block text-sm text-[var(--ink-dim)]" htmlFor="c-title">
        What is it?
      </label>
      <input
        id="c-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Personal training with Mike"
        className="mt-1 w-full rounded-2xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-[var(--xp-gold)]"
      />

      <label className="block mt-4 text-sm text-[var(--ink-dim)]" htmlFor="c-when">
        When?
      </label>
      <input
        id="c-when"
        type="datetime-local"
        value={when}
        onChange={(e) => setWhen(e.target.value)}
        className="mt-1 w-full rounded-2xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-[var(--xp-gold)]"
      />

      <div className="mt-4 text-sm text-[var(--ink-dim)]">Type</div>
      <div className="mt-2 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`rounded-2xl border px-3 py-2 text-sm transition-all ${
              category === c.id
                ? "border-[var(--xp-gold)] bg-[rgba(255,200,87,0.15)]"
                : "border-white/10"
            }`}
          >
            {c.emoji} {c.label}
          </button>
        ))}
      </div>

      <label className="block mt-4 text-sm text-[var(--ink-dim)]" htmlFor="c-why">
        Why does it matter? (optional)
      </label>
      <input
        id="c-why"
        value={why}
        onChange={(e) => setWhy(e.target.value)}
        placeholder="I've cancelled twice already"
        className="mt-1 w-full rounded-2xl bg-black/30 border border-white/10 px-4 py-3 outline-none focus:border-[var(--xp-gold)]"
      />

      <div className="mt-4 text-sm text-[var(--ink-dim)]">Remind me</div>
      <div className="mt-2 flex flex-col gap-2">
        {[
          { on: r24, set: setR24, label: "24 hours before" },
          { on: rMorning, set: setRMorning, label: "The morning of" },
          { on: r1, set: setR1, label: "1 hour before" },
        ].map((r) => (
          <button
            key={r.label}
            onClick={() => r.set(!r.on)}
            className={`rounded-2xl border px-4 py-3 text-left text-sm transition-all ${
              r.on
                ? "border-[var(--xp-gold)] bg-[rgba(255,200,87,0.12)]"
                : "border-white/10 opacity-60"
            }`}
          >
            {r.on ? "✓" : "○"} {r.label}
          </button>
        ))}
      </div>

      {err && <p className="mt-3 text-sm text-[var(--crisis-red)]">{err}</p>}

      <button
        onClick={async () => {
          setSaving(true);
          setErr(null);
          try {
            await onAdd({
              title,
              why: why || undefined,
              category,
              startsAt: new Date(when).toISOString(),
              remind24h: r24,
              remindMorning: rMorning,
              remind1h: r1,
            });
          } catch (e) {
            setErr(e instanceof Error ? e.message : "Could not save");
          } finally {
            setSaving(false);
          }
        }}
        disabled={!canSave || saving}
        className="btn-primary font-heading w-full mt-5 py-3 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {saving ? "Saving…" : "Save commitment"}
      </button>
    </div>
  );
}

function CalendarSetup({ ownerKey }: { ownerKey: string }) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  const url =
    typeof window !== "undefined"
      ? `${window.location.origin}/api/calendar/${ownerKey}`
      : "";
  const webcal = url.replace(/^https?:/, "webcal:");

  return (
    <div className="panel w-full max-w-md p-5">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left flex items-center justify-between"
      >
        <span className="font-heading text-lg font-bold">🔔 Turn on reminders</span>
        <span className="text-[var(--ink-dim)]">{open ? "−" : "+"}</span>
      </button>

      {open && (
        <>
          <p className="text-sm text-[var(--ink-dim)] mt-2">
            Add this to your phone&apos;s calendar once, and every commitment shows
            up automatically with alerts. You only do this a single time.
          </p>

          <a
            href={webcal}
            className="btn-primary font-heading block text-center w-full mt-4 py-3"
          >
            Add to my calendar
          </a>

          <button
            onClick={() => {
              navigator.clipboard?.writeText(url);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="btn-game font-heading w-full mt-2 py-2.5 text-sm"
          >
            {copied ? "Copied ✓" : "Copy the link instead"}
          </button>

          <details className="mt-4">
            <summary className="text-sm text-[var(--ink-dim)] cursor-pointer">
              If the button doesn&apos;t work
            </summary>
            <ol className="text-sm text-[var(--ink-dim)] mt-2 list-decimal pl-5 space-y-1">
              <li>Copy the link above</li>
              <li>
                iPhone: Settings → Apps → Calendar → Calendar Accounts → Add Account
                → Other → Add Subscribed Calendar
              </li>
              <li>Paste the link and save</li>
            </ol>
          </details>

          <p className="mt-3 text-xs text-[var(--ink-dim)]">
            Keep this link private — anyone who has it can see your commitments.
          </p>
        </>
      )}
    </div>
  );
}
