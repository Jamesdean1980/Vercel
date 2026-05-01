export type AppLayoutProps = {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  mainClassName?: string;
};

export function AppLayout({
  children,
  header,
  footer,
  className,
  mainClassName,
}: AppLayoutProps) {
  const shell = [className, "flex min-h-0 flex-1 flex-col"].filter(Boolean).join(" ");
  const main = [
    mainClassName,
    "flex min-h-0 flex-1 flex-col",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={shell}>
      {header ?? null}
      <main className={main}>{children}</main>
      {footer ? <footer className="mt-auto shrink-0">{footer}</footer> : null}
    </div>
  );
}
