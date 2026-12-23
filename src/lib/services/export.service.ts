import 'server-only';
import { requireAdmin } from '@/lib/supabase/admin';
import { getAdminDashboardData } from './admin.service';
import type { ExportRow } from '@/types/admin';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toCell(value: string, style: 'header' | 'rtl' = 'rtl'): string {
  return `<Cell ss:StyleID="${style}"><Data ss:Type="String">${escapeXml(value)}</Data></Cell>`;
}

function buildSpreadsheetXml(rows: ExportRow[]): string {
  const header = [
    toCell('اسم الضيف', 'header'),
    toCell('حالة الحضور', 'header'),
    toCell('الرسالة', 'header'),
    toCell('وقت التسجيل', 'header'),
    toCell('حالة اعتماد الرسالة', 'header'),
  ].join('');

  const body = rows
    .map((row) =>
      [
        toCell(row.guestName),
        toCell(row.attendanceStatus),
        toCell(row.messageText),
        toCell(row.submittedAt),
        toCell(row.approvalStatus),
      ].join(''),
    )
    .map((cells) => `<Row>${cells}</Row>`)
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Styles>
    <Style ss:ID="header">
      <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
      <Font ss:Bold="1"/>
    </Style>
    <Style ss:ID="rtl">
      <Alignment ss:Horizontal="Right" ss:Vertical="Top"/>
    </Style>
  </Styles>
  <Worksheet ss:Name="ردود الضيوف">
    <Table ss:DefaultColumnWidth="140">
      <Column ss:Width="140"/>
      <Column ss:Width="130"/>
      <Column ss:Width="320"/>
      <Column ss:Width="180"/>
      <Column ss:Width="140"/>
      <Row>${header}</Row>
      ${body}
    </Table>
  </Worksheet>
</Workbook>`;
}

export async function buildAdminExcelExport(): Promise<string> {
  const admin = await requireAdmin();
  if (!admin) throw new Error('Unauthorized');

  const data = await getAdminDashboardData();
  const statusLabels = { pending: 'قيد المراجعة', approved: 'معتمدة', rejected: 'مرفوضة' };

  const messagesByRsvp = new Map(data.messages.map((message) => [message.rsvpId, message]));
  const rows: ExportRow[] = data.rsvps.map((rsvp) => {
    const message = messagesByRsvp.get(rsvp.id);
    return {
      guestName: rsvp.guestName,
      attendanceStatus: rsvp.attendanceStatus === 'yes' ? 'نعم، سأحضر' : 'أعتذر عن الحضور',
      messageText: message?.messageText ?? '',
      submittedAt: rsvp.createdAt,
      approvalStatus: message ? statusLabels[message.approvalStatus] : '',
    };
  });

  return buildSpreadsheetXml(rows);
}
