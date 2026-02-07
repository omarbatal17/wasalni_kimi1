import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/common/Icon';
import { cn } from '@/lib/utils';

type SavedTab = 'locations' | 'routes';

interface SavedLocation {
  id: string;
  name: string;
  address: string;
  type: 'home' | 'work' | 'favorite';
}

interface SavedRoute {
  id: string;
  name: string;
  from: string;
  to: string;
  mode: string;
  lastUsed: string;
}

const savedLocations: SavedLocation[] = [
  { id: '1', name: 'Home', address: 'Marina Gate 1, Dubai Marina', type: 'home' },
  { id: '2', name: 'Work', address: 'Media City, Building 2', type: 'work' },
  { id: '3', name: 'Dubai Mall', address: 'Financial Center Rd, Downtown Dubai', type: 'favorite' },
  { id: '4', name: 'Gym', address: 'Marina Walk, Dubai Marina', type: 'favorite' },
];

const savedRoutes: SavedRoute[] = [
  { id: '1', name: 'Home to Work', from: 'Home', to: 'Work', mode: 'metro', lastUsed: '2 days ago' },
  { id: '2', name: 'Work to Mall', from: 'Work', to: 'Dubai Mall', mode: 'bus', lastUsed: '1 week ago' },
];

const typeIcons: Record<string, string> = {
  home: 'home',
  work: 'work',
  favorite: 'star',
};

export function Saved() {
  const { navigateTo, t, dir } = useApp();
  const isRtl = dir === 'rtl';
  const [activeTab, setActiveTab] = useState<SavedTab>('locations');
  
  return (
    <div className="min-h-screen flex flex-col bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md px-4 py-3 border-b border-border">
        <div className={cn(
          "flex items-center justify-between",
          isRtl && "flex-row-reverse"
        )}>
          <h1 className="text-xl font-bold text-foreground">{t('nav.saved')}</h1>
          <button 
            onClick={() => navigateTo('home')}
            className="flex size-10 items-center justify-center rounded-full hover:bg-muted transition-colors"
          >
            <Icon name="home" size="sm" />
          </button>
        </div>
      </header>
      
      {/* Tabs */}
      <div className="bg-card px-4 pt-2 border-b border-border">
        <div className={cn(
          "flex gap-6",
          isRtl && "flex-row-reverse"
        )}>
          {(['locations', 'routes'] as SavedTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "pb-3 text-sm font-semibold border-b-2 transition-colors",
                activeTab === tab 
                  ? "text-primary border-primary" 
                  : "text-muted-foreground border-transparent hover:text-foreground"
              )}
            >
              {t(`saved.${tab}`)}
            </button>
          ))}
        </div>
      </div>
      
      {/* Content */}
      <main className="flex-1 p-4">
        {activeTab === 'locations' ? (
          /* Saved Locations */
          <div className="flex flex-col gap-3">
            {/* Add New Button */}
            <button className={cn(
              "flex items-center gap-3 p-4 rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-colors",
              isRtl && "flex-row-reverse"
            )}>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Icon name="add" size="sm" className="text-primary" />
              </div>
              <span className="font-semibold text-foreground">{t('saved.addNew')}</span>
            </button>
            
            {savedLocations.map((location) => (
              <div 
                key={location.id}
                className={cn(
                  "flex items-center gap-4 bg-card p-4 rounded-xl border border-border shadow-sm",
                  isRtl && "flex-row-reverse"
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                  location.type === 'home' ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" :
                  location.type === 'work' ? "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" :
                  "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
                )}>
                  <Icon name={typeIcons[location.type]} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground">{location.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{location.address}</p>
                </div>
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  <Icon name="more_vert" size="sm" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          /* Saved Routes */
          <div className="flex flex-col gap-3">
            {/* Add New Button */}
            <button className={cn(
              "flex items-center gap-3 p-4 rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-colors",
              isRtl && "flex-row-reverse"
            )}>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Icon name="add" size="sm" className="text-primary" />
              </div>
              <span className="font-semibold text-foreground">{t('saved.addNew')}</span>
            </button>
            
            {savedRoutes.map((route) => (
              <div 
                key={route.id}
                className={cn(
                  "flex items-center gap-4 bg-card p-4 rounded-xl border border-border shadow-sm",
                  isRtl && "flex-row-reverse"
                )}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon name="route" className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground">{route.name}</p>
                  <div className={cn(
                    "flex items-center gap-1 text-sm text-muted-foreground",
                    isRtl && "flex-row-reverse"
                  )}>
                    <span>{route.from}</span>
                    <Icon name={isRtl ? 'arrow_back' : 'arrow_forward'} size="sm" />
                    <span>{route.to}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {language === 'en' ? 'Last used ' : 'آخر استخدام '}{route.lastUsed}
                  </p>
                </div>
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  <Icon name="more_vert" size="sm" />
                </button>
              </div>
            ))}
          </div>
        )}
        
        {/* Empty State */}
        {((activeTab === 'locations' && savedLocations.length === 0) ||
          (activeTab === 'routes' && savedRoutes.length === 0)) && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
              <Icon name="bookmark" size="xl" className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {t('saved.noSaved')}
            </h3>
            <p className="text-muted-foreground text-sm">
              {t('saved.addFavorites')}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

// Language helper
const language = 'en';
