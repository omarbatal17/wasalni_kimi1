import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/common/Icon';
import { cn } from '@/lib/utils';
import type { TransportMode } from '@/types';

type ResultTab = 'ai' | 'fastest' | 'cheapest';

interface RouteOption {
  id: string;
  mode: TransportMode;
  lineName?: string;
  duration: number;
  price: number;
  transfers: number;
  departureTime: string;
  arrivalTime: string;
  co2Saved?: number;
  isAiRecommended?: boolean;
  walkingTime?: number;
}

const routeOptions: RouteOption[] = [
  {
    id: '1',
    mode: 'bus',
    lineName: 'Bus Line 402',
    duration: 24,
    price: 2.50,
    transfers: 0,
    departureTime: '10:00',
    arrivalTime: '10:24',
    co2Saved: 1.2,
    isAiRecommended: true,
  },
  {
    id: '2',
    mode: 'metro',
    lineName: 'Metro Line 1',
    duration: 18,
    price: 3.00,
    transfers: 0,
    departureTime: '10:05',
    arrivalTime: '10:23',
    walkingTime: 4,
  },
  {
    id: '3',
    mode: 'bus',
    lineName: 'Walk + Bus',
    duration: 42,
    price: 1.50,
    transfers: 1,
    departureTime: '10:00',
    arrivalTime: '10:42',
  },
  {
    id: '4',
    mode: 'train',
    lineName: 'Rideshare',
    duration: 15,
    price: 18,
    transfers: 0,
    departureTime: '10:00',
    arrivalTime: '10:15',
  },
];

const tabs: { id: ResultTab; icon: string; labelKey: string }[] = [
  { id: 'ai', icon: 'auto_awesome', labelKey: 'results.aiPick' },
  { id: 'fastest', icon: 'timer', labelKey: 'results.fastest' },
  { id: 'cheapest', icon: 'attach_money', labelKey: 'results.cheapest' },
];

const modeColors: Record<TransportMode, string> = {
  all: 'text-primary',
  bus: 'text-bus',
  metro: 'text-metro',
  train: 'text-train',
  tram: 'text-metro',
};

const modeBgColors: Record<TransportMode, string> = {
  all: 'bg-primary/10',
  bus: 'bg-bus/10',
  metro: 'bg-metro/10',
  train: 'bg-train/10',
  tram: 'bg-metro/10',
};

const modeIcons: Record<TransportMode, string> = {
  all: 'directions',
  bus: 'directions_bus',
  metro: 'train',
  train: 'directions_railway',
  tram: 'tram',
};

