import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ClientPage, Note, fieldCls } from "@/components/ClientPage";
import { journey, projectIdFromUrl } from "@/lib/journey";

// Preview links in client emails (/preview?p=<project>). Open → full-screen viewer with a "Concept style only"
// top bar, 2-day countdown and a Buy Now button (→ /review, the launch + checkout page).
// Closed → "Reopen" (48h, Sony is notified) or a short message to us (keeps it open 7 days).
export const Route = createFileRoute("/preview")({
  head: () => ({
    meta: [{ title: "Your new website — SwiftSite" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: Preview,
});

type Gate = {
  open: boolean;
  business: string;
  firstName: string;
  imgA?: string | null;
  url?: string;
  urlA?: string;
  expiresAt?: string | null;
  paid?: boolean;
  reviewUrl?: string;
};

function useCountdown(expiresAt?: string | null) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!expiresAt) return null;
  const ms = new Date(expiresAt).getTime() - now;
  if (ms <= 0) return "Closing now";
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const pad = (n: number) => String(n).padStart(2, "0");
  const hms = `${pad(Math.floor((s % 86400) / 3600))}h ${pad(Math.floor((s % 3600) / 60))}m ${pad(s % 60)}s`;
  return d > 0 ? `${d}d ${hms}` : hms;
}

function Viewer({ gate, projectId }: { gate: Gate; projectId: string }) {
  const left = useCountdown(gate.paid ? null : gate.expiresAt);
  const buy = gate.reviewUrl || `/review?p=${encodeURIComponent(projectId)}`;
  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#0b1220]">
      <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2 text-white shadow-lg md:flex-nowrap md:px-5 md:py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="whitespace-nowrap rounded-full bg-[#ffd84d] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0b1220]">Concept style only</span>
          <span className="hidden truncate text-sm text-white/75 lg:inline">Homepage concept. After you launch, we build every page and fine-tune it with you.</span>
        </div>
        {left && (
          <div className="ml-auto flex items-center gap-1.5 whitespace-nowrap text-xs md:text-sm">
            <span className="text-white/60">Closes in</span>
            <span className="font-mono font-semibold tabular-nums">{left}</span>
          </div>
        )}
        <a href={gate.urlA || gate.url} target="_blank" rel="noopener" title="Open full page" className="hidden text-sm text-white/70 hover:text-white md:inline">
          Full page ↗
        </a>
        <a
          href={buy}
          className={`whitespace-nowrap rounded-lg bg-white px-4 py-2 text-sm font-bold text-[#0b1220] shadow ${left ? "md:ml-4" : "ml-auto"}`}
        >
          {gate.paid ? "Back to my project" : "Buy Now"}
        </a>
      </div>
      <iframe src={gate.urlA || gate.url} title="Your new homepage concept" className="w-full flex-1 border-0 bg-white" />
    </div>
  );
}

const REASONS = [
  { key: "time", label: "I need more time to decide" },
  { key: "price", label: "I have a question about the price" },
  { key: "changes", label: "I'd like some changes" },
  { key: "not_now", label: "Not interested right now" },
] as const;

function Preview() {
  const [projectId, setProjectId] = useState("");
  const [gate, setGate] = useState<Gate | null>(null);
  const [loadError, setLoadError] = useState("");
  const [busy, setBusy] = useState<"" | "reopen" | "message">("");
  const [error, setError] = useState("");
  const [reasons, setReasons] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [hp, setHp] = useState("");
  const [thanks, setThanks] = useState<Gate | null>(null);

  useEffect(() => {
    const id = projectIdFromUrl();
    setProjectId(id);
    if (!id) {
      setLoadError("This page needs the personal link from our email.");
      return;
    }
    journey<Gate>({ action: "preview_gate", projectId: id, v: "A" })
      .then((g) => setGate(g))
      .catch((e) => setLoadError(e instanceof Error ? e.message : "We couldn't find your website."));
  }, []);

  const reopen = async () => {
    setBusy("reopen");
    setError("");
    try {
      const g = await journey<Gate>({ action: "preview_reopen", projectId, v: "A" });
      if (!g.open) throw new Error("Something went wrong. Please try again.");
      setGate(g);
      setBusy("");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setBusy("");
    }
  };

  const send = async () => {
    setBusy("message");
    setError("");
    try {
      setThanks(await journey<Gate>({ action: "preview_message", projectId, v: "A", reasons, message, website_hp: hp }));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy("");
    }
  };

  if (thanks) {
    return (
      <ClientPage title="Thank you — we got your message">
        <Note tone="ok">
          A real person from our team will get back to you shortly.
          {thanks.open && " Your new website is back online for the next 7 days."}
        </Note>
        {thanks.open && thanks.urlA && (
          <a href={thanks.urlA} className="ss-btn ss-btn-primary">
            Open my new website ↗
          </a>
        )}
      </ClientPage>
    );
  }

  if (gate?.open) return <Viewer gate={gate} projectId={projectId} />;

  const title = gate ? `${gate.firstName ? `${gate.firstName}, your` : "Your"} preview is closed` : "Your new website";

  return (
    <ClientPage title={title} intro={gate?.business ? <>For {gate.business}</> : undefined}>
      {loadError && <Note tone="warn">{loadError}</Note>}
      {!gate && !loadError && <p className="ss-small">Opening your new website…</p>}
      {gate && (
        <>
          <div className="ss-card">
            {gate.imgA && <img src={gate.imgA} alt="" className="mb-4 aspect-[16/10] w-full rounded-xl object-cover object-top opacity-60 blur-[2px]" />}
            <p className="text-ink-2">The new website we made is still here. Want another look?</p>
            <button onClick={reopen} disabled={!!busy} className="ss-btn ss-btn-primary mt-5 w-full disabled:opacity-60">
              {busy === "reopen" ? "Opening…" : "Reopen my new website"}
            </button>
            <p className="ss-small mt-2 text-center">Opens right away for 48 hours. Nothing to pay.</p>
          </div>

          <div className="ss-card">
            <h2 className="ss-card-title">Have a question or concern? Let us know</h2>
            <div className="mt-4 space-y-2">
              {REASONS.map((r) => {
                const on = reasons.includes(r.key);
                return (
                  <button
                    key={r.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setReasons((s) => (on ? s.filter((x) => x !== r.key) : [...s, r.key]))}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-[15px] ${on ? "border-blue bg-[#eef4ff] font-semibold text-ink" : "border-[#c9d6e6] text-ink"}`}
                  >
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-[12px] ${on ? "border-blue bg-blue text-white" : "border-[#c9d6e6]"}`}>{on ? "✓" : ""}</span>
                    {r.label}
                  </button>
                );
              })}
            </div>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} placeholder="Anything else you'd like to tell us (optional)" className={`${fieldCls} mt-3`} />
            <input value={hp} onChange={(e) => setHp(e.target.value)} name="website_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            {error && <Note tone="warn">{error}</Note>}
            <button onClick={send} disabled={!!busy || (!reasons.length && !message.trim())} className="ss-btn ss-btn-ghost mt-4 w-full disabled:opacity-40">
              {busy === "message" ? "Sending…" : "Send"}
            </button>
          </div>
        </>
      )}
    </ClientPage>
  );
}
