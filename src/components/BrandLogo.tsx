/**
 * Renders the matched SetuzPackaging royal blue & white circular bridge emblem.
 * Use "blue-on-white" on crisp white headers/cards, and "white-on-blue" on
 * royal blue banners, heritage cards, and the footer.
 */
interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'white-on-blue' | 'blue-on-white';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-9 w-9',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
  xl: 'h-20 w-20',
};

export function BrandLogo({
  size = 'md',
  variant = 'white-on-blue',
  className = '',
}: BrandLogoProps) {
  const src =
    variant === 'blue-on-white'
      ? '/assets/setuz_logo_blue_on_white.png'
      : '/assets/setuz_logo_white_on_blue.png';

  const ringClass =
    variant === 'blue-on-white'
      ? 'bg-white ring-1 ring-[#003E53]/15'
      : 'bg-[#003E53] ring-1 ring-white/30';

  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-full ${ringClass} ${SIZE_CLASSES[size]} ${className}`}
      aria-hidden="true"
    >
      <img
        src={src}
        alt="SetuzPackaging emblem"
        referrerPolicy="no-referrer"
        className="h-full w-full select-none object-cover"
      />
    </span>
  );
}
