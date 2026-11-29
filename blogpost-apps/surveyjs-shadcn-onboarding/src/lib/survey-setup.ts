// Runs once, before any SurveyJS model is created.
import { setupThemeAdapter } from "survey-core"
// Swap SurveyJS's built-in icons for Lucide — the icon set shadcn/ui uses.
import "survey-core/themes/adapters/icons/lucide"

// Aligns SurveyJS layout defaults with shadcn's Field conventions:
// descriptions go under the input, errors go below the question.
setupThemeAdapter("shadcn")
