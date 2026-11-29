"use client"

import { useState } from "react"
import { CheckIcon, CopyIcon, RotateCcwIcon, SparklesIcon, TriangleAlertIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type Props = {
  data: Record<string, unknown>
  submit:
    | { status: "idle" }
    | { status: "ok" }
    | { status: "error"; errors: { question: string; messages: string[] }[] }
  onFillDemo: () => void
  onRestart: () => void
}

export function DataPanel({ data, submit, onFillDemo, onRestart }: Props) {
  const [copied, setCopied] = useState(false)
  const json = JSON.stringify(data, null, 2)

  const copy = async () => {
    await navigator.clipboard.writeText(json)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <aside className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">
      {submit.status === "ok" && (
        <Alert>
          <CheckIcon />
          <AlertTitle>Validated on the server</AlertTitle>
          <AlertDescription>
            The API route re-checked these answers against the same JSON schema.
          </AlertDescription>
        </Alert>
      )}
      {submit.status === "error" && (
        <Alert variant="destructive">
          <TriangleAlertIcon />
          <AlertTitle>Server rejected the submission</AlertTitle>
          <AlertDescription>
            {submit.errors.map((e) => `${e.question}: ${e.messages.join(", ")}`).join("; ")}
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Live form data</CardTitle>
          <CardDescription>
            <code className="font-mono">survey.data</code> updates as you type.
          </CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon-sm" onClick={copy} aria-label="Copy JSON">
              {copied ? <CheckIcon /> : <CopyIcon />}
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <pre className="max-h-[420px] overflow-auto rounded-lg bg-muted p-3 font-mono text-xs leading-relaxed">
            {json === "{}" ? "// Start answering…" : json}
          </pre>
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button variant="outline" className="flex-1" onClick={onFillDemo}>
          <SparklesIcon /> Fill demo data
        </Button>
        <Button variant="ghost" onClick={onRestart}>
          <RotateCcwIcon /> Reset
        </Button>
      </div>
    </aside>
  )
}
