import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/common/Button';
import { Chip } from '@/components/common/Chip';
import { Icon } from '@/components/common/Icon';
import { cn } from '@/lib/utils';
import type { TransportMode } from '@/types';

const transportModes: { id: TransportMode; icon: string; labelKey: string }[] = [
  { id: 'all', icon: 'apps', labelKey: 'home.all' },
  { id: 'bus', icon: 'directions_bus', labelKey: 'home.bus' },
  { id: 'metro', icon: 'train', labelKey: 'home.metro' },
  { id: 'tram', icon: 'tram', labelKey: 'home.tram' },
];

const recentDestinations = [
  { id: '1', name: 'Dubai Mall', address: 'Financial Center Rd, Downtown Dubai', icon: 'shopping_bag' },
  { id: '2', name: 'Home', address: 'Marina Gate 1, Dubai Marina', icon: 'home' },
  { id: '3', name: 'Office', address: 'Media City, Building 2', icon: 'work' },
];

export function Home() {
  const { navigateTo, t, dir } = useApp();
  const isRtl = dir === 'rtl';
  const [fromLocation, setFromLocation] = useState('Business Bay Metro Station');
  const [toLocation, setToLocation] = useState('');
  const [selectedMode, setSelectedMode] = useState<TransportMode>('all');
  
  const handleSwapLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };
  
  const handleSearch = () => {
    if (toLocation.trim()) {
      navigateTo('results');
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md px-4 py-3 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <span>Wasalni</span>
              <span className="text-primary font-cairo">وصلني</span>
            </h1>
          </div>
          <button 
            onClick={() => navigateTo('profile')}
            className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white dark:border-slate-700 shadow-sm"
          >
            <div className="w-full h-full bg-primary/20 flex items-center justify-center">
              <Icon name="person" size="md" className="text-primary" />
            </div>
          </button>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col gap-6 px-4 pt-4">
        {/* Trip Planner Card */}
        <section className="bg-card rounded-2xl shadow-card p-4 relative overflow-hidden border border-border/50">
          <div className="flex flex-col gap-4 relative">
            {/* Visual Connector Line */}
            <div className={cn(
              "absolute top-10 bottom-10 w-[2px] border-l-2 border-dotted border-muted",
              isRtl ? "right-[1.65rem]" : "left-[1.65rem]"
            )} />
            
            {/* From Input */}
            <div className="relative z-10">
              <div className={cn(
                "flex items-center gap-3",
                isRtl && "flex-row-reverse"
              )}>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon name="my_location" size="sm" />
                </div>
                <input
                  type="text"
                  value={fromLocation}
                  onChange={(e) => setFromLocation(e.target.value)}
                  placeholder={t('home.currentLocation')}
                  className="flex-1 rounded-xl border-0 bg-muted/50 py-3 px-4 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary transition-all"
                />
              </div>
            </div>
            
            {/* Swap Button */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20">
              <button
                onClick={handleSwapLocations}
                className="w-8 h-8 bg-card border border-border rounded-full flex items-center justify-center shadow-sm hover:bg-muted transition-colors"
              >
                <Icon name="swap_vert" size="sm" className="text-primary" />
              </button>
            </div>
            
            {/* To Input */}
            <div className="relative z-10">
              <div className={cn(
                "flex items-center gap-3",
                isRtl && "flex-row-reverse"
              )}>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-md shadow-primary/30">
                  <Icon name="location_on" size="sm" />
                </div>
                <input
                  type="text"
                  value={toLocation}
                  onChange={(e) => setToLocation(e.target.value)}
                  placeholder={t('home.whereTo')}
                  className="flex-1 rounded-xl border-0 bg-muted py-3 px-4 text-base font-semibold text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary transition-all shadow-inner"
                  autoFocus
                />
              </div>
            </div>
          </div>
          
          {/* Search Button */}
          {toLocation.trim() && (
            <div className="mt-4 pt-4 border-t border-border">
              <Button fullWidth onClick={handleSearch}>
                {language === 'en' ? 'Find Routes' : 'البحث عن مسارات'}
              </Button>
            </div>
          )}
        </section>
        
        {/* Transport Mode Chips */}
        <section>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {transportModes.map((mode) => (
              <Chip
                key={mode.id}
                active={selectedMode === mode.id}
                onClick={() => setSelectedMode(mode.id)}
                icon={<Icon name={mode.icon} size="sm" />}
              >
                {t(mode.labelKey)}
              </Chip>
            ))}
          </div>
        </section>
        
        {/* AI Smart Suggestion Card */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-primary/5 p-1 shadow-card border border-primary/10">
          {/* Decorative Background */}
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
          
          <div className="relative flex flex-col gap-0 rounded-xl bg-card/50 p-4 backdrop-blur-sm">
            {/* Badge Row */}
            <div className="mb-3 flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-primary to-blue-400 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                <Icon name="auto_awesome" size="sm" />
                <span>AI Route</span>
                <span className="mx-1 h-3 w-[1px] bg-white/30" />
                <span className="font-cairo font-medium">مسار ذكي</span>
              </div>
              <span className="flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
            </div>
            
            {/* Content */}
            <div className={cn(
              "flex gap-4",
              isRtl && "flex-row-reverse"
            )}>
              <div className="flex-1 space-y-2">
                <h3 className="text-lg font-bold leading-tight text-foreground">
                  {language === 'en' ? 'Traffic is light to ' : 'الازدحام خفيف إلى '}
                  <span className="text-primary">{language === 'en' ? 'Downtown' : 'وسط المدينة'}</span>
                </h3>
                <div className={cn(
                  "flex items-center gap-2 text-sm text-muted-foreground",
                  isRtl && "flex-row-reverse"
                )}>
                  <span className="font-medium text-foreground">24 min</span>
                  <span>•</span>
                  <span className={cn(
                    "flex items-center gap-1",
                    isRtl && "flex-row-reverse"
                  )}>
                    <Icon name="train" size="sm" />
                    {language === 'en' ? 'Metro + Walking' : 'مترو + مشي'}
                  </span>
                </div>
              </div>
              
              {/* Map Preview */}
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted shadow-inner relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-metro/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon name="map" size="lg" className="text-primary/40" />
                </div>
              </div>
            </div>
            
            {/* Action */}
            <div className={cn(
              "mt-4 flex justify-end",
              isRtl && "justify-start"
            )}>
              <button 
                onClick={() => navigateTo('results')}
                className="group flex items-center gap-2 rounded-lg bg-muted px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted/80"
              >
                <span>{t('home.goNow')}</span>
                <Icon 
                  name={isRtl ? 'arrow_back' : 'arrow_forward'} 
                  size="sm" 
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </section>
        
        {/* Recent Destinations */}
        <section>
          <div className="mb-3 flex items-center justify-between px-1">
            <h3 className="text-base font-bold text-foreground">{t('home.recent')}</h3>
            <button className="text-sm font-medium text-primary hover:text-primary-dark">
              {t('home.clear')}
            </button>
          </div>
          
          <div className="flex flex-col gap-2">
            {recentDestinations.map((dest) => (
              <button
                key={dest.id}
                onClick={() => setToLocation(dest.name)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-xl bg-card p-3 text-left shadow-card border border-border/50 transition-colors hover:bg-muted/50 active:bg-muted",
                  isRtl && "flex-row-reverse text-right"
                )}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <Icon name={dest.icon} size="sm" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-sm font-semibold text-foreground">{dest.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{dest.address}</p>
                </div>
                <div className="text-muted-foreground">
                  <Icon 
                    name={isRtl ? 'arrow_back' : 'arrow_forward'} 
                    size="sm" 
                    className={isRtl ? '' : '-rotate-45'}
                  />
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

// Language helper for this component
const language = 'en'; // This would come from context
