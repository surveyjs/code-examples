"use client"

import { useTheme } from "next-themes"
import { MoonIcon, SunIcon } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  // resolvedTheme is undefined until next-themes reads the stored theme on the client.
  const isDark = resolvedTheme === "dark"

  return (
    <div className="flex items-center gap-2">
      <SunIcon className="size-4 text-muted-foreground" />
      <Switch
        id="dark-mode"
        checked={isDark}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        aria-label="Toggle dark mode"
      />
      <Label htmlFor="dark-mode" className="sr-only">Dark mode</Label>
      <MoonIcon className="size-4 text-muted-foreground" />
    </div>
  )
}
