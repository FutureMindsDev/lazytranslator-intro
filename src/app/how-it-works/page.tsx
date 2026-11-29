"use client";
import PageShell from "@/components/PageShell";
import { useT } from "@/context/LanguageContext";

const steps = [
  { n: "01", titleKey: "step1", descKey: "step1d" },
  { n: "02", titleKey: "step2", descKey: "step2d" },
  { n: "03", titleKey: "step3", descKey: "step3d" },
  { n: "04", titleKey: "step4", descKey: "step4d" },
  { n: "05", titleKey: "step5", descKey: "step5d" },
];

export default function HowItWorksPage() {
  const { t } = useT();
  return (
    <PageShell title={t("how_title")} subtitle={t("features_sub")}>
      <ol className="space-y-4">
        {steps.map((s) => (
          <li key={s.n} className="flex gap-5 rounded-3xl border border-border bg-card p-6 shadow-sm">
            <span className="font-display text-2xl font-bold text-accent">{s.n}</span>
            <div>
              <h2 className="text-lg font-semibold">{t(s.titleKey)}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{t(s.descKey)}</p>
            </div>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
