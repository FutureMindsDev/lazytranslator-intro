import PageShell from "@/components/PageShell";

export const metadata = { title: "Terms of Service — LazyTranslator" };

export default function TermsPage() {
  return (
    <PageShell
      title="Terms of Service"
      subtitle="Please read these terms before using LazyTranslator."
    >
      <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-lg font-semibold text-foreground">1. Acceptance</h2>
          <p className="mt-2">By downloading or using LazyTranslator, you agree to these terms.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">2. License</h2>
          <p className="mt-2">
            LazyTranslator is proprietary software provided free of charge. You receive a
            non-exclusive, non-transferable license to use it for personal and commercial
            purposes. You may not resell, redistribute, sublicense, or reverse engineer the app.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">3. Local processing and privacy</h2>
          <p className="mt-2">
            Translation, transcription, OCR, and related processing run on your Mac. We do not
            upload your files to a server, collect telemetry, or send crash reports.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">4. AI models and third-party components</h2>
          <p className="mt-2">
            The app downloads open-source AI models to your device. Those models and bundled
            third-party tools remain subject to their own licenses. You are responsible for
            complying with those licenses and for having the rights to any content you process.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">5. Your content</h2>
          <p className="mt-2">
            You retain all rights to your files and outputs. We claim no ownership over them.
            Outputs may be imperfect, so you should review them before relying on them.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">6. No warranty</h2>
          <p className="mt-2">
            The app is provided “as is”, without warranties of accuracy, fitness, or
            uninterrupted operation. It is not intended for legal, medical, or other
            professional decision-making.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">7. Limitation of liability</h2>
          <p className="mt-2">
            FutureMindsDev is not liable for damages arising from use of the app or reliance on
            its outputs.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">8. Updates and availability</h2>
          <p className="mt-2">
            Updates are optional and initiated by you. We may change or discontinue the app at
            any time.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">9. Contact</h2>
          <p className="mt-2">
            Questions:{" "}
            <a href="mailto:futuremindsdev@outlook.com" className="text-accent hover:underline">
              futuremindsdev@outlook.com
            </a>
            .
          </p>
        </section>
      </div>
    </PageShell>
  );
}
