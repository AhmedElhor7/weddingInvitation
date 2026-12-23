import type { ClosingMessageProps } from './ClosingMessage.types';

export function ClosingMessage({ content }: ClosingMessageProps) {
  const lines = content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="space-y-5 text-center">
      {lines.map((line, index) => (
        <p
          key={index}
          className={
            index === 0
              ? 'font-amiri text-2xl leading-[2] text-goldDark sm:text-3xl'
              : 'font-tajawal text-base leading-relaxed text-olive sm:text-lg'
          }
        >
          {line}
        </p>
      ))}
    </div>
  );
}
