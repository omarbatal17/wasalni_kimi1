import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/common/Icon';
import { cn } from '@/lib/utils';

type TripTab = 'upcoming' | 'past';

interface Trip {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  duration: number;
  price: number;
  modes: string[];
  status: 'completed' | 'cancelled' | 'upcoming';
}

const trips: Trip[] = [
  {
    id: '1',
    from: 'Dubai Marina',
    to: 'Dubai Mall',
    date: 'Today',
    time: '09:30 AM',
    duration: 35,
    price: 5.50,
    modes: ['metro', 'walking'],
    status: 'upcoming',
  },
  {
    id: '2',
    from: 'Business Bay',
    to: 'Airport Terminal 3',
    date: 'Yesterday',
    time: '02:15 PM',
    duration: 28,
    price: 7.00,
    modes: ['metro'],
    status: 'completed',
  },
  {
    id: '3',
    from: 'Home',
    to: 'Office',
    date: 'Jan 15',
    time: '08:00 AM',
    duration: 24,
    price: 3.50,
    modes: ['bus', 'walking'],
    status: 'completed',
  },
  {
    id: '4',
    from: 'Downtown',
    to: 'Marina',
    date: 'Jan 12',
    time: '06:30 PM',
    duration: 42,
    price: 4.00,
    modes: ['tram', 'walking'],
    status: 'cancelled',
  },
];

const modeIcons: Record<string, string> = {
  bus: 'directions_bus',
  metro: 'train',
  tram: 'tram',
  walking: 'directions_walk',
  train: 'directions_railway',
};

export function Trips() {
  const { navigateTo, t, dir } = useApp();
  const isRtl = dir === 'rtl';
  const [activeTab, setActiveTab] = useState<TripTab>('upcoming');
  
  const filteredTrips = trips.filter(trip => 
    activeTab === 'upcoming' ? trip.status === 'upcoming' : trip.status !== 'upcoming'
  );
  
  return (
    <div className="min-h-screen flex flex-col bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md px-4 py-3 border-b border-border">
        <div className={cn(
          "flex items-center justify-between",
          isRtl && "flex-row-reverse"
        )}>
          <h1 className="text-xl font-bold text-foreground">{t('nav.trips')}</h1>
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
          {(['upcoming', 'past'] as TripTab[]).map((tab) => (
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
              {t(`trips.${tab}`)}
            </button>
          ))}
        </div>
      </div>
      
      {/* Trips List */}
      <main className="flex-1 p-4">
        {filteredTrips.length > 0 ? (
          <div className="flex flex-col gap-3">
            {filteredTrips.map((trip) => (
              <div 
                key={trip.id}
                className="bg-card rounded-xl p-4 border border-border shadow-sm"
              >
                {/* Header */}
                <div className={cn(
                  "flex items-center justify-between mb-3",
                  isRtl && "flex-row-reverse"
                )}>
                  <div className={cn(
                    "flex items-center gap-2",
                    isRtl && "flex-row-reverse"
                  )}>
                    <span className="text-sm font-medium text-muted-foreground">
                      {trip.date}
                    </span>
                    <span className="text-border">•</span>
                    <span className="text-sm text-muted-foreground">{trip.time}</span>
                  </div>
                  <span className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full",
                    trip.status === 'completed' && "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
                    trip.status === 'cancelled' && "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
                    trip.status === 'upcoming' && "bg-primary/10 text-primary"
                  )}>
                    {trip.status === 'completed' ? (language === 'en' ? 'Completed' : 'مكتملة') :
                     trip.status === 'cancelled' ? (language === 'en' ? 'Cancelled' : 'ملغاة') :
                     (language === 'en' ? 'Upcoming' : 'قادمة')}
                  </span>
                </div>
                
                {/* Route */}
                <div className={cn(
                  "flex items-center gap-3 mb-3",
                  isRtl && "flex-row-reverse"
                )}>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{trip.from}</p>
                  </div>
                  <div className={cn(
                    "flex items-center gap-1 text-muted-foreground",
                    isRtl && "flex-row-reverse"
                  )}>
                    <div className="flex -space-x-1">
                      {trip.modes.map((mode, idx) => (
                        <div 
                          key={idx}
                          className="w-6 h-6 rounded-full bg-muted flex items-center justify-center border-2 border-card"
                          style={{ marginLeft: idx > 0 ? '-4px' : '0' }}
                        >
                          <Icon name={modeIcons[mode]} size="sm" className="text-primary" />
                        </div>
                      ))}
                    </div>
                    <Icon name={isRtl ? 'arrow_back' : 'arrow_forward'} size="sm" />
                  </div>
                  <div className="flex-1">
                    <p className={cn(
                      "font-semibold text-foreground",
                      isRtl && "text-right"
                    )}>{trip.to}</p>
                  </div>
                </div>
                
                {/* Footer */}
                <div className={cn(
                  "flex items-center justify-between pt-3 border-t border-border",
                  isRtl && "flex-row-reverse"
                )}>
                  <div className={cn(
                    "flex items-center gap-3",
                    isRtl && "flex-row-reverse"
                  )}>
                    <span className="text-sm text-muted-foreground">
                      {trip.duration} min
                    </span>
                    <span className="text-border">•</span>
                    <span className="text-sm font-semibold text-foreground">
                      ${trip.price.toFixed(2)}
                    </span>
                  </div>
                  <button 
                    onClick={() => navigateTo('home')}
                    className="text-primary text-sm font-semibold hover:underline"
                  >
                    {t('trips.repeat')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
              <Icon name="route" size="xl" className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {t('trips.noTrips')}
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              {t('trips.startExploring')}
            </p>
            <button 
              onClick={() => navigateTo('home')}
              className="px-6 py-3 bg-primary text-white rounded-xl font-semibold shadow-primary-glow hover:bg-primary-dark transition-colors"
            >
              {language === 'en' ? 'Plan a Trip' : 'خطط لرحلة'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

// Language helper
const language = 'en';
