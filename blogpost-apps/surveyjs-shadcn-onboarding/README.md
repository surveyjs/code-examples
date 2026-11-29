# SurveyJS + shadcn/ui: workspace onboarding demo

A multi-page SurveyJS form running inside a Next.js + shadcn/ui app, styled by the
**SurveyJS theme adapter for shadcn/ui**. The form uses your shadcn tokens
(`--primary`, `--radius`, `--spacing`, …), follows dark mode, and updates live
when you change the theme.

![Workspace onboarding form](./docs/screenshot.png)

## What's inside

| | |
|---|---|
| **Stack** | Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · shadcn/ui (`base-nova` style) · SurveyJS v3 |
| **Form** | 5-step workspace onboarding with a live price quote |
| **SurveyJS features shown** | Dynamic panel (add/remove teammates, duplicate-email check) · a page that appears only when SSO is selected · piping (`{companyName}` in titles) · calculated values and expressions (live quote) · Tag Box with custom entries · Matrix · Rating · review-before-submit · server-side re-validation with the same JSON |
| **Theme controls** | Dark mode, accent color, and radius switchers. They change shadcn tokens on `<html>`, and the survey follows. |

## Run it

Copy just this example (no need to clone the whole repository):

```bash
npx degit surveyjs/code-examples/blogpost-apps/surveyjs-shadcn-onboarding surveyjs-shadcn-onboarding
cd surveyjs-shadcn-onboarding
npm install
npm run dev
```

Open http://localhost:3000.

## How it's built

### Step 1: a shadcn/ui app

```bash
npx shadcn@latest init -t next --preset base-nova
```

Check `components.json`. The `"style"` value (here `base-nova`) decides which
adapter file you import in step 2.

### Step 2: add SurveyJS and the adapter

```bash
npm install survey-core survey-react-ui
```

```ts
// src/lib/survey-setup.ts: runs once, before any model is created
import { setupThemeAdapter } from "survey-core"
import "survey-core/themes/adapters/icons/lucide" // Lucide icons, like shadcn

setupThemeAdapter("shadcn") // shadcn Field conventions: description under input, errors below
```

A minimal form component (the full version in this repo is
`src/components/survey/onboarding.tsx`):

```tsx
"use client"
import "@/lib/survey-setup"
import { useState } from "react"
import { Model } from "survey-core"
import { Survey } from "survey-react-ui"
import "survey-core/survey-core.css"
import "survey-core/themes/adapters/shadcn-base-nova.css" // ← match components.json "style"

const surveyJson = {
  elements: [{ type: "text", name: "name", title: "What's your name?", isRequired: true }],
}

export default function SurveyForm() {
  const [survey] = useState(() => new Model(surveyJson))
  return <Survey model={survey} />
}
```

We load the form with `next/dynamic` and `ssr: false` so SurveyJS stays out of the
initial bundle (see `src/components/survey/index.tsx`). This is optional; server
rendering works too.

**Which adapter file?** Use the file that matches the `style` in `components.json`:

| `components.json` → `style` | Import |
|---|---|
| `new-york` | `survey-core/themes/adapters/shadcn-new-york.css` |
| `default` | `survey-core/themes/adapters/shadcn-default.css` |
| `base-nova`, `base-vega`, `base-maia`, `base-lyra`, `base-mira`, `base-luma`, `base-sera`, `base-rhea` | `survey-core/themes/adapters/shadcn-<style>.css` |

### Step 3: the full form

- `src/surveys/workspace-onboarding.ts`: the entire form as JSON
- `src/components/survey/onboarding.tsx`: renders it and syncs `survey.data` to the side panel
- `src/components/survey/survey-overrides.css`: app-specific tweaks, loaded after the adapter
- `src/app/api/onboarding/route.ts`: re-validates submissions on the server with the same JSON

## Gotchas

1. **Make Tailwind emit all theme variables.** Tailwind v4 only outputs the theme
   variables your own classes use. The adapter reads `--text-lg`, `--text-2xl`,
   `--font-weight-normal` and others, so if your app never uses `text-2xl`, that
   variable doesn't exist and survey titles fall back to body size. Fix it in
   `globals.css`:

   ```css
   @import "tailwindcss" theme(static);
   ```

   This repo already includes it in `src/app/globals.css`.

2. **Keep shadcn tokens on `:root` / `.dark`.** The adapter reads them at runtime.
   Values defined only inside `@theme inline` aren't available as CSS variables.

3. **The adapter styles controls, not your layout.** Spacing, page title size, and
   one-off tweaks belong in your own stylesheet, loaded after the adapter. See
   `survey-overrides.css`: prefer `--sjs2-*` tokens, and use selectors only for
   component-level exceptions.

## Links

- [Theme adapters documentation](https://surveyjs.io/documentation/theme-adapters)
- [Design tokens: CSS customization](https://surveyjs.io/documentation/design-tokens-css-customization)
- [Official adapter demos](https://github.com/surveyjs/theme-adapter-demos)

SurveyJS Form Library is MIT-licensed. The shadcn/ui components in
`src/components/ui` were generated for the `base-nova` style.
