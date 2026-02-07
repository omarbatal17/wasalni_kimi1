import React from 'react';
import { cn } from '@/lib/utils';
import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/common/Icon';

interface TopBarProps {
  title?: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  transparent?: boolean;
}

export function TopBar({ title, showBack = false, rightAction, transparent = false }: TopBarProps) {
  const { goBack, dir, language, setLanguage } = useApp();
  
  const isRtl = dir === 'rtl';
  
  return (
    <header className={cn(
      "sticky top-0 z-50 px-4 py-3 flex items-center justify-between",
      transparent 
        ? "bg-transparent" 
        : "bg-background/95 backdrop-blur-md border-b border-border"
    )}>
      <div className="flex items-center gap-2 flex-1">
        {showBack && (
          <button
            onClick={goBack}
            className={cn(
              "flex size-10 items-center justify-center rounded-full",
              "hover:bg-muted transition-colors",
              isRtl && "order-last"
            )}
          >
            <Icon 
              name={isRtl ? 'arrow_forward' : 'arrow_back'} 
              size="md" 
            />
          </button>
        )}
        {title && (
          <h1 className={cn(
            "text-lg font-bold text-foreground",
            !showBack && "text-center flex-1"
          )}>
            {title}
          </h1>
        )}
      </div>
      
      {/* Language Toggle */}
      {!title && (
        <div className="flex-1 flex justify-end">
          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card hover:bg-muted transition-colors"
          >
            <Icon name="language" size="sm" className="text-primary" />
            <span className="text-primary text-sm font-bold">
              {language === 'en' ? 'العربية' : 'English'}
            </span>
          </button>
        </div>
      )}
      
      {rightAction && (
        <div className="flex-1 flex justify-end">
          {rightAction}
        </div>
      )}
    </header>
  );
}
