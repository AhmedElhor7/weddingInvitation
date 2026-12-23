import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface GoldButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'solid' | 'outline';
  size?: 'sm' | 'md';
}
