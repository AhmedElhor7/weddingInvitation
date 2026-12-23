'use client';

import { goldButtonClasses } from '@/lib/utils/styles';
import type { GoldButtonProps } from './GoldButton.types';

export function GoldButton({
  children,
  variant = 'solid',
  size = 'md',
  className = '',
  type = 'button',
  ...buttonProps
}: GoldButtonProps) {
  return (
    <button
      type={type}
      className={`${goldButtonClasses(variant, size)} ${className}`}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
