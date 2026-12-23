import { GoldLink } from '@/components/common/GoldLink/GoldLink';
import type { ExportExcelButtonProps } from './ExportExcelButton.types';

export function ExportExcelButton({ label = 'تصدير البيانات إلى Excel' }: ExportExcelButtonProps) {
  return (
    <GoldLink href="/api/admin/export" download="wedding-guest-data.xls">
      {label}
    </GoldLink>
  );
}
