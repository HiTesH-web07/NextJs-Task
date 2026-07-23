"use client";

import { useEffect, useState } from "react";

interface GenderDonutProps {
  male: number;
  female: number;
}

const RADIUS = 60;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function GenderDonut({ male, female }: GenderDonutProps) {
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setGrown(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const total = male + female || 1;
  const malePct = Math.round((male / total) * 100);
  const femalePct = 100 - malePct;
  const maleArc = (malePct / 100) * CIRCUMFERENCE;

  return (
    <div className="flex items-center gap-6">
      <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
        <circle cx="70" cy="70" r={RADIUS} fill="none" stroke="#ede9fe" strokeWidth="16" />
        <circle
          cx="70"
          cy="70"
          r={RADIUS}
          fill="none"
          stroke="#7c3aed"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={`${grown ? maleArc : 0} ${CIRCUMFERENCE}`}
          className="transition-[stroke-dasharray] duration-700 ease-out"
        />
      </svg>

      <dl className="space-y-3 text-sm">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />
          <dt className="text-slate-600">Male</dt>
          <dd className="font-semibold text-slate-900">
            {malePct}% <span className="font-normal text-slate-400">({male})</span>
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-100" />
          <dt className="text-slate-600">Female</dt>
          <dd className="font-semibold text-slate-900">
            {femalePct}% <span className="font-normal text-slate-400">({female})</span>
          </dd>
        </div>
      </dl>
    </div>
  );
}
