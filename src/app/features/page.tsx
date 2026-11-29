"use client";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import { Stagger, StaggerItem } from "@/components/Animate";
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
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <StaggerItem key={f.titleKey} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                <Image src={f.img} alt="" width={400} height={240} className="h-36 w-full rounded-xl object-cover" />
                <h3 className="mt-4 font-semibold text-foreground">{t(f.titleKey)}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t(f.descKey)}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </PageShell>
  );
}
