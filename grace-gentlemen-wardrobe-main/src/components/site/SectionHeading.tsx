import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  action,
  onInk = false,
}: {
  eyebrow: string;
  title: ReactNode;
  action?: ReactNode;
  onInk?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="min-w-0">
        <p className={`eyebrow ${onInk ? "text-ember" : "text-primary"}`}>{eyebrow}</p>
        <h2 className="mt-3 text-3xl leading-[1.05] sm:text-4xl lg:text-5xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-border bg-secondary/60">
      <div className="shell py-10 sm:py-14 lg:py-16">
        <p className="eyebrow text-primary">{eyebrow}</p>
        <h1 className="mt-3 text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">{title}</h1>
        {children ? (
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">{children}</p>
        ) : null}
      </div>
    </header>
  );
}
