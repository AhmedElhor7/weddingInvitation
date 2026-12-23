import type { AnchorHTMLAttributes, ReactNode } from 'react';

export interface GoldLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: 'solid' | 'outline';
  size?: 'sm' | 'md';
}