export function Results() {
  const { navigateTo, t, dir } = useApp();
  const isRtl = dir === 'rtl';
  const [activeTab, setActiveTab] = useState<ResultTab>('ai');
  
  const handleViewDetails = (route: RouteOption) => {
    if (route.mode === 'bus') {
      navigateTo('bus-route');
    } else if (route.mode === 'metro') {
      navigateTo('metro-route');
    } else if (route.mode === 'train') {
      navigateTo('train-route');
    } else {
      navigateTo('bus-route');
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-background pb-24">
      {/* Top App Bar */}
      <header className="flex items-center justify-between bg-card px-4 py-3 shadow-sm border-b border-border sticky top-0 z-10">
        <button 
          onClick={() => navigateTo('home')}
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-muted transition-colors"
        >
          <Icon name={isRtl ? 'arrow_forward' : 'arrow_back'} />
        </button>
        
        <div className="flex-1 px-4 text-center">
          <div className={cn(
            "flex items-center justify-center gap-2 text-sm text-muted-foreground font-medium",
            isRtl && "flex-row-reverse"
          )}>
            <Icon name="home" size="sm" />
            <span>Home</span>
            <Icon name={isRtl ? 'arrow_back' : 'arrow_forward'} size="sm" />
          </div>
          <h2 className="text-foreground text-base font-bold leading-tight">Downtown Office</h2>
        </div>
        
        <button className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-muted transition-colors">
          <Icon name="tune" />
        </button>
      </header>
      
      {/* Tabs */}
      <div className="bg-card px-4 pt-2 pb-0 border-b border-border">
        <div className={cn(
          "flex border-b border-border",
          isRtl && "flex-row-reverse"
        )}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "group flex flex-1 flex-col items-center justify-center pb-3 pt-2 relative",
                activeTab === tab.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon 
                name={tab.icon} 
                size="sm" 
                className={cn(
                  "mb-1",
                  activeTab === tab.id && "material-symbols-filled"
                )} 
              />
              <p className={cn(
                "text-xs font-bold tracking-wide",
                activeTab === tab.id && "text-primary"
              )}>
                {t(tab.labelKey)}
              </p>
              <div className={cn(
                "absolute bottom-0 h-[3px] w-full rounded-t-full transition-colors",
                activeTab === tab.id ? "bg-primary" : "bg-transparent group-hover:bg-muted"
              )} />
            </button>
          ))}
        </div>
      </div>
      
      {/* Route Cards */}
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {routeOptions.map((route) => (
          <div
            key={route.id}
            className={cn(
              "relative flex flex-col gap-3 rounded-xl bg-card p-4 shadow-card border border-border/50",
              route.isAiRecommended && "ring-2 ring-primary/20"
            )}
          >
            {/* AI Badge */}
            {route.isAiRecommended && (
              <div className={cn(
                "absolute -top-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm flex items-center gap-1",
                isRtl ? "right-4" : "left-4"
              )}>
                <Icon name="eco" size="sm" />
                <span>AI RECOMMENDED</span>
              </div>
            )}
            
            <div className={cn(
              "flex items-start justify-between gap-4 mt-1",
              isRtl && "flex-row-reverse"
            )}>
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                {/* Mode Icon & Line */}
                <div className={cn(
                  "flex items-center gap-2 mb-1",
                  isRtl && "flex-row-reverse"
                )}>
                  <div className={cn(
                    "p-1.5 rounded-lg",
                    modeBgColors[route.mode]
                  )}>
                    <Icon 
                      name={modeIcons[route.mode]} 
                      size="md" 
                      className={modeColors[route.mode]} 
                    />
                  </div>
                  <span className="text-muted-foreground text-xs font-medium truncate">
                    {route.lineName}
                  </span>
                </div>
                
                {/* Duration & Time */}
                <div className={cn(
                  "flex items-baseline gap-2",
                  isRtl && "flex-row-reverse"
                )}>
                  <h3 className="text-foreground text-xl font-bold">{route.duration} min</h3>
                  <span className="text-muted-foreground text-xs font-medium">
                    {route.departureTime} - {route.arrivalTime}
                  </span>
                </div>
                
                {/* Price & Transfers */}
                <div className={cn(
                  "flex items-center gap-3 mt-2",
                  isRtl && "flex-row-reverse"
                )}>
                  <span className="text-foreground text-sm font-semibold">
                    ${route.price.toFixed(2)}
                  </span>
                  <span className="text-border">•</span>
                  <span className="text-muted-foreground text-xs">
                    {route.transfers} {t('results.transfers')}
                  </span>
                  {route.walkingTime && (
                    <>
                      <span className="text-border">•</span>
                      <span className="text-muted-foreground text-xs">
                        Walking {route.walkingTime} min
                      </span>
                    </>
                  )}
                </div>
                
                {/* CO2 Saved */}
                {route.co2Saved && (
                  <div className={cn(
                    "flex items-center gap-1 mt-1 text-emerald-600 dark:text-emerald-400",
                    isRtl && "flex-row-reverse"
                  )}>
                    <Icon name="forest" size="sm" />
                    <span className="text-xs font-medium">{route.co2Saved}kg {t('results.co2Saved')}</span>
                  </div>
                )}
              </div>
              
              {/* Map Snippet */}
              <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden relative shadow-inner bg-muted">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-metro/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon name="map" size="md" className="text-primary/40" />
                </div>
              </div>
            </div>
            
            {/* View Details Button */}
            <button
              onClick={() => handleViewDetails(route)}
              className={cn(
                "w-full mt-1 flex items-center justify-center rounded-lg h-10 text-sm font-semibold transition-colors",
                route.isAiRecommended 
                  ? "bg-primary text-white shadow-primary-glow hover:bg-primary-dark" 
                  : "bg-primary/10 text-primary hover:bg-primary/20"
              )}
            >
              {t('results.viewDetails')}
            </button>
          </div>
        ))}
      </main>
    </div>
  );
}
