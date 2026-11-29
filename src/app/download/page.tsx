"use client";
import PageShell from "@/components/PageShell";
import { CodeBlock } from "@/components/CodeBlock";
import { useT } from "@/context/LanguageContext";

export default function DownloadPage() {
  const { t } = useT();
  return (
    <PageShell title={t("download_title")} subtitle={t("download_sub")}>
      <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-card p-8 shadow-sm">
        <a
          href="https://github.com/FutureMindsDev/homebrew-lazytranslator/releases/latest"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-terracotta to-amber text-sm font-semibold text-accent-foreground shadow-md transition-transform hover:scale-[1.03]"
        >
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
        <p className="mt-4 text-center text-sm text-muted-foreground">{t("install_1")}</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-background p-6">
            <h2 className="text-lg font-semibold">Installing by downloading the .dmg file</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Download the arm64.dmg file from GitHub Releases.</li>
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
          <div className="rounded-3xl border border-border bg-background p-6">
            <h2 className="text-lg font-semibold">Installing via Homebrew</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Install via Homebrew (if you haven&apos;t installed Homebrew yet, install it from{" "}
              <a href="https://brew.sh" target="_blank" rel="noopener noreferrer" className="text-accent underline">
                brew.sh
              </a>
              ), then still run the xattr command:
            </p>
            <CodeBlock
              code={`brew install --cask FutureMindsDev/lazytranslator/lazytranslator\nxattr -cr /Applications/LazyTranslator.app`}
            />
            <p className="mt-3 text-sm text-muted-foreground">Then launch LazyTranslator from Applications.</p>
          </div>
        </div>

        <div className="mt-8">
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
    </PageShell>
  );
}
