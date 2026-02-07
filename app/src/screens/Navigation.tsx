import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/common/Icon';
import { Button } from '@/components/common/Button';
import { cn } from '@/lib/utils';

export function Navigation() {
  const { navigateTo, t, dir } = useApp();
  const isRtl = dir === 'rtl';
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  
  return (
    <div className="h-screen w-full relative bg-background overflow-hidden">
      {/* Full Screen Map Background */}
      <div className="absolute inset-0 z-0">
        {/* Simulated Map */}
        <div className="h-full w-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900">
          {/* Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(to right, #64748b 1px, transparent 1px),
                linear-gradient(to bottom, #64748b 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px'
            }}
          />
          
          {/* Route Line */}
          <svg className="absolute inset-0 h-full w-full pointer-events-none">
            <path
              d="M 180 800 L 180 500 Q 180 400 280 400 L 500 400"
              fill="none"
              stroke="#2191ed"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Current Location Puck */}
            <circle
              cx="180"
              cy="700"
              r="12"
              fill="#2191ed"
              stroke="white"
              strokeWidth="3"
              className="animate-pulse"
            />
          </svg>
          
          {/* Street Labels */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 bg-white/80 dark:bg-slate-800/80 px-3 py-1 rounded text-xs font-medium">
            King Fahd Rd
          </div>
        </div>
        
        {/* Overlay for contrast */}
        <div className="absolute inset-0 bg-white/5 dark:bg-black/10" />
      </div>
      
      {/* Top Floating Direction Card */}
      <div className="absolute top-0 left-0 right-0 z-20 px-4 pt-14 pb-4 bg-gradient-to-b from-black/20 to-transparent pointer-events-none">
        <div className={cn(
          "pointer-events-auto flex items-stretch justify-between gap-4 rounded-xl bg-card p-4 shadow-lg border border-border",
          isRtl && "flex-row-reverse"
        )}>
          {/* Direction Icon */}
          <div className="flex items-center justify-center w-16 bg-muted rounded-lg">
            <Icon name="turn_right" size="xl" className="text-foreground" />
          </div>
          
          {/* Instruction Text */}
          <div className="flex flex-col justify-center flex-[2_2_0px]">
            <div className={cn(
              "flex items-baseline gap-2",
              isRtl && "flex-row-reverse"
            )}>
              <p className="text-primary text-2xl font-bold leading-tight">200m</p>
            </div>
            <p className="text-foreground text-xl font-bold leading-tight">
              {t('nav.turnRight')}
            </p>
            <p className="text-muted-foreground text-sm font-medium leading-normal truncate">
              {language === 'en' ? 'onto King Fahd Rd' : 'إلى طريق الملك فهد'}
            </p>
          </div>
          
          {/* Next Step Preview */}
          <div className="hidden sm:flex flex-col items-end justify-center pl-2 border-l border-border">
            <Icon name="straight" size="sm" className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium">
              {language === 'en' ? 'Then 2km' : 'ثم 2 كم'}
            </span>
          </div>
        </div>
      </div>
      
      {/* Floating Side Controls */}
      <div className={cn(
        "absolute top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3",
        isRtl ? "left-4" : "right-4"
      )}>
        <button 
          onClick={() => navigateTo('home')}
          className="flex size-12 items-center justify-center rounded-full bg-card shadow-lg active:scale-95 transition-transform text-foreground hover:bg-muted"
        >
          <Icon name="my_location" />
        </button>
        <button 
          onClick={() => setVoiceEnabled(!voiceEnabled)}
          className={cn(
            "flex size-12 items-center justify-center rounded-full bg-card shadow-lg active:scale-95 transition-transform",
            voiceEnabled ? "text-primary" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Icon name={voiceEnabled ? 'volume_up' : 'volume_off'} />
        </button>
        <button className="flex size-12 items-center justify-center rounded-full bg-card shadow-lg active:scale-95 transition-transform text-foreground hover:bg-muted">
          <Icon name="report_problem" />
        </button>
      </div>
      
      {/* Bottom Information Sheet */}
      <div className="absolute bottom-0 left-0 right-0 z-30 flex flex-col justify-end items-stretch">
        <div className="flex flex-col items-stretch bg-card rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] border-t border-border">
          {/* Handle */}
          <div className="flex h-6 w-full items-center justify-center pt-3 pb-1">
            <div className="h-1.5 w-12 rounded-full bg-muted" />
          </div>
          
          <div className="px-6 pb-8 pt-2">
            {/* Trip Summary Row */}
            <div className={cn(
              "flex items-end justify-between mb-6",
              isRtl && "flex-row-reverse"
            )}>
              <div className="flex flex-col">
                <span className="text-muted-foreground text-sm font-medium mb-1">
                  {t('nav.arrival')}
                </span>
                <div className={cn(
                  "flex items-baseline gap-1",
                  isRtl && "flex-row-reverse"
                )}>
                  <h1 className="text-foreground tracking-tight text-4xl font-bold leading-none">
                    10:45 <span className="text-lg font-medium text-muted-foreground">AM</span>
                  </h1>
                </div>
              </div>
              <div className={cn(
                "flex items-center gap-4 text-right",
                isRtl && "text-left flex-row-reverse"
              )}>
                <div className="flex flex-col items-end">
                  <span className="text-green-600 dark:text-green-500 font-bold text-lg">15 min</span>
                  <span className="text-muted-foreground text-sm font-medium">12 km</span>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className={cn(
              "flex gap-3",
              isRtl && "flex-row-reverse"
            )}>
              <Button 
                fullWidth
                leftIcon={<Icon name="share_location" size="sm" />}
              >
                {t('nav.shareETA')}
              </Button>
              <button 
                onClick={() => navigateTo('home')}
                className="flex size-14 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 font-bold border border-red-100 dark:border-red-900/30 active:scale-95 transition-transform"
              >
                <Icon name="close" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Language helper
const language = 'en';
