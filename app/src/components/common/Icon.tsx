import { cn } from '@/lib/utils';

interface IconProps {
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  filled?: boolean;
  className?: string;
}

export function Icon({ name, size = 'md', filled = false, className }: IconProps) {
  const sizes = {
    sm: 'text-[18px]',
    md: 'text-[24px]',
    lg: 'text-[32px]',
    xl: 'text-[40px]',
  };
  
  return (
    <span
      className={cn(
        'material-symbols-outlined',
        sizes[size],
        filled && 'material-symbols-filled',
        className
      )}
      style={{ fontVariationSettings: filled ? "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" : undefined }}
    >
      {name}
    </span>
  );
}
