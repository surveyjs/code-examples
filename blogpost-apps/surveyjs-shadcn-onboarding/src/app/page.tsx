import { SiteHeader } from "@/components/site-header"
import { ThemeControls } from "@/components/theme-controls"
import { Onboarding } from "@/components/survey"

export default function Home() {
  return (
    <>
      <SiteHeader>
        <ThemeControls />
      </SiteHeader>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Onboarding />
      </main>
    </>
  )
}
