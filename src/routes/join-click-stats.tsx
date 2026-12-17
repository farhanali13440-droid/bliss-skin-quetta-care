import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";
import { CLINIC_NAME } from "@/lib/clinic";
import { JOIN_BUTTON_LABELS, JOIN_BUTTON_NAMES, type JoinButtonName } from "@/lib/join-click-tracking";

export const Route = createFileRoute("/join-click-stats")({
  head: () => ({
    meta: [
      { title: `Join click stats | ${CLINIC_NAME}` },
      { name: "description", content: "Private join button click totals." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: JoinClickStats,
});

type Stats = {
  total: number;
  testTotal: number;
  lastClickAt: string | null;
  byButton: Record<JoinButtonName, number>;
  byUtm: { source: string | null; campaign: string | null; clicks: number }[];
  fetchedAt: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function num(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function str(value: unknown): string | null {
  return typeof value === "string" && value !== "" ? value : null;
}

async function fetchStats(): Promise<Stats> {
  const { data, error } = await supabase.rpc("get_join_click_stats");
  if (error) throw new Error("Could not load the click totals.");
  const raw: Record<string, unknown> = isRecord(data) ? data : {};
  const byButton: Record<JoinButtonName, number> = {
    header: 0,
    hero: 0,
    cards_section_end: 0,
    doctor_section_end: 0,
    sticky_mobile: 0,
  };
  const buttonRows = raw["by_button"];
  if (Array.isArray(buttonRows)) {
    for (const row of buttonRows) {
      if (!isRecord(row)) continue;
      const name = JOIN_BUTTON_NAMES.find((n) => n === row["button_name"]);
      if (name) byButton[name] = num(row["clicks"]);
    }
  }
  const utmRows = raw["by_utm"];
  const byUtm = Array.isArray(utmRows)
    ? utmRows.filter(isRecord).map((row) => ({
        source: str(row["utm_source"]),
        campaign: str(row["utm_campaign"]),
        clicks: num(row["clicks"]),
      }))
    : [];
  return {
    total: num(raw["total"]),
    testTotal: num(raw["test_total"]),
    lastClickAt: str(raw["last_click_at"]),
    byButton,
    byUtm,
    fetchedAt: new Date().toISOString(),
  };
}

const karachiTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

function formatKarachi(iso: string): string {
  return `${karachiTime.format(new Date(iso))} (Pakistan time)`;
}

function JoinClickStats() {
  const { data, error, isPending, isFetching, refetch } = useQuery({
    queryKey: ["join-click-stats"],
    queryFn: fetchStats,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });

  return (
    <div className="min-h-screen bg-ivory px-5 py-10 text-foreground sm:py-16">
      <main className="mx-auto max-w-3xl">
        <p className="text-xs uppercase tracking-[0.25em] text-gold">{CLINIC_NAME}</p>
        <div className="mt-3 grid grid-cols-1 items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <h1 className="text-[clamp(1.9rem,4vw,2.75rem)] font-semibold leading-tight">
            WhatsApp Community join clicks
          </h1>
          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold-gradient px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:opacity-90 disabled:opacity-60"
          >
            {isFetching ? "Refreshing…" : "Refresh"}
          </button>
        </div>
        <div className="mt-5 h-px w-16 bg-gold" />

        {error ? (
          <p role="alert" className="mt-8 rounded-2xl border border-border bg-background p-5 text-sm">
            The click totals could not be loaded. Please press Refresh to try again.
          </p>
        ) : isPending || !data ? (
          <p className="mt-8 text-sm text-muted-foreground">Loading totals…</p>
        ) : (
          <>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-gold-soft bg-background p-6">
                <p className="text-sm text-muted-foreground">Total join clicks</p>
                <p data-testid="stats-total" className="mt-2 font-serif text-5xl font-semibold text-gold">
                  {data.total}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">Test clicks are not included.</p>
              </div>
              <div className="rounded-3xl border border-border bg-background p-6">
                <p className="text-sm text-muted-foreground">Test clicks</p>
                <p data-testid="stats-test-total" className="mt-2 font-serif text-5xl font-semibold">
                  {data.testTotal}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Clicks from a page address with utm_source=test. Counted separately.
                </p>
              </div>
            </div>

            <section className="mt-8 rounded-3xl border border-gold-soft bg-background p-6">
              <h2 className="font-serif text-2xl font-semibold">Clicks by button</h2>
              <table data-testid="stats-by-button" className="mt-4 w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                    <th scope="col" className="py-2 pr-4 font-medium">Button</th>
                    <th scope="col" className="py-2 text-right font-medium">Clicks</th>
                  </tr>
                </thead>
                <tbody>
                  {JOIN_BUTTON_NAMES.map((name) => (
                    <tr key={name} className="border-b border-border last:border-0">
                      <th scope="row" className="py-3 pr-4 font-medium">{JOIN_BUTTON_LABELS[name]}</th>
                      <td className="py-3 text-right tabular-nums">{data.byButton[name]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="mt-8 rounded-3xl border border-gold-soft bg-background p-6">
              <h2 className="font-serif text-2xl font-semibold">Clicks by source and campaign</h2>
              {data.byUtm.length === 0 ? (
                <p className="mt-4 text-sm text-muted-foreground">No tagged clicks yet.</p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table data-testid="stats-by-utm" className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                        <th scope="col" className="py-2 pr-4 font-medium">Source</th>
                        <th scope="col" className="py-2 pr-4 font-medium">Campaign</th>
                        <th scope="col" className="py-2 text-right font-medium">Clicks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.byUtm.map((row) => (
                        <tr
                          key={`${row.source ?? ""}|${row.campaign ?? ""}`}
                          className="border-b border-border last:border-0"
                        >
                          <td className="break-all py-3 pr-4">{row.source ?? "—"}</td>
                          <td className="break-all py-3 pr-4">{row.campaign ?? "—"}</td>
                          <td className="py-3 text-right tabular-nums">{row.clicks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <p className="mt-6 text-xs text-muted-foreground">
              {data.lastClickAt ? `Last join click: ${formatKarachi(data.lastClickAt)}. ` : ""}
              Updated: {formatKarachi(data.fetchedAt)}.
            </p>
          </>
        )}
      </main>
    </div>
  );
}
