export interface PalaceDoorProps {
  side: 'left' | 'right';
  isOpen: boolean;
  reducedMotion?: boolean;
  onEnter: () => void;
}
