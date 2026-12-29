function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: "mail" | "arrow" | "info";
  className?: string;
}) {
  const paths = {
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    arrow: <path d="M5 12h14M14 7l5 5-5 5" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 7h.01" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export function Contacts() {
  return (
    <main className="min-h-screen bg-[hsl(var(--background))] px-6 py-[86px] text-[hsl(var(--foreground))]">
      <section className="mx-auto w-full max-w-[760px]">
        <p className="text-[11px] font-extrabold tracking-[1.6px] text-[hsl(var(--primary))]">
          WE'RE HERE TO HELP
        </p>
        <h1 className="mt-3 text-[46px] font-extrabold leading-tight tracking-[-1.2px]">
          Contact Kowope
        </h1>
        <p className="mt-3.5 max-w-[620px] text-[16px] leading-[25px] text-[#A3AAC0]">
          Questions about the app, your account, backups or a payment? Send us a
          message and we'll help.
        </p>

        <article className="mt-[38px] rounded-[22px] border border-[hsl(var(--card-border))] bg-[hsl(var(--card))] p-[26px]">
          <div className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-[hsl(var(--primary))]/15 text-[hsl(var(--primary))]">
            <Icon name="mail" className="h-6 w-6" />
          </div>
          <h2 className="mt-[18px] text-[21px] font-bold text-[hsl(var(--foreground))]">
            Email support
          </h2>
          <p className="mt-2 text-sm leading-[22px] text-[hsl(var(--muted-foreground))]">
            For account, privacy, billing and general product questions.
          </p>
          <a
            href="mailto:support@kowope.app"
            className="mt-[22px] flex items-center justify-between rounded-[13px] bg-[hsl(var(--primary))] px-[18px] py-[14px] text-sm font-bold text-[hsl(var(--primary-foreground))]"
          >
            newdevpointsolutions@gmail.com
            <Icon name="arrow" className="h-4 w-4" />
          </a>
        </article>

        <aside className="mt-[22px] flex gap-2.5 rounded-[16px] bg-[hsl(var(--primary))]/10 p-[18px]">
          <Icon
            name="info"
            className="h-5 w-5 shrink-0 text-[hsl(var(--primary))]"
          />
          <p className="flex-1 text-xs leading-[19px] text-[hsl(var(--muted-foreground))]">
            Please avoid sending passwords, OAuth tokens or payment card details
            by email. We will never ask for them.
          </p>
        </aside>
      </section>
    </main>
  );
}
