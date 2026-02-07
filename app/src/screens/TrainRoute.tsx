import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/common/Icon';
import { Button } from '@/components/common/Button';
import { cn } from '@/lib/utils';

interface TrainStation {
  id: string;
  name: string;
  arrivalTime: string;
  platform: string;
  status: 'completed' | 'current' | 'upcoming';
  connections?: { type: string; icon: string; name: string; color: string }[];
}

const trainStations: TrainStation[] = [
  { 
    id: '1', 
    name: 'Ramses Station', 
    arrivalTime: '08:00 AM', 
    platform: '4', 
    status: 'completed' 
  },
  { 
    id: '2', 
    name: 'Banha', 
    arrivalTime: '08:45 AM', 
    platform: '2', 
    status: 'current',
    connections: [
      { type: 'bus', icon: 'directions_bus', name: 'Bus 40', color: 'orange' }
    ]
  },
  { id: '3', name: 'Tanta', arrivalTime: '09:30 AM', platform: '1', status: 'upcoming' },
  { id: '4', name: 'Damanhour', arrivalTime: '10:15 AM', platform: '3', status: 'upcoming' },
  { id: '5', name: 'Sidi Gaber', arrivalTime: '10:45 AM', platform: '', status: 'upcoming' },
];

const connections = [
  { type: 'bus', icon: 'directions_bus', name: 'Banha City Loop', details: 'Every 15 mins • Stop A2', color: 'orange' },
  { type: 'taxi', icon: 'local_taxi', name: 'Station Taxi Hub', details: 'Available 24/7', color: 'blue' },
];

