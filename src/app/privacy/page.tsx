"use client";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import { Reveal } from "@/components/Animate";
import { useT } from "@/context/LanguageContext";

export default function PrivacyPage() {
  const { t } = useT();
  return (
    <PageShell title={t("privacy_title")}>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <Image src="/privacy.jpg" alt="" width={800} height={600} className="h-auto w-full rounded-3xl border border-border object-cover shadow-md" />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-6 space-y-3 text-muted-foreground">
              {[t("privacy_1"), t("privacy_2"), t("privacy_3"), t("privacy_4"), t("privacy_5")].map((x, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-terracotta" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
