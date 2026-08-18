"use client";

import { useEffect } from "react";
import { earnedBadgeIds } from "@/lib/badges";
import { useProfile } from "@/lib/useProfile";

/**
 * Badges are derived from the profile, so they can't be "missed" — this just
 * persists which ones have been earned so the set is stable and exportable.
 */
export default function BadgeWatcher() {
  const { profile, ready, grantBadges } = useProfile();

  useEffect(() => {
    if (!ready) return;
    const should = earnedBadgeIds(profile);
    const missing = should.filter((id) => !profile.badges.includes(id));
    if (missing.length > 0) grantBadges(missing);
  }, [ready, profile, grantBadges]);

  return null;
}
