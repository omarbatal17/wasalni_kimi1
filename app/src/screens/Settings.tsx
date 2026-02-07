import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/common/Icon';
import { cn } from '@/lib/utils';

export function Settings() {
  const { navigateTo, t, dir, language, setLanguage, theme, setTheme, setUser } = useApp();
  const isRtl = dir === 'rtl';
  const isDark = theme === 'dark';
  const [notifications, setNotifications] = useState(true);
  
  const handleLogout = () => {
    setUser(null);
    navigateTo('landing');
  };
  
  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };
  
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-background pb-24">
      {/* Top App Bar */}
      <header className="flex items-center bg-card px-4 py-3 border-b border-border sticky top-0 z-10">
        <div className="flex-1">
          <button 
            onClick={() => navigateTo('home')}
            className="text-foreground flex items-center justify-center p-1 rounded-full hover:bg-muted transition-colors"
          >
            <Icon name={isRtl ? 'arrow_forward' : 'arrow_back'} />
          </button>
        </div>
        <h2 className="text-lg font-bold leading-tight flex-1 text-center">{t('settings.title')}</h2>
        <div className="flex-1" />
      </header>
      
      <main className="flex-1 overflow-y-auto">
        {/* Profile Section */}
        <div className="px-4 py-6 flex items-center gap-4 bg-card border-b border-border">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20 bg-primary/10 flex items-center justify-center">
            <Icon name="person" size="lg" className="text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-xl">Ahmed Hassan</h3>
            <p className="text-sm text-muted-foreground">ahmed.h@wasalni.app</p>
          </div>
        </div>
        
        {/* Account Settings Section */}
        <section className="mt-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground px-4 pb-2 pt-4">
            {t('settings.account')}
          </h3>
          <div className="bg-card border-y border-border">
            <button className={cn(
              "flex items-center gap-4 px-4 py-4 w-full hover:bg-muted/50 transition-colors",
              isRtl && "flex-row-reverse"
            )}>
              <div className="text-primary bg-primary/10 flex items-center justify-center rounded-lg shrink-0 size-10">
                <Icon name="mail" />
              </div>
              <p className="text-base font-medium flex-1 text-left">{t('settings.updateEmail')}</p>
              <Icon name={isRtl ? 'chevron_left' : 'chevron_right'} size="sm" className="text-muted-foreground" />
            </button>
            
            <button className={cn(
              "flex items-center gap-4 px-4 py-4 w-full border-t border-border hover:bg-muted/50 transition-colors",
              isRtl && "flex-row-reverse"
            )}>
              <div className="text-primary bg-primary/10 flex items-center justify-center rounded-lg shrink-0 size-10">
                <Icon name="lock" />
              </div>
              <p className="text-base font-medium flex-1 text-left">{t('settings.changePassword')}</p>
              <Icon name={isRtl ? 'chevron_left' : 'chevron_right'} size="sm" className="text-muted-foreground" />
            </button>
          </div>
        </section>
        
        {/* Preferences Section */}
        <section className="mt-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground px-4 pb-2 pt-4">
            {t('settings.preferences')}
          </h3>
          <div className="bg-card border-y border-border">
            {/* Language Selection */}
            <button 
              onClick={toggleLanguage}
              className={cn(
                "flex items-center gap-4 px-4 py-4 w-full hover:bg-muted/50 transition-colors",
                isRtl && "flex-row-reverse"
              )}
            >
              <div className="text-primary bg-primary/10 flex items-center justify-center rounded-lg shrink-0 size-10">
                <Icon name="language" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-base font-medium">{t('settings.language')}</p>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground text-sm">{language === 'en' ? 'English' : 'العربية'}</span>
                <Icon name="unfold_more" size="sm" className="text-muted-foreground" />
              </div>
            </button>
            
            {/* Dark Mode Toggle */}
            <div className={cn(
              "flex items-center gap-4 px-4 py-4 border-t border-border",
              isRtl && "flex-row-reverse"
            )}>
              <div className="text-primary bg-primary/10 flex items-center justify-center rounded-lg shrink-0 size-10">
                <Icon name="dark_mode" />
              </div>
              <p className="text-base font-medium flex-1">{t('settings.darkMode')}</p>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDark}
                  onChange={toggleTheme}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
              </label>
            </div>
            
            {/* Notifications Toggle */}
            <div className={cn(
              "flex items-center gap-4 px-4 py-4 border-t border-border",
              isRtl && "flex-row-reverse"
            )}>
              <div className="text-primary bg-primary/10 flex items-center justify-center rounded-lg shrink-0 size-10">
                <Icon name="notifications" />
              </div>
              <p className="text-base font-medium flex-1">{t('settings.notifications')}</p>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
              </label>
            </div>
          </div>
        </section>
        
        {/* Support Section */}
        <section className="mt-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground px-4 pb-2 pt-4">
            {t('settings.support')}
          </h3>
          <div className="bg-card border-y border-border">
            <button className={cn(
              "flex items-center gap-4 px-4 py-4 w-full hover:bg-muted/50 transition-colors",
              isRtl && "flex-row-reverse"
            )}>
              <div className="text-primary bg-primary/10 flex items-center justify-center rounded-lg shrink-0 size-10">
                <Icon name="help" />
              </div>
              <p className="text-base font-medium flex-1 text-left">{t('settings.helpCenter')}</p>
              <Icon name="open_in_new" size="sm" className="text-muted-foreground" />
            </button>
            
            <button className={cn(
              "flex items-center gap-4 px-4 py-4 w-full border-t border-border hover:bg-muted/50 transition-colors",
              isRtl && "flex-row-reverse"
            )}>
              <div className="text-primary bg-primary/10 flex items-center justify-center rounded-lg shrink-0 size-10">
                <Icon name="info" />
              </div>
              <p className="text-base font-medium flex-1 text-left">{t('settings.about')}</p>
              <Icon name={isRtl ? 'chevron_left' : 'chevron_right'} size="sm" className="text-muted-foreground" />
            </button>
          </div>
        </section>
        
        {/* Action Buttons */}
        <div className="mt-8 px-4 pb-8">
          <button 
            onClick={handleLogout}
            className={cn(
              "w-full flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-border text-red-500 font-bold hover:bg-red-50 dark:hover:bg-red-900/10 active:scale-[0.98] transition-transform",
              isRtl && "flex-row-reverse"
            )}
          >
            <Icon name="logout" />
            {t('settings.logOut')}
          </button>
          <p className="mt-6 text-center text-xs text-muted-foreground font-medium tracking-tight">
            WASALNI APP v2.4.12<br />
            © 2024 Wasalni Transport Technologies
          </p>
        </div>
      </main>
    </div>
  );
}
