"use client";

import { useSyncExternalStore } from "react";

const birth = { year: 2005, month: 3, day: 23 };

function getAge() {
  const today = new Date();
  const birthdayPassed =
    today.getMonth() + 1 > birth.month ||
    (today.getMonth() + 1 === birth.month && today.getDate() >= birth.day);
  return today.getFullYear() - birth.year - (birthdayPassed ? 0 : 1);
}

function subscribe(onChange: () => void) {
  const interval = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(interval);
}

export function Age({ label }: { label: string }) {
  const age = useSyncExternalStore(subscribe, getAge, () => null);
  return age === null ? null : (
    <span>
      {age} {label}
    </span>
  );
}
