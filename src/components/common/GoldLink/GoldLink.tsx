import { goldButtonClasses } from '@/lib/utils/styles';
import type { GoldLinkProps } from './GoldLink.types';

export function GoldLink({
  children,
  variant = 'solid',
  size = 'md',
  className = '',
  ...anchorProps
}: GoldLinkProps) {
  return (
    <a className={`${goldButtonClasses(variant, size)} ${className}`} {...anchorProps}>
      {children}
    </a>
  );
}
