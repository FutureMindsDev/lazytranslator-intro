import Link from "next/link";

export default function PageShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border bg-gradient-to-b from-terracotta/15 via-amber/5 to-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <Link href="/" className="text-sm font-medium text-accent hover:underline">
          ← LazyTranslator
        </Link>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {subtitle ? (
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{subtitle}</p>
        ) : null}
        <div className="mt-10">{children}</div>
      </div>
    </div>
  );
}
