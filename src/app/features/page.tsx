"use client";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import { useT } from "@/context/LanguageContext";

const features = [
  { titleKey: "feat_doc_title", descKey: "feat_doc_desc", img: "/feat-doc.jpg" },
  { titleKey: "feat_audio_title", descKey: "feat_audio_desc", img: "/feat-audio.jpg" },
  { titleKey: "feat_ocr_title", descKey: "feat_ocr_desc", img: "/feat-ocr.jpg" },
  { titleKey: "feat_lang_title", descKey: "feat_lang_desc", img: "/hero.jpg" },
];

export default function FeaturesPage() {
  const { t } = useT();
  return (
    <PageShell title={t("features_title")} subtitle={t("features_sub")}>
      <div className="grid gap-6 sm:grid-cols-2">
        {features.map((f) => (
          <article key={f.titleKey} className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <Image src={f.img} alt={t(f.titleKey)} width={800} height={450} className="h-48 w-full object-cover" />
            <div className="p-6">
              <h2 className="text-xl font-semibold">{t(f.titleKey)}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t(f.descKey)}</p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
