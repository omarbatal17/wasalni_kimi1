import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/common/Icon';
import { Button } from '@/components/common/Button';
import { cn } from '@/lib/utils';

interface Station {
  id: string;
  name: string;
  time?: string;
  isStart?: boolean;
  isEnd?: boolean;
  isTransfer?: boolean;
  transferLine?: string;
  transferColor?: string;
  waitTime?: string;
}

const stations: Station[] = [
  { id: '1', name: 'Sadat Station', time: '10:00', isStart: true },
  { id: '2', name: 'Naguib', time: '', isStart: false },
  { id: '3', name: 'Attaba Station', time: '', isTransfer: true, transferLine: 'Green Line 3', transferColor: 'train', waitTime: '5m' },
  { id: '4', name: 'Bab El Shaaria', time: '', isStart: false },
  { id: '5', name: 'Adly Mansour', time: '10:45', isEnd: true },
];

export function MetroRoute() {
  const { navigateTo, t, dir } = useApp();
  const isRtl = dir === 'rtl';
  
  return (
    <div className="min-h-screen flex flex-col bg-background pb-24">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-50 glass border-b border-border px-4 py-3 flex items-center justify-between">
        <button 
          onClick={() => navigateTo('results')}
          className="flex size-10 items-center justify-center rounded-full hover:bg-muted transition-colors"
        >
          <Icon name={isRtl ? 'arrow_forward' : 'arrow_back'} />
        </button>
        <h1 className="text-lg font-bold text-foreground leading-tight tracking-tight">
          {language === 'en' ? 'Route Details' : 'تفاصيل المسار'}
        </h1>
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-muted transition-colors">
          <Icon name="share" />
        </button>
      </header>
      
      <main className="flex-1 flex flex-col gap-6">
        {/* Hero Card: Next Train Status */}
        <section className="px-4 pt-6">
          <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white shadow-xl">
            {/* Background Gradient */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-r from-metro/90 to-slate-900/90 z-10" />
              <div className="absolute inset-0 bg-gradient-to-br from-metro/30 to-transparent" />
            </div>
            
            <div className="relative z-20 p-5 flex flex-col gap-4">
              <div className={cn(
                "flex justify-between items-start",
                isRtl && "flex-row-reverse"
              )}>
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white border border-white/10 mb-2">
                    <span className="size-2 rounded-full bg-yellow-400 animate-pulse" />
                    {language === 'en' ? 'Arriving Now' : 'يصل الآن'}
                  </div>
                  <h2 className="text-2xl font-bold leading-tight">
                    {language === 'en' ? 'Direction Shobra' : 'اتجاه شبرا'}
                  </h2>
                  <p className="text-white/80 text-sm font-medium">
                    {language === 'en' ? 'Line 2 (Purple Line)' : 'الخط 2 (الخط البنفسجي)'}
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-2 backdrop-blur-sm border border-white/10">
                  <Icon name="train" size="lg" className="text-white" />
                </div>
              </div>
              
              <div className={cn(
                "flex items-end justify-between mt-2",
                isRtl && "flex-row-reverse"
              )}>
                <div className="flex flex-col">
                  <span className="text-xs text-white/70 uppercase font-medium tracking-wide">
                    {language === 'en' ? 'Next train in' : 'القطار القادم خلال'}
                  </span>
                  <div className={cn(
                    "flex items-baseline gap-1",
                    isRtl && "flex-row-reverse"
                  )}>
                    <span className="text-4xl font-bold tracking-tight">04:30</span>
                    <span className="text-sm font-medium text-white/80">min</span>
                  </div>
                </div>
                <button className="flex items-center gap-2 rounded-lg bg-white text-metro px-4 py-2 text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors">
                  <Icon name="notifications_active" size="sm" />
                  {t('route.setAlert')}
                </button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Timeline Section */}
        <section className="px-4">
          <div className={cn(
            "flex items-center justify-between mb-4 px-2",
            isRtl && "flex-row-reverse"
          )}>
            <h3 className="text-lg font-bold text-foreground">
              {language === 'en' ? 'Trip Timeline' : 'الجدول الزمني'}
            </h3>
            <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">
              {language === 'en' ? 'Today, 10:00 AM' : 'اليوم، 10:00 ص'}
            </span>
          </div>
          
          <div className="relative pl-2">
            {stations.map((station, index) => (
              <div 
                key={station.id} 
                className={cn(
                  "grid gap-x-4",
                  isRtl ? "grid-cols-[1fr_48px]" : "grid-cols-[48px_1fr]"
                )}
              >
                {/* Timeline Column */}
                <div className="flex flex-col items-center">
                  {index > 0 && (
                    <div className={cn(
                      "w-1 flex-1 rounded-full",
                      station.isTransfer ? "bg-metro/30" : "bg-metro"
                    )}>
                      {!station.isTransfer && <div className="w-full h-full bg-metro" />}
                    </div>
                  )}
                  
                  {/* Station Icon */}
                  {station.isStart ? (
                    <div className="relative z-10 flex size-6 items-center justify-center rounded-full bg-background border-[3px] border-metro shadow-sm">
                      <div className="size-2 rounded-full bg-metro" />
                    </div>
                  ) : station.isEnd ? (
                    <div className="relative z-10 flex size-8 items-center justify-center rounded-full bg-train text-white shadow-md">
                      <Icon name="flag" size="sm" />
                    </div>
                  ) : station.isTransfer ? (
                    <div className="relative z-10 flex size-9 items-center justify-center rounded-full bg-background border-2 border-border shadow-sm text-foreground">
                      <Icon name="swap_calls" size="md" />
                    </div>
                  ) : (
                    <div className="size-2 rounded-full bg-metro my-1" />
                  )}
                  
                  {index < stations.length - 1 && (
                    <div className={cn(
                      "w-1 flex-1 rounded-full",
                      station.isTransfer ? "bg-train" : "bg-metro/30"
                    )}>
                      {station.isTransfer && <div className="w-full h-full bg-train rounded-b-full" />}
                    </div>
                  )}
                </div>
                
                {/* Content Column */}
                <div className={cn(
                  "py-2",
                  station.isTransfer ? "pb-8 pt-1" : "pb-8",
                  isRtl && "text-right"
                )}>
                  {station.isTransfer ? (
                    <div className="rounded-lg border border-border bg-muted p-3">
                      <div className={cn(
                        "flex justify-between items-start mb-2",
                        isRtl && "flex-row-reverse"
                      )}>
                        <p className="text-base font-bold text-foreground">{station.name}</p>
                        <span className="text-xs font-medium text-muted-foreground">
                          {language === 'en' ? `Wait ${station.waitTime}` : `انتظار ${station.waitTime}`}
                        </span>
                      </div>
                      <div className={cn(
                        "flex items-center gap-2",
                        isRtl && "flex-row-reverse"
                      )}>
                        <Icon name="directions_subway" size="sm" className="text-train" />
                        <p className="text-sm text-muted-foreground">
                          {language === 'en' ? 'Switch to ' : 'التبديل إلى '}
                          <span className="font-bold text-train">{station.transferLine}</span>
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className={cn(
                      "flex justify-between items-start",
                      isRtl && "flex-row-reverse"
                    )}>
                      <div>
                        <p className="text-base font-bold text-foreground">{station.name}</p>
                        {station.isStart && (
                          <p className="text-xs font-medium text-primary mt-0.5">
                            {language === 'en' ? 'Start Point' : 'نقطة البداية'}
                          </p>
                        )}
                        {station.isEnd && (
                          <p className="text-xs font-medium text-muted-foreground mt-0.5">
                            {language === 'en' ? 'Destination' : 'الوجهة'}
                          </p>
                        )}
                      </div>
                      {station.time && (
                        <span className="text-sm font-semibold text-foreground bg-muted px-2 py-0.5 rounded">
                          {station.time}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Stats Grid */}
        <section className="px-4 mt-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1 rounded-xl bg-card p-4 border border-border shadow-sm text-center">
              <div className={cn(
                "flex items-center justify-center gap-2 text-muted-foreground mb-1",
                isRtl && "flex-row-reverse"
              )}>
                <Icon name="schedule" size="sm" />
                <span className="text-xs uppercase font-semibold tracking-wide">
                  {language === 'en' ? 'Duration' : 'المدة'}
                </span>
              </div>
              <p className="text-2xl font-bold text-foreground tracking-tight">45 min</p>
            </div>
            <div className="flex flex-col gap-1 rounded-xl bg-card p-4 border border-border shadow-sm text-center">
              <div className={cn(
                "flex items-center justify-center gap-2 text-muted-foreground mb-1",
                isRtl && "flex-row-reverse"
              )}>
                <Icon name="payments" size="sm" />
                <span className="text-xs uppercase font-semibold tracking-wide">
                  {language === 'en' ? 'Cost' : 'التكلفة'}
                </span>
              </div>
              <p className="text-2xl font-bold text-foreground tracking-tight">10 EGP</p>
            </div>
          </div>
        </section>
        
        {/* Buy Ticket Button */}
        <div className="px-4 pb-8">
          <Button 
            fullWidth
            leftIcon={<Icon name="confirmation_number" size="sm" />}
          >
            {t('route.buyTicket')} (10 EGP)
          </Button>
        </div>
      </main>
    </div>
  );
}

// Language helper
const language = 'en';
