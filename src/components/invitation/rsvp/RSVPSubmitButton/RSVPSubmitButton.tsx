import { GoldButton } from '@/components/common/GoldButton/GoldButton';
import type { RSVPSubmitButtonProps } from './RSVPSubmitButton.types';

export function RSVPSubmitButton({ isSubmitting }: RSVPSubmitButtonProps) {
  return (
    <GoldButton type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
      {isSubmitting ? 'جارٍ التسجيل...' : 'إرسال الردّ'}
    </GoldButton>
  );
}
