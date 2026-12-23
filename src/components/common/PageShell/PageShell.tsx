import type { PageShellProps } from './PageShell.types';

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-dvh bg-ivory text-ink">
      <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 py-6 sm:px-8 sm:py-10">
        <main className="flex flex-1 items-center justify-center rounded-2xl border border-champagne bg-cream/40 p-6 shadow-frame sm:p-12">
          {children}
        </main>
      </div>
    </div>
  );
}
