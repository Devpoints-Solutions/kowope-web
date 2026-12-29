const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By using Kowope, you agree to these terms. If you do not agree, do not use the application.",
  },
  {
    title: "2. Business Records",
    body: "Kowope is a recordkeeping tool. You are responsible for the accuracy, completeness and lawful use of business information entered in the app. You should keep independent copies of important records.",
  },
  {
    title: "3. Local Storage and Backups",
    body: "Records are primarily stored on your device. Optional Google Drive backup is provided as a convenience and depends on Google services, account access and permissions. We do not guarantee against loss caused by device failure, account deletion or third-party service interruption.",
  },
  {
    title: "4. Subscriptions and Payments",
    body: "Paid features may be offered through Paystack or Flutterwave. Transactions are subject to the applicable provider's terms. Subscription validity is determined from the payment record and expiration date associated with the account email.",
  },
  {
    title: "5. Acceptable Use",
    body: "You may not misuse Kowope, attempt unauthorized access, interfere with its operation, or use the service to store unlawful, fraudulent or misleading information.",
  },
  {
    title: "6. Financial Disclaimer",
    body: "Kowope provides bookkeeping summaries and tax-related tools for convenience. It does not provide licensed accounting, legal or financial advice. Consult a qualified professional for decisions that may affect your business or tax obligations.",
  },
  {
    title: "7. Availability and Changes",
    body: "Features may change or be unavailable from time to time. We may update these terms; continued use after an update indicates acceptance of the revised terms.",
  },
  {
    title: "8. Contact",
    body: "Questions about these terms can be sent to support@kowope.app.",
  },
];

function DocumentIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-[220px] w-[220px]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8M8 17h8"
      />
    </svg>
  );
}

export function TermsAndConditions() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[hsl(var(--background))] px-6 py-24 pb-24 text-[hsl(var(--foreground))]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-45px] top-[-45px] opacity-[0.025]"
      >
        <DocumentIcon />
      </div>

      <article className="relative mx-auto w-full max-w-[760px]">
        <h1 className="text-[46px] font-extrabold leading-tight tracking-[-1.2px]">
          Terms and Conditions
        </h1>
        <p className="mt-2 mb-12 text-[13px] font-semibold text-[hsl(var(--primary))]">
          Last updated: December 2026
        </p>

        <div className="space-y-[30px]">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-[11px] text-xl font-bold text-[hsl(var(--foreground))]">
                {section.title}
              </h2>
              <p className="text-[15px] leading-[25px] text-[hsl(var(--muted-foreground))]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
