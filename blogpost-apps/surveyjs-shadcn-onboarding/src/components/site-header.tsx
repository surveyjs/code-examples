import { CloudIcon } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"

export function SiteHeader({ children }: { children?: React.ReactNode }) {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-2 font-semibold">
          <CloudIcon className="size-5" />
          Acme Cloud
        </div>
        <div className="flex items-center gap-6">
          {children}
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
