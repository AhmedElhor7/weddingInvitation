export function goldButtonClasses(
  variant: 'solid' | 'outline' = 'solid',
  size: 'sm' | 'md' = 'md',
): string {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-tajawal font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-goldDark focus-visible:ring-offset-2 focus-visible:ring-offset-ivory disabled:cursor-not-allowed disabled:opacity-50';
  const variants = {
    solid:
      'bg-gradient-to-l from-goldDark via-gold to-goldLight text-ivory shadow-frame hover:brightness-105 active:scale-[0.98]',
    outline:
      'border border-gold bg-ivory/80 text-goldDark hover:bg-champagne/40 active:scale-[0.98]',
  };
  const sizes = {
    sm: 'px-4 py-2 text-xs sm:text-sm',
    md: 'px-6 py-3 text-sm sm:text-base',
  };
  return `${base} ${variants[variant]} ${sizes[size]}`;
}
