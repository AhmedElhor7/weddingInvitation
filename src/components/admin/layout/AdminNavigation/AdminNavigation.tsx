import type { AdminNavigationProps } from './AdminNavigation.types';

const sections = [
  { id: 'settings', label: 'إعدادات الزفاف' },
  { id: 'attendance', label: 'الحضور' },
  { id: 'rsvps', label: 'سجلات الردود' },
  { id: 'messages', label: 'مراجعة الرسائل' },
];

export function AdminNavigation({ activeSection }: AdminNavigationProps) {
  return (
    <nav
      aria-label="أقسام لوحة الإدارة"
      className="flex flex-wrap gap-2 rounded-2xl border border-champagne bg-cream/60 p-2"
    >
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          aria-current={activeSection === section.id ? 'page' : undefined}
          className={`rounded-xl px-4 py-2 font-tajawal text-xs font-medium transition-colors sm:text-sm ${
            activeSection === section.id
              ? 'bg-gold text-ivory shadow-frame'
              : 'text-olive hover:bg-champagne/50'
          }`}
        >
          {section.label}
        </a>
      ))}
    </nav>
  );
}