export function TrainRoute() {
  const { navigateTo, t, dir } = useApp();
  const isRtl = dir === 'rtl';
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  
  return (
    <div className="min-h-screen flex flex-col bg-background pb-24">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 flex items-center bg-card/95 backdrop-blur-sm p-4 pb-2 justify-between border-b border-border">
        <button 
          onClick={() => navigateTo('results')}
          className="text-foreground flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-muted transition-colors"
        >
          <Icon name={isRtl ? 'arrow_forward' : 'arrow_back'} />
        </button>
        <div className="flex flex-col items-center flex-1">
          <h2 className="text-foreground text-lg font-bold leading-tight tracking-tight">Express 402</h2>
          <span className="text-muted-foreground text-xs font-medium">
            {language === 'en' ? 'Cairo - Alexandria' : 'القاهرة - الإسكندرية'}
          </span>
        </div>
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-muted transition-colors text-primary">
          <Icon name="share" />
        </button>
      </header>
      
      <main className="flex-1 flex flex-col">
        {/* Service Status Banner */}
        <div className="p-4">
          <div className="flex flex-col gap-4 rounded-xl border border-primary/20 bg-primary/5 p-4 dark:border-primary/30 dark:bg-primary/10">
            <div className={cn(
              "flex items-start justify-between gap-4",
              isRtl && "flex-row-reverse"
            )}>
              <div className={cn(
                "flex gap-3",
                isRtl && "flex-row-reverse"
              )}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon name="check_circle" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-foreground text-sm font-bold leading-tight">
                    {language === 'en' ? 'Service Status: On Time' : 'حالة الخدمة: في الموعد'}
                  </p>
                  <p className="text-muted-foreground text-sm font-normal leading-normal">
                    {language === 'en' 
                      ? 'Train is running on schedule. All systems normal.'
                      : 'القطار يسير حسب الجدول. جميع الأنظمة طبيعية.'}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Notification Toggle */}
            <div className={cn(
              "flex items-center justify-between border-t border-primary/10 pt-3 mt-1",
              isRtl && "flex-row-reverse"
            )}>
              <span className="text-xs font-medium text-muted-foreground">
                {language === 'en' ? 'Notify me of delays' : 'إشعاري بالتأخيرات'}
              </span>
              <label className="relative flex h-6 w-11 cursor-pointer items-center rounded-full bg-muted p-0.5 transition-colors has-[:checked]:bg-primary">
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={(e) => setNotificationsEnabled(e.target.checked)}
                  className="invisible absolute"
                />
                <div className="h-5 w-5 rounded-full bg-white shadow-sm transition-transform translate-x-0 checked:translate-x-5" 
                  style={{ transform: notificationsEnabled ? 'translateX(20px)' : 'translateX(0)' }} 
                />
              </label>
            </div>
          </div>
        </div>
        
        {/* Journey Header */}
        <div className="px-4 py-2 flex items-center justify-between">
          <h4 className="text-muted-foreground text-xs font-bold uppercase tracking-wider">
            {language === 'en' ? 'Journey Timeline' : 'الجدول الزمني'}
          </h4>
          <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full font-medium">
            3h 45m {language === 'en' ? 'Total' : 'المجموع'}
          </span>
        </div>
        
        {/* Timeline */}
        <div className="flex-1 px-4 pb-4">
          <div className={cn(
            "relative grid gap-x-3",
            isRtl ? "grid-cols-[1fr_40px]" : "grid-cols-[40px_1fr]"
          )}>
            {trainStations.map((station, index) => (
              <React.Fragment key={station.id}>
                {/* Timeline Column */}
                <div className="flex flex-col items-center pt-2 relative">
                  {index > 0 && (
                    <div className={cn(
                      "absolute top-0 bottom-0 w-0.5",
                      station.status === 'completed' ? "bg-muted" : "bg-primary"
                    )}>
                      {station.status === 'current' && (
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-primary" />
                      )}
                    </div>
                  )}
                  
                  {/* Station Icon */}
                  {station.status === 'completed' ? (
                    <div className="z-10 flex h-6 w-6 items-center justify-center rounded-full bg-muted ring-4 ring-background">
                      <Icon name="train" size="sm" className="text-muted-foreground" />
                    </div>
                  ) : station.status === 'current' ? (
                    <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/30 ring-4 ring-background animate-pulse">
                      <Icon name="directions_railway" size="md" className="text-white" />
                    </div>
                  ) : (
                    <div className="z-10 h-3 w-3 rounded-full bg-background border-[3px] border-primary ring-4 ring-background" />
                  )}
                </div>
                
                {/* Content Column */}
                <div className={cn(
                  "flex flex-col py-2",
                  station.status === 'completed' && "opacity-60",
                  isRtl && "text-right"
                )}>
                  <div className={cn(
                    "flex justify-between items-start mb-1",
                    isRtl && "flex-row-reverse"
                  )}>
                    <p className={cn(
                      "text-base",
                      station.status === 'current' ? "text-lg font-bold" : "font-medium",
                      station.status === 'upcoming' && "text-foreground"
                    )}>
                      {station.name}
                    </p>
                    <div className={cn(
                      "flex flex-col items-end",
                      isRtl && "items-start"
                    )}>
                      <span className={cn(
                        "text-sm font-mono",
                        station.status === 'current' ? "text-primary font-bold" : "text-muted-foreground"
                      )}>
                        {station.arrivalTime}
                      </span>
                      {station.status === 'current' && (
                        <span className="text-green-600 dark:text-green-400 text-[10px] font-bold uppercase tracking-wide">
                          {language === 'en' ? 'Arriving' : 'يصل'}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className={cn(
                    "flex flex-wrap items-center gap-2 mt-1",
                    isRtl && "flex-row-reverse"
                  )}>
                    <span className={cn(
                      "inline-flex items-center rounded px-2.5 py-0.5 text-xs font-bold shadow-sm",
                      station.status === 'current' 
                        ? "bg-primary text-white" 
                        : "bg-muted text-muted-foreground"
                    )}>
                      {t('route.platform')} {station.platform}
                    </span>
                    
                    {/* Connection Pills */}
                    {station.connections?.map((conn, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-1 rounded-full border border-border bg-card pl-1 pr-2 py-0.5"
                      >
                        <span className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-full",
                          conn.color === 'orange' ? "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400" : "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                        )}>
                          <Icon name={conn.icon} size="sm" />
                        </span>
                        <span className="text-[10px] font-medium text-muted-foreground">{conn.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
          
          {/* Connections Section */}
          <div className="mt-6 pt-6 border-t border-border">
            <h4 className="text-muted-foreground text-xs font-bold uppercase tracking-wider mb-4">
              {language === 'en' ? 'Available Connections' : 'المواصلات المتاحة'}
            </h4>
            
            {connections.map((conn, idx) => (
              <div 
                key={idx}
                className={cn(
                  "flex items-center gap-4 bg-card rounded-xl p-3 border border-border shadow-sm mb-3 cursor-pointer hover:bg-muted/50 transition-colors",
                  isRtl && "flex-row-reverse"
                )}
              >
                <div className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                  conn.color === 'orange' ? "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400" : "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                )}>
                  <Icon name={conn.icon} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-foreground text-sm font-semibold truncate">{conn.name}</p>
                  <p className="text-muted-foreground text-xs truncate">{conn.details}</p>
                </div>
                <Icon name={isRtl ? 'chevron_left' : 'chevron_right'} size="sm" className="text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>
        
        {/* Buy Ticket Button */}
        <div className="px-4 pb-8">
          <div className={cn(
            "flex gap-3",
            isRtl && "flex-row-reverse"
          )}>
            <Button 
              fullWidth
              leftIcon={<Icon name="confirmation_number" size="sm" />}
            >
              {t('route.buyTicket')}
            </Button>
            <button 
              onClick={() => navigateTo('navigation')}
              className="flex items-center justify-center w-12 bg-muted text-muted-foreground rounded-xl hover:bg-muted/80 transition-colors"
            >
              <Icon name="map" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

// Language helper
const language = 'en';
