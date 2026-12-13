import type { CSSProperties, ReactNode } from "react";
import type { ServiceKind } from "@/data/home";
import { cn } from "@/lib/cn";
import { Globe } from "@/components/ui/Globe";

/** Decorative animated mini-UIs for ServiceCard (CSS-only loops, hidden from AT). */
export function ServiceVisual({ kind }: { kind: ServiceKind }) {
  return (
    <div aria-hidden className="relative min-h-[150px] min-w-0 flex-1">
      {visuals[kind]}
    </div>
  );
}

/** Mono header strip used on every mock panel: dots · title · status. */
function Head({ title, status, tone = "text-mint-500" }: { title: string; status?: string; tone?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-2 text-mono-tag text-ink-400">
      <span className="flex items-center gap-2">
        <span className="flex gap-1">
          <i className="size-1 rounded-full bg-paper-50" />
          <i className="size-1 rounded-full bg-ink-500" />
          <i className="size-1 rounded-full bg-ink-500" />
        </span>
        {title}
      </span>
      {status && (
        <span className={cn("flex items-center gap-1.5", tone)}>
          <span className="size-1.5 animate-pulse-dot rounded-full bg-current" />
          {status}
        </span>
      )}
    </div>
  );
}

function Win({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-lg border border-ink-600 bg-ink-950/70 p-3 transition-transform duration-[800ms] ease-out-expo group-hover/card:scale-[1.03]", className)}>
      {children}
    </div>
  );
}

function Row({ label, value, tone = "text-mint-500" }: { label: string; value?: string; tone?: string }) {
  return (
    <div className="flex items-center justify-between border-t border-ink-700 py-1.5 font-mono text-[11px] text-ink-300">
      <span>{label}</span>
      {value && <span className={tone}>{value}</span>}
    </div>
  );
}

function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-medium", className)}>{children}</span>;
}

function Ring({ label, value, big }: { label: string; value: number; big?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <svg viewBox="0 0 36 36" className={cn("-rotate-90", big ? "size-11" : "size-8")}>
        <circle cx="18" cy="18" r="15.9" fill="none" strokeWidth="3" className="stroke-ink-700" />
        <circle
          cx="18" cy="18" r="15.9" fill="none" strokeWidth="3" strokeLinecap="round" pathLength={100}
          strokeDasharray={100}
          className="animate-[ring-fill_2s_var(--ease-out-expo)_both] stroke-mint-500"
          style={{ "--ring-to": 100 - value } as CSSProperties}
        />
      </svg>
      <span className="font-mono text-[9px] text-ink-400">{label}</span>
    </div>
  );
}

function Wave() {
  return (
    <svg viewBox="0 0 300 70" preserveAspectRatio="none" className="h-20 w-full">
      <defs>
        <linearGradient id="sv-wave" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-indigo-400)" stopOpacity="0.5" />
          <stop offset="1" stopColor="var(--color-indigo-400)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 45 C20 20 35 55 55 35 S90 10 110 38 S150 60 170 30 S215 8 235 35 S280 50 300 22 V70 H0Z" fill="url(#sv-wave)" />
      <path d="M0 45 C20 20 35 55 55 35 S90 10 110 38 S150 60 170 30 S215 8 235 35 S280 50 300 22" fill="none" stroke="var(--color-indigo-ink)" strokeWidth="1.5" className="[stroke-dasharray:600] animate-[draw_2.4s_var(--ease-out-expo)_both]" />
    </svg>
  );
}

