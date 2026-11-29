/**
 * Acme Cloud — workspace onboarding.
 *
 * The whole form is this JSON object. It can live in a database, be versioned,
 * or be edited visually in SurveyJS Creator — no React code changes needed.
 * The same object is used to re-validate submissions on the server
 * (see src/app/api/onboarding/route.ts).
 */
export const PLAN_PRICES = { starter: 8, team: 16, business: 29 } as const
export const SSO_ADDON = 4

export const workspaceOnboarding = {
  title: "Set up your Acme Cloud workspace",
  description: "Five quick steps. You can change everything later in Settings.",
  showProgressBar: true,
  progressBarLocation: "belowheader",
  progressBarInheritWidthFrom: "survey",
  progressBarShowNavigationText: true,
  showPreviewBeforeComplete: true,
  previewMode: "answeredQuestions",
  completeText: "Create workspace",
  completedHtml:
    "<h3>Welcome aboard, {companyName}!</h3><p>Your workspace is ready and invitations are on their way to {inviteCount} teammate(s).</p>",

  // Values computed from answers — reusable in expressions, titles, and HTML.
  calculatedValues: [
    { name: "inviteCount", expression: "{teamMembers.length}" },
    { name: "seats", expression: "{teamMembers.length} + 1", includeIntoResult: true },
    {
      name: "seatPrice",
      expression: `iif({plan} = 'business', ${PLAN_PRICES.business}, iif({plan} = 'team', ${PLAN_PRICES.team}, ${PLAN_PRICES.starter}))`,
    },
    // SSO is included in Business; other plans pay an add-on per seat.
    {
      name: "ssoAddon",
      expression: `iif({features} contains 'sso' and {plan} != 'business', ${SSO_ADDON}, 0)`,
    },
    {
      name: "monthlyTotal",
      expression: "round({seats} * ({seatPrice} + {ssoAddon}) * iif({annualBilling} = true, 0.8, 1), 2)",
      includeIntoResult: true,
    },
    // Text snippets for the quote breakdown on the Plan page.
    { name: "ssoAddonText", expression: `iif({ssoAddon} > 0, ' + $${SSO_ADDON} SSO add-on', '')` },
    { name: "annualText", expression: "iif({annualBilling} = true, ' − 20% annual discount', '')" },
  ],

  pages: [
    {
      name: "company",
      navigationTitle: "Company",
      title: "Tell us about your company",
      elements: [
        { type: "text", name: "companyName", title: "Company name", isRequired: true, placeholder: "Acme Inc." },
        {
          type: "text",
          name: "workEmail",
          title: "Work email",
          inputType: "email",
          isRequired: true,
          placeholder: "you@company.com",
          validators: [{ type: "email" }],
        },
        {
          type: "dropdown",
          name: "companySize",
          title: "Company size",
          isRequired: true,
          choices: ["1–10", "11–50", "51–200", "201–1,000", "1,000+"],
        },
        {
          type: "dropdown",
          name: "dataRegion",
          title: "Data region",
          description: "Where your workspace data is stored.",
          startWithNewLine: false,
          isRequired: true,
          choices: [
            { value: "eu", text: "European Union" },
            { value: "us", text: "United States" },
            { value: "apac", text: "Asia-Pacific" },
          ],
        },
      ],
    },
    {
      name: "team",
      navigationTitle: "Team",
      // Piping: answers can be referenced anywhere text is shown.
      title: "Invite your team to {companyName}",
      elements: [
        {
          type: "paneldynamic",
          name: "teamMembers",
          title: "Teammates",
          description: "You're included automatically. Add up to 10 people.",
          descriptionLocation: "underTitle",
          templateTitle: "Teammate #{panelIndex}",
          panelCount: 1,
          minPanelCount: 1,
          maxPanelCount: 10,
          addPanelText: "Add teammate",
          removePanelText: "Remove",
          keyName: "email",
          keyDuplicationError: "This person is already on the list.",
          templateElements: [
            { type: "text", name: "name", title: "Full name", isRequired: true },
            {
              type: "text",
              name: "email",
              title: "Email",
              inputType: "email",
              isRequired: true,
              startWithNewLine: false,
              validators: [{ type: "email" }],
            },
            {
              type: "radiogroup",
              name: "role",
              title: "Role",
              defaultValue: "editor",
              colCount: 3,
              choices: [
                { value: "admin", text: "Admin" },
                { value: "editor", text: "Editor" },
                { value: "viewer", text: "Viewer" },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "requirements",
      navigationTitle: "Requirements",
      title: "What do you need?",
      elements: [
        {
          type: "checkbox",
          name: "features",
          title: "Which features matter to you?",
          description: "Choosing SSO adds a configuration step.",
          colCount: 2,
          choices: [
            { value: "sso", text: "Single sign-on (SSO)" },
            { value: "audit", text: "Audit logs" },
            { value: "domain", text: "Custom domain" },
            { value: "api", text: "API access" },
            { value: "support", text: "Priority support" },
          ],
        },
        {
          type: "tagbox",
          name: "integrations",
          title: "Which tools should we connect?",
          description: "Can't find yours? Type it and press Enter.",
          allowCustomChoices: true,
          choices: ["Slack", "GitHub", "Jira", "Linear", "Google Drive", "Notion", "Salesforce", "HubSpot", "Zapier"],
        },
        {
          type: "matrix",
          name: "priorities",
          title: "How important is each of these?",
          columns: [
            { value: "low", text: "Low" },
            { value: "medium", text: "Medium" },
            { value: "high", text: "High" },
          ],
          rows: [
            { value: "performance", text: "Performance" },
            { value: "security", text: "Security & compliance" },
            { value: "collaboration", text: "Collaboration" },
            { value: "cost", text: "Cost" },
          ],
        },
        {
          type: "rating",
          name: "urgency",
          title: "How soon do you need to roll this out?",
          rateCount: 5,
          minRateDescription: "Just exploring",
          maxRateDescription: "This week",
        },
      ],
    },
    {
      name: "sso",
      navigationTitle: "SSO",
      title: "Configure single sign-on",
      // Conditional page: only exists when SSO was selected.
      visibleIf: "{features} contains 'sso'",
      elements: [
        {
          type: "radiogroup",
          name: "identityProvider",
          title: "Identity provider",
          isRequired: true,
          showOtherItem: true,
          choices: ["Okta", "Microsoft Entra ID", "Google Workspace", "OneLogin"],
        },
        {
          type: "text",
          name: "ssoDomain",
          title: "Email domain",
          description: "Members with this domain will sign in through your provider.",
          isRequired: true,
          placeholder: "company.com",
          validators: [
            {
              type: "regex",
              regex: "^[a-z0-9-]+(\\.[a-z0-9-]+)+$",
              text: "Enter a domain like company.com",
            },
          ],
        },
        {
          type: "boolean",
          name: "enforceSso",
          title: "Require SSO for everyone",
          renderAs: "checkbox",
        },
      ],
    },
    {
      name: "plan",
      navigationTitle: "Plan",
      title: "Choose a plan",
      elements: [
        {
          type: "radiogroup",
          name: "plan",
          title: "Plan",
          isRequired: true,
          defaultValue: "team",
          colCount: 3,
          choices: [
            { value: "starter", text: `Starter — $${PLAN_PRICES.starter}/seat` },
            { value: "team", text: `Team — $${PLAN_PRICES.team}/seat` },
            { value: "business", text: `Business — $${PLAN_PRICES.business}/seat (SSO included)` },
          ],
        },
        {
          type: "boolean",
          name: "annualBilling",
          title: "Billing period",
          labelTrue: "Annual (save 20%)",
          labelFalse: "Monthly",
          swapOrder: true,
          defaultValue: true,
        },
        {
          type: "html",
          name: "quoteBreakdown",
          html: "<p><strong>{seats}</strong> seat(s) × ${seatPrice}/seat{ssoAddonText}{annualText}</p>",
        },
        {
          type: "expression",
          name: "quote",
          title: "Estimated total per month",
          expression: "{monthlyTotal}",
          displayStyle: "currency",
          currency: "USD",
        },
      ],
    },
  ],
}
