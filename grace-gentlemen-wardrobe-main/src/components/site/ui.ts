const base =
  "inline-flex h-12 items-center justify-center gap-2 px-7 text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50";

export const btnPrimary = `${base} bg-primary text-primary-foreground hover:bg-foreground`;
export const btnDark = `${base} bg-foreground text-background hover:bg-primary`;
export const btnOutline = `${base} border border-foreground text-foreground hover:bg-foreground hover:text-background`;
export const btnOnInk = `${base} border border-ink-foreground/70 text-ink-foreground hover:bg-ink-foreground hover:text-ink`;
export const btnLight = `${base} bg-ink-foreground text-ink hover:bg-primary hover:text-primary-foreground`;