const visuals: Record<ServiceKind, ReactNode> = {
  development: (
    <Win className="absolute top-8 -right-3 w-[200px] sm:top-12">
      <Head title="Navbar.tsx" />
      <div className="flex flex-col gap-1.5 font-mono text-[11px]">
        <span className="text-indigo-ink">export function Nav() {"{"}</span>
        <span className="pl-3 text-ink-300">const [open, set] = useState()</span>
        <span className="pl-3 text-ink-300">useEffect(() =&gt; {"{"} … {"}"})</span>
        <span className="pl-3 text-lime-ink">return &lt;Header /&gt;</span>
        <span className="flex items-center text-indigo-ink">{"}"}<i className="ml-1 h-3 w-1 animate-pulse-dot bg-lime-400" /></span>
      </div>
    </Win>
  ),
  security: (
    <div className="absolute top-2 right-4 left-0 flex items-start gap-3 sm:left-auto sm:w-[420px] sm:max-w-[calc(100%-1rem)]">
      <Win className="flex-1">
        <Head title="Secure" status="00:30" tone="text-ink-400" />
        <p className="mb-3 text-center text-[11px] text-ink-300">Enter your secure passcode to continue</p>
        <div className="mb-3 grid grid-cols-6 gap-1.5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className="flex h-7 items-center justify-center rounded-md border border-ink-600 font-mono text-[11px] text-lime-ink">
              {i < 3 ? "•" : ""}
            </span>
          ))}
        </div>
        <div className="rounded-full border border-ink-600 py-1.5 text-center text-[11px] text-ink-200">Verify Code</div>
      </Win>
      <div className="flex flex-col gap-2">
        <span className="flex size-10 items-center justify-center rounded-xl border border-ink-600 bg-ink-950/70 text-lime-ink">◉</span>
        <Win className="hidden w-[150px] animate-bob p-2.5 text-[10px] text-ink-300 sm:block">
          <p className="mb-1 text-ink-400">MESSAGES · now</p>
          Your passcode is <b className="text-paper-50">88124</b>
        </Win>
      </div>
    </div>
  ),
  site: (
    <div className="relative flex h-full flex-col overflow-hidden p-6">
      <div className="mb-8 flex items-center justify-between text-[11px] text-ink-300">
        <span className="font-semibold text-paper-50">lextago</span>
        <span className="flex gap-4"><span>Features</span><span>Contact</span><span>Pricing</span></span>
        <Pill className="bg-paper-50 text-ink-950">Book a call</Pill>
      </div>
      <h4 className="mb-2 max-w-[260px] text-h4 text-paper-50">Build and launch in weeks, not months.</h4>
      <p className="mb-4 max-w-[320px] text-body-s text-ink-300">A studio that turns ideas into production-ready software with a single team.</p>
      <div className="flex gap-2"><Pill className="bg-paper-50 text-ink-950">Get Started</Pill><Pill className="border border-ink-600 text-ink-200">Learn More</Pill></div>
      <div className="relative min-h-[250px] flex-1 min-[1300px]:min-h-0">
      <div className="absolute top-10 right-[-10%] left-[8%] origin-bottom-left -rotate-6 rounded-lg min-[1300px]:top-6 border border-ink-600 bg-ink-800/80 p-3 transition-transform duration-[800ms] ease-out-expo group-hover/card:-rotate-3">
        <p className="mb-2 text-[11px] font-semibold text-paper-50">Overview</p>
        <div className="mb-2 grid grid-cols-4 gap-2">
          {["6", "3", "1", "99.9%"].map((v) => (
            <div key={v} className="rounded-md border border-ink-600 bg-ink-900 p-2 font-mono text-[11px] text-paper-50">{v}</div>
          ))}
        </div>
        <Row label="production-server" value="Ready" /><Row label="staging-app" value="Building" tone="text-amber-500" />
      </div>
      </div>
    </div>
  ),
  accessibility: (
    <div className="flex h-full flex-col gap-3 p-5">
      <div className="flex gap-3 text-[10px] text-ink-400"><span>Perf</span><span className="border-b border-paper-50 pb-0.5 text-paper-50">Accessibility</span><span>Best</span><span>SEO</span></div>
      <div className="grid grid-cols-4 gap-1.5 rounded-lg border border-ink-600 bg-ink-950/60 p-2.5">
        <Ring label="Perf" value={96} /><Ring label="A11y" value={100} /><Ring label="Best" value={92} /><Ring label="SEO" value={98} />
      </div>
      <div className="rounded-lg border border-ink-600 bg-ink-950/60 p-3">
        <p className="mb-1 flex justify-between font-mono text-[10px] text-ink-300">ACCESSIBILITY <span className="text-mint-500">● SCANNING</span></p>
        {["Color Contrast", "ARIA Attributes", "Keyboard Navigation", "Labels & Alt Text", "Focus Indicators"].map((n) => (
          <Row key={n} label={`● ${n}`} value="Pass" />
        ))}
      </div>
    </div>
  ),
  deployment: (
    <div className="flex h-full flex-col gap-3 p-5">
      <p className="flex items-center justify-between text-label-m text-paper-50">▸▸ One-Click Deployment <span className="font-mono text-[10px] text-mint-500">● LIVE</span></p>
      <Win className="flex-1">
        <Head title="terminal" status="REC" tone="text-coral-500" />
        <div className="flex flex-col gap-1 font-mono text-[11px] text-ink-300">
          <span>&gt; git checkout main</span><span>&gt; pulling latest changes…</span>
          <span className="text-mint-500">&gt; build ok</span>
          <i className="h-3 w-1.5 animate-pulse-dot bg-paper-50" />
        </div>
      </Win>
      <Win>
        <div className="flex items-center justify-between">
          {["Prepare", "Build", "Deploy", "Live"].map((n, i) => (
            <div key={n} className="flex flex-col items-center gap-1">
              <span className="flex size-7 animate-[step-on_8s_linear_infinite] items-center justify-center rounded-full bg-ink-700 font-mono text-[10px] text-ink-300" style={{ animationDelay: `${i * 2}s` }}>{i + 1}</span>
              <span className="font-mono text-[9px] text-ink-400">{n}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 font-mono text-[9px] text-ink-400">CI/CD Pipeline</p>
      </Win>
    </div>
  ),
  consultant: (
    <Win className="absolute top-8 -right-3 w-[200px] sm:top-10">
      <Head title="Live" status="online" />
      <div className="mb-3 flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-500 text-xs text-paper-50">L</span>
        <span className="text-[11px] text-paper-50">Lextago<br /><i className="text-[9px] text-ink-400 not-italic">CONSULTANT</i></span>
      </div>
      <p className="rounded-md bg-ink-800 px-2 py-1.5 text-[10px] text-ink-300">We can map your system in a week.</p>
      <p className="mt-1.5 animate-pulse-dot font-mono text-[10px] text-ink-400">typing…</p>
    </Win>
  ),
  design: (
    <Win className="absolute top-8 -right-3 w-[200px] sm:top-10">
      <Head title="Frame" status="16:9" tone="text-ink-400" />
      <div className="relative flex h-24 items-center justify-center rounded-md border border-dashed border-ink-600">
        <span className="relative border border-indigo-400 px-3 py-1 font-serif text-2xl text-paper-50">Aa<i className="absolute -top-1 -left-1 size-1.5 bg-indigo-400" /><i className="absolute -right-1 -bottom-1 size-1.5 bg-indigo-400" /></span>
        <Pill className="absolute right-2 bottom-2 bg-lime-400 text-on-lime">Approved</Pill>
      </div>
    </Win>
  ),
  cloud: <Globe className="absolute -right-32 -bottom-28 size-[340px]" />,
  social: (
    <Win className="absolute top-8 right-6 left-0 sm:left-auto sm:w-[360px] sm:max-w-[calc(100%-4rem)] sm:right-8 lg:top-10">
      <Head title="Omnichannel" status="LIVE" tone="text-coral-500" />
      <div className="mb-2 flex items-end justify-between"><span className="text-h3 text-paper-50">12.4K <i className="text-[10px] text-ink-400 not-italic">followers</i></span><Pill className="bg-mint-500/15 text-mint-500">+24</Pill></div>
      <div className="mb-3 flex gap-1">{Array.from({ length: 20 }, (_, i) => <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < 13 ? "bg-paper-50" : "bg-ink-700")} />)}</div>
      <Row label="mary.dsgn · liked your post" value="30s" tone="text-ink-400" />
      <Row label="john_creates · commented" value="1m" tone="text-ink-400" />
      <Row label="thai.studio · sent a message" value="2m" tone="text-ink-400" />
    </Win>
  ),
  marketing: (
    <Win className="absolute top-8 -right-3 w-[200px] sm:top-12">
      <Head title="Keywords" status="+28%" />
      <div className="mb-2 rounded-md border border-ink-600 px-2 py-1.5 font-mono text-[10px] text-ink-300">&gt; marketing strategy<i className="ml-0.5 inline-block h-2.5 w-1 animate-pulse-dot bg-paper-50 align-middle" /></div>
      {[["Marketing", "12.8k"], ["Tech", "10.3k"], ["Company", "8.6k"], ["Security", "8.4k"]].map(([k, v], i) => (
        <Row key={k} label={k} value={v} tone={i === 0 ? "text-mint-500" : "text-ink-400"} />
      ))}
    </Win>
  ),
  application: (
    <Win className="absolute top-10 -right-3 w-[200px] sm:top-12">
      <Head title="App Store" status="" />
      <div className="mb-2 flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-xl bg-paper-50 text-sm font-bold text-ink-950">L</span><span className="text-[11px] text-paper-50">Lextago App<br /><i className="text-[9px] text-ink-400 not-italic">PRODUCTIVITY</i></span></div>
      <div className="mb-2 flex gap-1.5"><Pill className="bg-paper-50 text-ink-950">App Store</Pill><Pill className="bg-paper-50 text-ink-950">Google Play</Pill></div>
      <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px] text-ink-300">{[["4.9", "RATING"], ["17.8K", "DOWNLOADS"], ["92%", "RETAIN"]].map(([v, l]) => <span key={l} className="rounded-md bg-ink-800 p-1.5"><i className="block text-[8px] text-ink-400 not-italic">{l}</i>{v}</span>)}</div>
    </Win>
  ),
  analytics: (
    <Win className="absolute top-8 right-6 left-0 sm:left-auto sm:w-[380px] sm:max-w-[calc(100%-4rem)] sm:right-8 lg:top-10">
      <Head title="Live analytics" status="REAL-TIME" />
      <div className="flex items-end justify-between"><span><i className="block font-mono text-[9px] text-ink-400 not-italic">MONTHLY VISITS</i><b className="text-h3 text-paper-50">127.4K</b></span><Pill className="bg-mint-500/15 text-mint-500">+85%</Pill></div>
      <Wave />
    </Win>
  ),
};
