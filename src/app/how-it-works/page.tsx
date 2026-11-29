"use client";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import { Reveal } from "@/components/Animate";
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
    <PageShell title={t("how_title")}>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            {steps.map((s) => (
              <Reveal key={s.n} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-terracotta to-amber text-sm font-bold text-accent-foreground shadow-sm">{s.n}</div>
                <div>
                  <h3 className="font-semibold text-foreground">{t(s.titleKey)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(s.descKey)}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-border bg-card p-6 shadow-md">
                <Image src="/feat-ocr.jpg" alt="" width={800} height={600} className="h-auto w-full rounded-2xl object-cover" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
