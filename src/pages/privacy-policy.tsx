const sections = [
  {
    title: "1. Introduction",
    body: "Kowope respects your privacy. This policy explains what information the application collects, how it is used, and the choices available to you.",
  },
  {
    title: "2. Information We Collect",
    body: "Kowope stores business records on your device, including business names and addresses, phone numbers, CAC registration numbers, sales, customer names and descriptions, expenses, assets and app settings. These records are kept in the app's local SQLite database.",
  },
  {
    title: "3. Google Sign-In",
    body: "If you choose to use Google sign-in or cloud backup, the app may receive your Google email address, name, profile picture and OAuth tokens. Sign-in is optional and is used to identify the backup owner and authorize access to Google Drive AppData.",
  },
  {
    title: "4. Google Drive AppData Backup",
    body: "Cloud backup is optional. When enabled, Kowope creates a JSON backup of the local business records and writes it to the user's private Google Drive AppData folder. The app does not request access to ordinary personal files in Google Drive.",
  },
  {
    title: "5. Payments and Subscriptions",
    body: "Subscription payments may be processed by Paystack or Flutterwave. Their payment services receive only the information needed to validate a transaction. The Kowope server retains the account email, payment identifier and payment expiration date used to determine subscription validity.",
  },
  {
    title: "6. How We Use Information",
    body: "Information is used to operate the ledger, show business summaries, authenticate optional Google features, create or restore backups, validate subscriptions and provide support. Kowope does not sell personal or business data.",
  },
  {
    title: "7. Data Retention and Deletion",
    body: "Local records remain on the device until you delete or restore data or uninstall the app. Google backup data remains in your Drive AppData folder until you remove it or revoke app access. Signing out removes saved account details from the app's local storage.",
  },
  {
    title: "8. Contact",
    body: "For privacy questions or data requests, use the contact page or email support@kowope.app.",
  },
];

function ShieldIcon() {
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
        d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m9 12 2 2 4-4"
      />
    </svg>
  );
}

export function PrivacyPolicy() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[hsl(var(--background))] px-6 py-[86px] text-[hsl(var(--foreground))]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-45px] top-[-45px] opacity-[0.025]"
      >
        <ShieldIcon />
      </div>

      <article className="relative mx-auto w-full max-w-[760px]">
        <h1 className="text-[46px] font-extrabold leading-tight tracking-[-1.2px]">
          Privacy Policy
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
