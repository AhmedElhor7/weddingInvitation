export interface PalaceGateProps {
  groomName: string;
  brideName: string;
  onEnter: () => void;
  onComplete: () => void;
  imageSrc?: string;
  videoSrc?: string | null;
}
