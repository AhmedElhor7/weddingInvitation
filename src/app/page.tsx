import { PageShell } from '@/components/common/PageShell/PageShell';

export default function HomePage() {
  return (
    <PageShell>
      <div className="text-center">
        <p className="font-amiri text-4xl text-gold sm:text-5xl">دعوة زفاف</p>
        <p className="mt-4 font-tajawal text-sm text-muted">جارٍ تجهيز الدعوة...</p>
      </div>
    </PageShell>
  );
}
