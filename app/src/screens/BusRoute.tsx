import React, { useState, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/common/Icon';
import { cn } from '@/lib/utils';
import { Button } from '@/components/common/Button';

interface RouteStep {
  id: string;
  type: 'walk' | 'board' | 'ride' | 'alight';
  instruction: string;
  details?: string;
  time: string;
  duration?: string;
  icon: string;
  color: string;
}

const routeSteps: RouteStep[] = [
  {
    id: '1',
    type: 'walk',
    instruction: 'Walk to Station A',
    details: '300m • Flat terrain',
    time: '4 min',
    icon: 'directions_walk',
    color: 'walking',
  },
  {
    id: '2',
    type: 'board',
    instruction: 'Board Bus 42',
    details: 'Platform 2 • Typically crowded',
    time: '10:30 AM',
    icon: 'directions_bus',
    color: 'bus',
  },
  {
    id: '3',
    type: 'ride',
    instruction: 'Ride 5 stops',
    details: '12 min',
    duration: '12 min',
    time: '',
    icon: 'format_list_bulleted',
    color: 'bus',
  },
  {
    id: '4',
    type: 'alight',
    instruction: 'Get off at Central Park',
    details: '',
    time: '10:42 AM',
    icon: 'circle',
    color: 'bus',
  },
  {
    id: '5',
    type: 'walk',
    instruction: 'Walk to Destination',
    details: 'Entrance is on the right',
    time: '2 min',
    icon: 'directions_walk',
    color: 'walking',
  },
];

export function BusRoute() {
  const { navigateTo, t, dir } = useApp();
  const isRtl = dir === 'rtl';
  const [isLiveTracking, setIsLiveTracking] = useState(true);
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  
  const toggleSheet = () => {
    setSheetExpanded(!sheetExpanded);
  };
  
  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Top Section: Map */}
      <div 
        className={cn(
          "relative w-full bg-slate-200 overflow-hidden transition-all duration-300",
          sheetExpanded ? "h-[30%]" : "h-[60%]"
        )}
      >
        {/* Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900">
          {/* Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
          />
          
          {/* Route Path SVG */}
          <svg className="absolute inset-0 h-full w-full pointer-events-none">
            {/* Walking Path */}
            <path
              d="M 80 500 Q 120 450 150 400"
              fill="none"
              stroke="#95a5a6"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="8,6"
            />
            {/* Bus Route */}
            <path
              d="M 150 400 C 180 350, 250 350, 280 250 T 320 150"
              fill="none"
              stroke="#3498db"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
          
          {/* Start Point */}
          <div 
            className="absolute z-20 flex flex-col items-center"
            style={{ left: '65px', top: '485px' }}
          >
            <div className="relative flex items-center justify-center">
              <div className="h-4 w-4 bg-primary rounded-full ring-4 ring-white dark:ring-slate-800 shadow-lg" />
              <div className="absolute h-12 w-12 bg-primary/20 rounded-full animate-ping opacity-75" />
            </div>
          </div>
          
          {/* Bus Icon (Live) */}
          <div 
            className="absolute z-30 flex flex-col items-center"
            style={{ left: '260px', top: '230px' }}
          >
            <div className="relative">
              <div className="bg-bus text-white p-2 rounded-full shadow-xl border-2 border-white dark:border-slate-800 z-10 relative">
                <Icon name="directions_bus" size="sm" />
              </div>
              <div className="absolute inset-0 bg-bus rounded-full opacity-30 scale-150 animate-pulse" />
            </div>
            <div className="mt-2 bg-bus text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md">
              2 min away
            </div>
          </div>
          
          {/* Destination */}
          <div 
            className="absolute z-20 flex flex-col items-center"
            style={{ left: '305px', top: '110px' }}
          >
            <Icon name="location_on" size="lg" className="text-red-500 drop-shadow-md material-symbols-filled" />
            <span className="bg-white/90 dark:bg-slate-900/90 px-2 py-0.5 rounded text-[10px] font-bold shadow-sm backdrop-blur-md">
              Central Park
            </span>
          </div>
        </div>
        
        {/* Floating Top Bar */}
        <div className="absolute top-0 left-0 right-0 z-20 p-4 pt-12 bg-gradient-to-b from-black/20 to-transparent pointer-events-none">
          <div className={cn(
            "flex items-center justify-between pointer-events-auto",
            isRtl && "flex-row-reverse"
          )}>
            <button 
              onClick={() => navigateTo('results')}
              className="bg-white dark:bg-slate-800 text-foreground size-10 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
            >
              <Icon name={isRtl ? 'arrow_forward' : 'arrow_back'} size="sm" />
            </button>
            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <span className="text-sm font-semibold flex items-center gap-2">
                <Icon name="directions_bus" size="sm" className="text-bus" />
                Route 42
              </span>
            </div>
            <button className="bg-white dark:bg-slate-800 text-foreground size-10 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform">
              <Icon name="more_horiz" size="sm" />
            </button>
          </div>
        </div>
        
        {/* Re-center Button */}
        <button className="absolute bottom-6 right-4 z-20 bg-white dark:bg-slate-800 text-primary p-3 rounded-full shadow-lg border border-border active:bg-muted">
          <Icon name="my_location" size="sm" />
        </button>
        
        {/* Zoom Controls */}
        <div className="absolute bottom-20 right-4 z-20 flex flex-col gap-2">
          <button className="bg-white dark:bg-slate-800 text-muted-foreground p-2 rounded-lg shadow-md border border-border hover:bg-muted">
            <Icon name="add" size="sm" />
          </button>
          <button className="bg-white dark:bg-slate-800 text-muted-foreground p-2 rounded-lg shadow-md border border-border hover:bg-muted">
            <Icon name="remove" size="sm" />
          </button>
        </div>
      </div>
      
      {/* Bottom Section: Info Panel */}
      <div 
        ref={sheetRef}
        className={cn(
          "relative flex-1 bg-background w-full rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] flex flex-col -mt-4 z-30 overflow-hidden border-t border-white/20 dark:border-border/50 transition-all duration-300",
          sheetExpanded && "flex-[2]"
        )}
      >
        {/* Drag Handle */}
        <div 
          className="flex items-center justify-center pt-3 pb-1 flex-shrink-0 cursor-grab active:cursor-grabbing"
          onClick={toggleSheet}
        >
          <div className="h-1.5 w-12 rounded-full bg-muted" />
        </div>
        
        {/* Header / Action Panel */}
        <div className="px-5 py-3 border-b border-border flex-shrink-0">
          <div className={cn(
            "flex items-center justify-between gap-4",
            isRtl && "flex-row-reverse"
          )}>
            <div className="flex flex-col">
              <h2 className={cn(
                "text-xl font-bold leading-tight flex items-center gap-2",
                isRtl && "flex-row-reverse"
              )}>
                <span className="bg-bus text-white px-1.5 py-0.5 rounded text-sm font-bold">42</span>
                <span>To Downtown</span>
              </h2>
              <p className={cn(
                "text-muted-foreground text-sm mt-1 font-medium flex items-center gap-1",
                isRtl && "flex-row-reverse"
              )}>
                <span className="text-green-600 dark:text-green-400 font-bold">{t('route.onTime')}</span>
                <span>•</span>
                <span>10:42 AM {t('route.arrival')}</span>
                <span>•</span>
                <span>$2.50</span>
              </p>
            </div>
            
            {/* Live Tracking Toggle */}
            <div className="flex flex-col items-center gap-1">
              <label className="relative flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isLiveTracking}
                  onChange={(e) => setIsLiveTracking(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
              </label>
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                {t('route.live')}
              </span>
            </div>
          </div>
        </div>
        
        {/* Scrollable Timeline */}
        <div className="flex-1 overflow-y-auto px-5 py-2 no-scrollbar">
          <div className={cn(
            "grid gap-x-4 pb-20",
            isRtl ? "grid-cols-[1fr_24px]" : "grid-cols-[24px_1fr]"
          )}>
            {routeSteps.map((step, index) => (
              <React.Fragment key={step.id}>
                {/* Timeline Line & Icon */}
                <div className="flex flex-col items-center">
                  {index > 0 && (
                    <div className={cn(
                      "w-[2px] flex-1",
                      step.type === 'walk' ? "border-l-2 border-dashed border-walking" : "bg-bus",
                      index === 1 && "h-2"
                    )} />
                  )}
                  <div className={cn(
                    "z-10 flex items-center justify-center",
                    step.type === 'board' 
                      ? "bg-bus rounded-full p-1 shadow-md" 
                      : step.type === 'alight'
                      ? "bg-background border-2 border-bus rounded-full h-3 w-3"
                      : "bg-background border-2 border-walking rounded-full p-0.5"
                  )}>
                    {step.type !== 'alight' && (
                      <Icon 
                        name={step.icon} 
                        size="sm" 
                        className={cn(
                          step.type === 'board' ? "text-white" : `text-${step.color}`
                        )} 
                      />
                    )}
                  </div>
                  {index < routeSteps.length - 1 && (
                    <div className={cn(
                      "w-[2px] flex-1 my-1",
                      step.type === 'walk' || routeSteps[index + 1]?.type === 'walk'
                        ? "border-l-2 border-dashed border-walking"
                        : "bg-bus"
                    )} />
                  )}
                </div>
                
                {/* Step Content */}
                <div className={cn(
                  "flex flex-col py-2",
                  isRtl && "text-right"
                )}>
                  {step.type === 'ride' ? (
                    <div className="bg-muted rounded-lg p-3 flex items-center justify-between border border-border">
                      <div className={cn(
                        "flex items-center gap-3",
                        isRtl && "flex-row-reverse"
                      )}>
                        <Icon name={step.icon} size="sm" className="text-muted-foreground" />
                        <div>
                          <p className="text-xs font-bold">{step.instruction}</p>
                          <p className="text-[10px] text-muted-foreground">{step.details}</p>
                        </div>
                      </div>
                      <Icon name="expand_more" size="sm" className="text-muted-foreground" />
                    </div>
                  ) : (
                    <>
                      <div className={cn(
                        "flex justify-between items-start",
                        isRtl && "flex-row-reverse"
                      )}>
                        <p className={cn(
                          "font-bold text-sm",
                          step.type === 'board' && "text-primary"
                        )}>
                          {step.instruction}
                        </p>
                        <span className="text-xs font-bold text-muted-foreground">{step.time}</span>
                      </div>
                      {step.details && (
                        <p className="text-muted-foreground text-xs mt-0.5">{step.details}</p>
                      )}
                    </>
                  )}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
        
        {/* Start Navigation Button */}
        <div className="absolute bottom-4 left-4 right-4 z-40">
          <Button 
            fullWidth 
            onClick={() => navigateTo('navigation')}
            leftIcon={<Icon name="navigation" size="sm" />}
          >
            {language === 'en' ? 'Start Navigation' : 'بدء التنقل'}
          </Button>
        </div>
      </div>
    </div>
  );
}

// Language helper
const language = 'en';
