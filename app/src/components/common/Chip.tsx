import React from 'react';
import { cn } from '@/lib/utils';

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  icon?: React.ReactNode;
  variant?: 'default' | 'outline';
}

export function Chip({
  children,
  active = false,
  icon,
  variant = 'default',
  className,
  ...props
}: ChipProps) {
  return (
    <button
      className={cn(
        'chip',
        active ? 'chip-active' : 'chip-inactive',
        className
      )}
      {...props}
    >
      {icon && <span className="text-[18px]">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
