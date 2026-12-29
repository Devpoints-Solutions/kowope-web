import { Link } from "react-router-dom";
import { Play, Apple, NigerianNaira } from "lucide-react";

type IconName =
  | "receipt"
  | "wallet"
  | "server"
  | "cloud"
  | "arrow"
  | "shield"
  | "play"
  | "apple";

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    receipt: (
      <>
        <path d="M6 2h12v20l-3-2-3 2-3-2-3 2V2Z" />
        <path d="M9 7h6M9 11h6M9 15h4" />
      </>
    ),
    wallet: (
      <>
        <path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V6" />
        <path d="M22 11h-5a2 2 0 0 0 0 4h5" />
      </>
    ),
    server: (
      <>
        <rect x="3" y="3" width="18" height="7" rx="2" />
        <rect x="3" y="14" width="18" height="7" rx="2" />
        <path d="M7 6h.01M7 17h.01" />
      </>
    ),
    cloud: (
      <>
        <path d="M20 16.2A4.5 4.5 0 0 0 18 7.5a6 6 0 0 0-11.5 1.7A4 4 0 0 0 6 17h12" />
        <path d="M12 22v-8M9 17l3-3 3 3" />
      </>
    ),
    arrow: <path d="M5 12h14M14 7l5 5-5 5" />,
    play: <path d="M5 3.5 19 12 5 20.5V3.5Z" />,
    apple: (
      <>
        <path d="M17.3 12.1c0-2.5 2-3.7 2.1-3.8-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.1-2.9.9-3.7.9-.8 0-2-1-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.4-.8 1.6 0 2.1.8 3.5.8 1.4 0 2.3-1.2 3.1-2.5.9-1.3 1.3-2.6 1.3-2.7-.1 0-3.2-1.2-3.2-4.3Z" />
        <path d="M14.6 4.7c.7-.9 1.2-2 1.1-3.2-1.1.1-2.4.8-3.2 1.7-.7.8-1.3 2-1.1 3.1 1.2.1 2.4-.6 3.2-1.6Z" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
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

const features: Array<{
  icon: IconName;
  title: string;
  copy: string;
}> = [
  {
    icon: "receipt",
    title: "Record sales",
    copy: "Capture customer sales, descriptions, amounts and dates in one simple ledger.",
  },
  {
    icon: "wallet",
    title: "Track expenses",
    copy: "Understand what leaves your business with clear expense records and summaries.",
  },
  {
    icon: "server",
    title: "Know your assets",
    copy: "Keep a running record of business assets and see a clearer financial picture.",
  },
  {
    icon: "cloud",
    title: "Back up securely",
    copy: "Optionally back up your local records to your private Google Drive AppData folder.",
  },
];

export function HomePage() {
  return (
    <main className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <section className="relative flex min-h-[620px] items-center justify-center overflow-hidden px-6 py-[76px]">
        <div
          aria-hidden="true"
          className="absolute h-[620px] w-[620px] rounded-full bg-[hsl(var(--primary))]/10 blur-3xl"
        />
        <div className="relative flex w-full max-w-[820px] flex-col items-center max-md:items-start">
          <p className="text-[11px] font-extrabold tracking-[1.8px] text-[hsl(var(--primary))]">
            BUSINESS CLARITY, WITHOUT COMPLEXITY
          </p>
          <h1 className="mt-[18px] text-center text-[64px] leading-[72px] font-extrabold tracking-[-2px] max-md:text-left max-md:text-[42px] max-md:leading-[49px]">
            Know where your
            <br />
            <span className="text-[hsl(var(--primary))]">business stands.</span>
          </h1>
          <p className="mt-[22px] max-w-[650px] text-center text-[17px] leading-[27px] text-[hsl(var(--muted-foreground))] max-md:text-left">
            Kowope helps small businesses record sales, manage expenses, track
            assets and keep the numbers that matter close at hand.
          </p>
          <div className="mt-[30px] flex flex-wrap items-center gap-[14px]">
            <Link
              to="#download"
              className="flex items-center gap-[9px] rounded-[14px] bg-[hsl(var(--primary))] px-[22px] py-[14px] text-sm font-bold text-[hsl(var(--primary-foreground))] hover:brightness-110"
            >
              Download app
              <Icon name="arrow" />
            </Link>
            <Link
              to="/contacts"
              className="rounded-[14px] border border-[hsl(var(--border))] px-[22px] py-[14px] text-sm font-bold text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]"
            >
              Talk to us
            </Link>
          </div>
          <div className="mt-7 flex items-center gap-2">
            <Icon
              name="shield"
              className="h-4 w-4 shrink-0 text-[hsl(var(--primary))]"
            />
            <p className="max-w-[470px] text-xs text-[hsl(var(--muted-foreground))]">
              Your business data stays on your device unless you choose to back
              it up.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1120px] px-6 py-[86px]">
        <p className="text-[11px] font-extrabold tracking-[1.6px] text-[hsl(var(--primary))]">
          EVERYDAY BOOKKEEPING
        </p>
        <h2 className="mt-3 text-[38px] leading-[46px] font-extrabold">
          Built for how small businesses work
        </h2>
        <p className="mt-3 max-w-[620px] text-[15px] leading-6 text-[hsl(var(--muted-foreground))]">
          Simple tools for the records you need, without enterprise software or
          complicated setup.
        </p>

        <div className="mt-[34px] grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="min-h-[205px] rounded-[20px] border border-[hsl(var(--card-border))] bg-[hsl(var(--card))] p-[22px]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[hsl(var(--primary))]/15 text-[hsl(var(--primary))]">
                <Icon name={feature.icon} className="h-[22px] w-[22px]" />
              </div>
              <h3 className="mt-[18px] text-lg font-bold text-[hsl(var(--foreground))]">
                {feature.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[21px] text-[hsl(var(--muted-foreground))]">
                {feature.copy}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="download"
        className="py-24 px-6 relative bg-gradient-to-t from-primary/5 to-background"
      >
        <div className="max-w-5xl mx-auto glass-panel rounded-3xl overflow-hidden border border-white/10 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 z-0" />
          <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                TAKE KOWOPE WITH YOU
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Use Kowope on Android or iOS. App-store distribution details can
                be added once the release links are available.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                <a
                  href="https://apps.apple.com/app/id123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-black/50 hover:bg-black border border-white/10 px-6 py-3 rounded-xl transition-all duration-300 w-full sm:w-auto justify-center"
                >
                  <Apple className="h-8 w-8" />
                  <div className="text-left">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider leading-none">
                      Download on the
                    </p>
                    <p className="font-semibold leading-tight">App Store</p>
                  </div>
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.yourcompany.learncode"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-black/50 hover:bg-black border border-white/10 px-6 py-3 rounded-xl transition-all duration-300 w-full sm:w-auto justify-center"
                >
                  <Play className="h-8 w-8" />
                  <div className="text-left">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider leading-none">
                      GET IT ON
                    </p>
                    <p className="font-semibold leading-tight">Google Play</p>
                  </div>
                </a>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="w-64 h-80 bg-gradient-to-tr from-primary to-purple-600 rounded-3xl shadow-2xl flex items-center justify-center p-1 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="w-full h-full bg-black rounded-[22px] overflow-hidden flex flex-col relative">
                  <div className="absolute top-0 left-0 right-0 h-6 bg-black z-20 flex justify-center">
                    <div className="w-20 h-4 bg-zinc-900 rounded-b-xl"></div>
                  </div>
                  <div className="flex-1 bg-[#0B1120] mt-2 rounded-t-xl p-4 flex flex-col gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2">
                      <NigerianNaira className="h-5 w-5" />
                    </div>
                    <div className="h-4 w-3/4 bg-white/10 rounded-full"></div>
                    <div className="h-4 w-1/2 bg-white/10 rounded-full"></div>
                    <div className="mt-4 space-y-3">
                      <div className="h-20 w-full bg-blue-500/20 rounded-xl border border-blue-500/30"></div>
                      <div className="h-20 w-full bg-purple-500/20 rounded-xl border border-purple-500/30"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
