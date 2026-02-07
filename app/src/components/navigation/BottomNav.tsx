import { cn } from '@/lib/utils';
import { useApp } from '@/context/AppContext';
import type { Screen } from '@/types';

interface NavItem {
  screen: Screen;
  icon: string;
  activeIcon: string;
  labelKey: string;
}

const navItems: NavItem[] = [
  { screen: 'home', icon: 'home', activeIcon: 'home', labelKey: 'nav.home' },
  { screen: 'trips', icon: 'route', activeIcon: 'route', labelKey: 'nav.trips' },
  { screen: 'saved', icon: 'bookmark', activeIcon: 'bookmark', labelKey: 'nav.saved' },
  { screen: 'settings', icon: 'settings', activeIcon: 'settings', labelKey: 'nav.settings' },
];

export function BottomNav() {
  const { currentScreen, navigateTo, t, dir } = useApp();
  
  // Don't show bottom nav on certain screens
  if (['landing', 'login', 'signup', 'navigation', 'bus-route', 'metro-route', 'train-route'].includes(currentScreen)) {
    return null;
  }
  
  return (
    <nav className={cn(
      "bottom-nav pb-safe",
      dir === 'rtl' && 'flex-row-reverse'
    )}>
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = currentScreen === item.screen;
          return (
            <button
              key={item.screen}
              onClick={() => navigateTo(item.screen)}
              className={cn(
                "bottom-nav-item flex-1",
                isActive && "bottom-nav-item-active"
              )}
            >
              <span className={cn(
                "material-symbols-outlined text-[24px] transition-all duration-200",
                isActive && "material-symbols-filled"
              )}>
                {isActive ? item.activeIcon : item.icon}
              </span>
              <span className={cn(
                "text-[10px] font-medium transition-all duration-200",
                isActive && "font-bold"
              )}>
                {t(item.labelKey)}
              </span>
            </button>
          );
        })}
      </div>
      {/* iOS Home Indicator */}
      <div className="h-1 w-32 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-2" />
    </nav>
  );
}
