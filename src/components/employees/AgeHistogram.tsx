"use client";

import { useEffect, useState } from "react";

interface AgeHistogramProps {
  ages: number[];
}

const BUCKETS = [
  { label: "18-25", inRange: (age: number) => age <= 25 },
  { label: "26-33", inRange: (age: number) => age >= 26 && age <= 33 },
  { label: "34-41", inRange: (age: number) => age >= 34 && age <= 41 },
  { label: "42-49", inRange: (age: number) => age >= 42 && age <= 49 },
  { label: "50+", inRange: (age: number) => age >= 50 },
];

export default function AgeHistogram({ ages }: AgeHistogramProps) {
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setGrown(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const counts = BUCKETS.map((bucket) => ages.filter(bucket.inRange).length);
  const max = Math.max(...counts, 1);

  return (
    <div className="flex h-32 items-end gap-3 sm:gap-4">
      {BUCKETS.map((bucket, index) => (
        <div key={bucket.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-24 w-full items-end justify-center">
            <div
              title={`${counts[index]} employees`}
              className="w-full max-w-10 rounded-t-md bg-brand-500/80 transition-all duration-700 ease-out"
              style={{ height: grown ? `${(counts[index] / max) * 100}%` : "0%" }}
            />
          </div>
          <span className="text-xs text-slate-500">{bucket.label}</span>
        </div>
      ))}
    </div>
  );
}
