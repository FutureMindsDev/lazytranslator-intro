"use client";
import PageShell from "@/components/PageShell";
import { useT } from "@/context/LanguageContext";

const points = ["privacy_1", "privacy_2", "privacy_3", "privacy_4", "privacy_5"];

export default function PrivacyPage() {
  const { t } = useT();
  return (
    <PageShell title={t("privacy_title")} subtitle={t("features_sub")}>
      <ul className="space-y-4">
        {points.map((k) => (
          <li key={k} className="rounded-3xl border border-border bg-card p-6 text-sm text-muted-foreground shadow-sm">
            {t(k)}
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
