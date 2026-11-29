"use client";
import PageShell from "@/components/PageShell";
import { CodeBlock } from "@/components/CodeBlock";
import type { OptionItem } from "@/components/ui/option-cards";
import { useT } from "@/context/LanguageContext";

export default function DownloadPage() {
  const { t } = useT();

  const downloadOptions: OptionItem[] = [
    {
      id: "dmg",
      badge: "Option A",
      title: "Installing by downloading the .dmg file",
      highlights: [
        "Download the arm64.dmg file from GitHub Releases",
        "Open the .dmg file",
        "Drag LazyTranslator.app into Applications",
        "Run xattr -cr /Applications/LazyTranslator.app",
        "Launch LazyTranslator from Applications",
      ],
      details: (
        <div className="space-y-3 text-sm">
          <p>
            Download the <strong>arm64.dmg</strong> file from the GitHub Releases
            page, then:
          </p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Open the downloaded .dmg file.</li>
            <li>Drag LazyTranslator.app into your Applications folder.</li>
            <li>
              Open Terminal (press Command + Spacebar to open Spotlight, type
              &quot;Terminal&quot;, and press Enter), then run:
              <CodeBlock code="xattr -cr /Applications/LazyTranslator.app" />
            </li>
            <li>Launch LazyTranslator from Applications.</li>
          </ol>
        </div>
      ),
      accent: "terracotta",
    },
    {
      id: "brew",
      badge: "Option B",
      title: "Installing via Homebrew",
      highlights: [
        "brew install --cask FutureMindsDev/lazytranslator/lazytranslator",
        "Run xattr -cr /Applications/LazyTranslator.app",
        "Launch LazyTranslator from Applications",
      ],
      details: (
        <div className="space-y-3 text-sm">
          <p>Install via Homebrew (if you haven&apos;t installed Homebrew yet, install it from <a href="https://brew.sh" target="_blank" rel="noopener noreferrer" className="text-primary underline">brew.sh</a>), then still run the xattr command:</p>
          <CodeBlock
            code={`brew install --cask FutureMindsDev/lazytranslator/lazytranslator\nxattr -cr /Applications/LazyTranslator.app`}
          />
          <p>Then launch LazyTranslator from Applications.</p>
        </div>
      ),
      accent: "violet",
    },
  ];

  return (
    <PageShell title={t("download_title")} subtitle={t("download_sub")}>
      <section className="border-y border-border bg-gradient-to-br from-amber/15 via-terracotta/10 to-violet/15">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="mt-10 mx-auto max-w-4xl">
            <a href="https://github.com/FutureMindsDev/homebrew-lazytranslator/releases/latest" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-terracotta to-amber text-sm font-semibold text-accent-foreground shadow-md transition-transform hover:scale-[1.03]">
              {t("download_btn")}
            </a>
            <div className="mt-3 flex justify-center">
              <a href="https://github.com/FutureMindsDev/homebrew-lazytranslator/releases" target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://img.shields.io/github/downloads/FutureMindsDev/homebrew-lazytranslator/total?style=flat-square&color=4F46E5"
                  alt={t("downloads_count")}
                  loading="lazy"
                />
              </a>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              {t("install_1")}
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {downloadOptions.map((opt) => (
                <div key={opt.id} className="rounded-3xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                      {opt.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-xl font-semibold">{opt.title}</h3>
                  <div className="mt-4">{opt.details}</div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <h3 className="text-sm font-semibold">{t("reqs_title")}</h3>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                <li>{t("req_1")}</li>
                <li>{t("req_2")}</li>
                <li>{t("req_3")}</li>
                <li>{t("req_4")}</li>
              </ul>
              <p className="mt-2 text-sm text-muted-foreground">{t("windows_soon")}</p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
