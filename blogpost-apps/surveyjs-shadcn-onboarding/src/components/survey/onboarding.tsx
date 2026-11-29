"use client"

import "@/lib/survey-setup"
import { useEffect, useState } from "react"
import { Model } from "survey-core"
import { Survey } from "survey-react-ui"

// 1) SurveyJS base styles
import "survey-core/survey-core.css"
// 2) The adapter that matches components.json → "style": "base-nova"
import "survey-core/themes/adapters/shadcn-base-nova.css"
// 3) App-specific layout tweaks (the adapter can't know your page layout)
import "./survey-overrides.css"

import { workspaceOnboarding } from "@/surveys/workspace-onboarding"
import { DataPanel } from "./data-panel"
import { demoData } from "./demo-data"

type SubmitState =
  | { status: "idle" }
  | { status: "ok" }
  | { status: "error"; errors: { question: string; messages: string[] }[] }

export default function Onboarding() {
  const [survey] = useState(() => new Model(workspaceOnboarding))
  const [data, setData] = useState<Record<string, unknown>>(() => survey.data)
  const [submit, setSubmit] = useState<SubmitState>({ status: "idle" })

  useEffect(() => {
    const sync = () => setData({ ...survey.data })
    survey.onValueChanged.add(sync)
    survey.onDynamicPanelAdded.add(sync)
    survey.onDynamicPanelRemoved.add(sync)

    // On submit, send answers to the API route, which re-validates them
    // against the same JSON schema on the server.
    const send = async (sender: Model) => {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sender.data),
      })
      const body = await res.json()
      setSubmit(res.ok ? { status: "ok" } : { status: "error", errors: body.errors })
    }
    survey.onComplete.add(send)

    return () => {
      survey.onValueChanged.remove(sync)
      survey.onDynamicPanelAdded.remove(sync)
      survey.onDynamicPanelRemoved.remove(sync)
      survey.onComplete.remove(send)
    }
  }, [survey])

  const fillDemo = () => {
    survey.mergeData(demoData)
    setData({ ...survey.data })
  }

  const restart = () => {
    survey.clear(true, true)
    setSubmit({ status: "idle" })
    setData({ ...survey.data })
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="min-w-0">
        <Survey model={survey} />
      </div>
      <DataPanel
        data={data}
        submit={submit}
        onFillDemo={fillDemo}
        onRestart={restart}
      />
    </div>
  )
}
