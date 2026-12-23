export interface SectionNavItem {
  id: string;
  label: string;
}

export const invitationSections: SectionNavItem[] = [
  { id: 'invitation', label: 'الدعوة' },
  { id: 'date', label: 'الموعد' },
  { id: 'venue', label: 'المكان' },
  { id: 'rsvp', label: 'الحضور' },
  { id: 'messages', label: 'كلمات أحبابنا' },
];
