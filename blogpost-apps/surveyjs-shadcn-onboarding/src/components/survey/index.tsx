"use client"

import dynamic from "next/dynamic"

// Load the form on the client, after the page shell: keeps SurveyJS out of the
// initial JS bundle. Optional — server rendering works too.
export const Onboarding = dynamic(() => import("./onboarding"), { ssr: false })
