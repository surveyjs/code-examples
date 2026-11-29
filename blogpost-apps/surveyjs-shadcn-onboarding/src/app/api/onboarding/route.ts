import { Model } from "survey-core"
import { workspaceOnboarding } from "@/surveys/workspace-onboarding"

// Client-side validation can be bypassed. Re-run it on the server with the
// very same JSON schema: isRequired, validators, and visibleIf behave identically.
export async function POST(request: Request) {
  const answers = await request.json()

  const survey = new Model(workspaceOnboarding)
  survey.data = answers

  if (!survey.validate(true, false)) {
    const errors = survey
      .getAllQuestions()
      .filter((q) => q.errors.length > 0)
      .map((q) => ({ question: q.name, messages: q.errors.map((e) => e.getText()) }))
    return Response.json({ ok: false, errors }, { status: 422 })
  }

  // Store survey.data (or survey.getPlainData() for a display-ready version).
  return Response.json({ ok: true, monthlyTotal: survey.getVariable("monthlyTotal") })
}
