"use client";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/Animate";
import { useT } from "@/context/LanguageContext";

export default function Home() {
  const { t } = useT();
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-terracotta/15 via-amber/5 to-background" />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <FadeIn className="text-center lg:text-left">
            <span className="inline-flex items-center rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
              {t("hero_badge")}
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl">
              {t("hero_title")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground lg:mx-0">
              {t("hero_sub")}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <Link href="/download" className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-terracotta to-amber px-7 text-sm font-semibold text-accent-foreground shadow-md transition-transform hover:scale-[1.03]">
                {t("download_btn")}
              </Link>
              <Link href="/how-it-works" className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card px-7 text-sm font-semibold transition-colors hover:bg-muted">
                {t("how_it_works")}
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-terracotta/25 via-amber/20 to-violet/25 blur-3xl" />
            <Image src="/hero-character.jpg" alt="LazyBear holding pages" width={2048} height={2048} className="h-auto w-full rounded-3xl border border-border object-cover shadow-2xl" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
