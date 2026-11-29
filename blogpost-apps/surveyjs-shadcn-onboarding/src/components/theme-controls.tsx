"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const ACCENTS = [
  { id: "neutral", label: "Neutral", swatch: "oklch(0.556 0 0)" },
  { id: "blue", label: "Blue", swatch: "oklch(0.546 0.245 262.881)" },
  { id: "violet", label: "Violet", swatch: "oklch(0.541 0.281 293.009)" },
  { id: "rose", label: "Rose", swatch: "oklch(0.586 0.253 17.585)" },
  { id: "green", label: "Green", swatch: "oklch(0.527 0.154 150.069)" },
] as const

const RADII = ["0", "0.3", "0.625", "1"] as const

/** Demo controls that rewrite shadcn tokens on <html> — the survey follows along. */
export function ThemeControls() {
  const [accent, setAccent] = useState<string>("neutral")
  const [radius, setRadius] = useState<string>("0.625")

  useEffect(() => {
    document.documentElement.dataset.accent = accent
  }, [accent])

  useEffect(() => {
    document.documentElement.style.setProperty("--radius", `${radius}rem`)
  }, [radius])

  return (
    <div className="hidden items-center gap-5 md:flex">
      <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Accent color">
        {ACCENTS.map((a) => (
          <button
            key={a.id}
            type="button"
            role="radio"
            aria-checked={accent === a.id}
            aria-label={a.label}
            title={a.label}
            onClick={() => setAccent(a.id)}
            className={cn(
              "size-5 rounded-full ring-offset-2 ring-offset-background transition-shadow",
              accent === a.id ? "ring-2 ring-foreground/60" : "ring-1 ring-foreground/10"
            )}
            style={{ background: a.swatch }}
          />
        ))}
      </div>
      <div className="flex items-center rounded-lg bg-muted p-0.5 text-xs" role="radiogroup" aria-label="Radius">
        {RADII.map((r) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={radius === r}
            onClick={() => setRadius(r)}
            className={cn(
              "rounded-md px-2 py-1 font-mono text-muted-foreground transition-colors",
              radius === r && "bg-background text-foreground shadow-sm"
            )}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  )
}
