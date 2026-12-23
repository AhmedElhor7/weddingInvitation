import type { AdminLayoutProps } from './AdminLayout.types';

export function AdminLayout({ header, navigation, children }: AdminLayoutProps) {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-ivory to-cream/60 px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        {header}
        {navigation}
        <main className="space-y-10 pb-16">{children}</main>
      </div>
    </div>
  );
}
