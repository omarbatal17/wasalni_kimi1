import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/common/Icon';
import { cn } from '@/lib/utils';

const menuItems = [
  { id: 'trips', icon: 'commute', labelKey: 'profile.myTrips', description: 'Past and scheduled rides' },
  { id: 'saved', icon: 'location_on', labelKey: 'profile.savedPlaces', description: 'Home, Work & Favorites' },
  { id: 'payment', icon: 'payments', labelKey: 'profile.paymentMethods', description: 'Cards, Apple Pay, Wallet' },
];

export function Profile() {
  const { navigateTo, t, dir, user, setUser } = useApp();
  const isRtl = dir === 'rtl';
  
  const handleSignOut = () => {
    setUser(null);
    navigateTo('landing');
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-background pb-24">
      {/* Top App Bar */}
      <header className="flex items-center bg-card p-4 sticky top-0 z-10 border-b border-border">
        <button 
          onClick={() => navigateTo('home')}
          className={cn(
            "text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-muted transition-colors",
            isRtl && "order-last"
          )}
        >
          <Icon name={isRtl ? 'arrow_forward' : 'arrow_back_ios_new'} />
        </button>
        <h2 className="text-foreground text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">
          {t('nav.profile')}
        </h2>
      </header>
      
      <main className="flex-1 flex flex-col">
        {/* Profile Header */}
        <section className="flex p-6 flex-col items-center bg-card border-b border-border">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-metro/20 border-4 border-background shadow-lg flex items-center justify-center overflow-hidden">
              {user ? (
                <div className="w-full h-full bg-primary/20 flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary">
                    {user.name.charAt(0)}
                  </span>
                </div>
              ) : (
                <Icon name="person" size="xl" className="text-primary" />
              )}
            </div>
            <button className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full shadow-md hover:bg-primary-dark transition-colors">
              <Icon name="edit" size="sm" />
            </button>
          </div>
          
          <div className="mt-4 flex flex-col items-center justify-center text-center">
            <p className="text-foreground text-2xl font-bold leading-tight tracking-tight">
              {user?.name || 'Guest User'}
            </p>
            <p className="text-muted-foreground text-sm font-normal mt-1 flex items-center gap-1">
              <Icon name="verified" size="sm" />
              {t('profile.memberSince')} {user?.memberSince || '2024'}
            </p>
          </div>
        </section>
        
        {/* Stats Quick View */}
        <div className={cn(
          "grid grid-cols-3 gap-4 px-4 py-6",
          isRtl && "flex-row-reverse"
        )}>
          <div className="bg-card p-4 rounded-xl shadow-sm border border-border text-center">
            <p className="text-primary font-bold text-xl">{user?.rating || '5.0'}</p>
            <p className="text-[10px] text-muted-foreground uppercase font-semibold mt-1">
              {t('profile.rating')}
            </p>
          </div>
          <div className="bg-card p-4 rounded-xl shadow-sm border border-border text-center border-b-2 border-b-green-500">
            <p className="text-green-500 font-bold text-xl">{user?.co2Saved || 0}kg</p>
            <p className="text-[10px] text-muted-foreground uppercase font-semibold mt-1">
              {t('profile.co2Saved')}
            </p>
          </div>
          <div className="bg-card p-4 rounded-xl shadow-sm border border-border text-center">
            <p className="text-primary font-bold text-xl">{user?.tripsCount || 0}</p>
            <p className="text-[10px] text-muted-foreground uppercase font-semibold mt-1">
              {t('profile.trips')}
            </p>
          </div>
        </div>
        
        {/* Menu Section: Account */}
        <div className="px-4">
          <h3 className="text-muted-foreground text-sm font-bold uppercase tracking-wider px-2 pb-2 pt-4">
            {t('settings.account')}
          </h3>
          <div className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => item.id === 'trips' ? navigateTo('trips') : item.id === 'saved' ? navigateTo('saved') : null}
                className={cn(
                  "flex items-center gap-4 bg-card px-4 py-3 rounded-xl shadow-sm border border-border hover:bg-muted/50 transition-colors group",
                  isRtl && "flex-row-reverse"
                )}
              >
                <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                  <Icon name={item.icon} />
                </div>
                <div className="flex-1 text-left">
                  <p className={cn(
                    "text-foreground text-base font-semibold leading-normal truncate",
                    isRtl && "text-right"
                  )}>
                    {t(item.labelKey)}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
                <div className="shrink-0 text-muted-foreground group-hover:translate-x-1 transition-transform">
                  <Icon name={isRtl ? 'chevron_left' : 'chevron_right'} size="sm" />
                </div>
              </button>
            ))}
          </div>
        </div>
        
        {/* Sustainability Section */}
        <div className="px-4 mt-4">
          <h3 className="text-muted-foreground text-sm font-bold uppercase tracking-wider px-2 pb-2 pt-4">
            {language === 'en' ? 'Impact' : 'التأثير'}
          </h3>
          <button
            className={cn(
              "flex items-center gap-4 bg-card px-4 py-3 rounded-xl shadow-sm border border-green-100 dark:border-green-900/30 hover:bg-muted/50 transition-colors group",
              isRtl && "flex-row-reverse"
            )}
          >
            <div className="text-green-600 flex items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/40 shrink-0 size-10">
              <Icon name="eco" />
            </div>
            <div className="flex-1 text-left">
              <div className={cn(
                "flex items-center gap-2",
                isRtl && "flex-row-reverse justify-end"
              )}>
                <p className={cn(
                  "text-foreground text-base font-semibold leading-normal truncate",
                  isRtl && "text-right"
                )}>
                  {t('profile.carbonStats')}
                </p>
                <span className="bg-green-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                  {t('profile.pro')}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {language === 'en' ? 'You saved 4 trees this month' : 'لقد أنقذت 4 أشجار هذا الشهر'}
              </p>
            </div>
            <div className="shrink-0 text-muted-foreground group-hover:translate-x-1 transition-transform">
              <Icon name={isRtl ? 'chevron_left' : 'chevron_right'} size="sm" />
            </div>
          </button>
        </div>
        
        {/* More Section */}
        <div className="px-4 mt-8 space-y-3">
          <button className={cn(
            "w-full bg-muted text-muted-foreground py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-muted/80 transition-colors",
            isRtl && "flex-row-reverse"
          )}>
            <Icon name="support_agent" size="sm" />
            {t('profile.help')}
          </button>
          <button 
            onClick={handleSignOut}
            className={cn(
              "w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors",
              isRtl && "flex-row-reverse"
            )}
          >
            <Icon name="logout" size="sm" />
            {t('profile.signOut')}
          </button>
        </div>
      </main>
    </div>
  );
}

// Language helper
const language = 'en';
