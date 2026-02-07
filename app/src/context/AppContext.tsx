import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Language, Theme, Screen, User } from '@/types';

interface AppContextType {
  // Language
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: 'ltr' | 'rtl';
  t: (key: string) => string;
  
  // Theme
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
  
  // Navigation
  currentScreen: Screen;
  navigateTo: (screen: Screen) => void;
  navigationHistory: Screen[];
  goBack: () => void;
  
  // User
  user: User | null;
  setUser: (user: User | null) => void;
  isLoggedIn: boolean;
  
  // UI State
  showBottomNav: boolean;
  setShowBottomNav: (show: boolean) => void;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // App
    'app.name': 'Wasalni',
    'app.tagline': 'Your Smart Commute Companion',
    
    // Navigation
    'nav.home': 'Home',
    'nav.trips': 'Trips',
    'nav.saved': 'Saved',
    'nav.settings': 'Settings',
    'nav.profile': 'Profile',
    
    // Landing
    'landing.headline': 'Your City, Simplified',
    'landing.subheadline': 'Smart Savings • Fastest Routes',
    'landing.getStarted': 'Get Started',
    'landing.login': 'Login',
    'landing.feature1.title': 'Smart Savings',
    'landing.feature1.desc': 'Save up to 40% on your daily commute.',
    'landing.feature2.title': 'Fastest Routes',
    'landing.feature2.desc': 'AI-powered traffic bypassing for quicker arrivals.',
    'landing.feature3.title': 'Multi-modal',
    'landing.feature3.desc': 'Seamlessly switch between bus, metro, and train.',
    
    // Auth
    'auth.welcome': 'Welcome to Wasalni',
    'auth.journeyStarts': 'Your journey starts here',
    'auth.email': 'Email or Phone Number',
    'auth.password': 'Password',
    'auth.forgotPassword': 'Forgot Password?',
    'auth.login': 'Login',
    'auth.orContinueWith': 'Or continue with',
    'auth.noAccount': "Don't have an account?",
    'auth.signUp': 'Sign Up',
    'auth.hasAccount': 'Already have an account?',
    'auth.logIn': 'Log In',
    'auth.fullName': 'Full Name',
    'auth.phone': 'Phone Number',
    'auth.confirmPassword': 'Confirm Password',
    'auth.createAccount': 'Create Account',
    'auth.terms': 'I agree to the Terms of Service and Privacy Policy.',
    
    // Home
    'home.from': 'From',
    'home.to': 'To',
    'home.currentLocation': 'Current Location',
    'home.whereTo': 'Where to?',
    'home.all': 'All',
    'home.bus': 'Bus',
    'home.metro': 'Metro',
    'home.tram': 'Tram',
    'home.aiRoute': 'AI Route',
    'home.smartRoute': 'Smart Route',
    'home.goNow': 'Go now',
    'home.recent': 'Recent',
    'home.clear': 'Clear',
    
    // Results
    'results.aiPick': 'AI Pick',
    'results.fastest': 'Fastest',
    'results.cheapest': 'Cheapest',
    'results.viewDetails': 'View Details',
    'results.transfers': 'transfers',
    'results.co2Saved': 'CO2 Saved',
    
    // Route Details
    'route.to': 'To',
    'route.onTime': 'On Time',
    'route.delayed': 'Delayed',
    'route.arrival': 'Arrival',
    'route.live': 'Live',
    'route.walkTo': 'Walk to',
    'route.board': 'Board',
    'route.getOff': 'Get off at',
    'route.walkToDest': 'Walk to Destination',
    'route.stops': 'stops',
    'route.platform': 'Platform',
    'route.setAlert': 'Set Alert',
    'route.buyTicket': 'Buy Ticket',
    
    // Navigation
    'nav.turnRight': 'Turn Right',
    'nav.turnLeft': 'Turn Left',
    'nav.straight': 'Continue Straight',
    'nav.arrival': 'Arrival',
    'nav.shareETA': 'Share ETA',
    'nav.endNavigation': 'End',
    
    // Trips
    'trips.upcoming': 'Upcoming',
    'trips.past': 'Past',
    'trips.repeat': 'Repeat Trip',
    'trips.noTrips': 'No trips yet',
    'trips.startExploring': 'Start exploring your city!',
    
    // Saved
    'saved.locations': 'Locations',
    'saved.routes': 'Routes',
    'saved.addNew': 'Add New',
    'saved.noSaved': 'No saved places',
    'saved.addFavorites': 'Add your favorite locations',
    
    // Profile
    'profile.memberSince': 'Member since',
    'profile.rating': 'Rating',
    'profile.co2Saved': 'CO2 Saved',
    'profile.trips': 'Trips',
    'profile.myTrips': 'My Trips',
    'profile.savedPlaces': 'Saved Places',
    'profile.paymentMethods': 'Payment Methods',
    'profile.carbonStats': 'Carbon Footprint Stats',
    'profile.pro': 'PRO',
    'profile.help': 'Help & Support',
    'profile.signOut': 'Sign Out',
    
    // Settings
    'settings.title': 'Settings',
    'settings.account': 'Account Settings',
    'settings.updateEmail': 'Update Email',
    'settings.changePassword': 'Change Password',
    'settings.preferences': 'Preferences',
    'settings.language': 'App Language',
    'settings.darkMode': 'Dark Mode',
    'settings.notifications': 'Push Notifications',
    'settings.support': 'Support',
    'settings.helpCenter': 'Help Center',
    'settings.about': 'About Us',
    'settings.logOut': 'Log Out',
    'settings.version': 'Version',
  },
  ar: {
    // App
    'app.name': 'وصلني',
    'app.tagline': 'رفيقك الذكي في كل مشوار',
    
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.trips': 'رحلاتي',
    'nav.saved': 'المحفوظات',
    'nav.settings': 'الإعدادات',
    'nav.profile': 'الملف الشخصي',
    
    // Landing
    'landing.headline': 'مدينتك، بشكل أبسط',
    'landing.subheadline': 'توفير ذكي • أسرع الطرق',
    'landing.getStarted': 'ابدأ الآن',
    'landing.login': 'تسجيل الدخول',
    'landing.feature1.title': 'توفير ذكي',
    'landing.feature1.desc': 'وفر حتى 40% على رحلاتك اليومية.',
    'landing.feature2.title': 'أسرع الطرق',
    'landing.feature2.desc': 'تجاوز ذكي للازدحام لوصول أسرع.',
    'landing.feature3.title': 'مواصلات متكاملة',
    'landing.feature3.desc': 'تنقل بسلاسة بين الحافلة والمترو والقطار.',
    
    // Auth
    'auth.welcome': 'مرحباً بك في وصلني',
    'auth.journeyStarts': 'رحلتك تبدأ من هنا',
    'auth.email': 'البريد أو رقم الهاتف',
    'auth.password': 'كلمة المرور',
    'auth.forgotPassword': 'نسيت كلمة المرور؟',
    'auth.login': 'تسجيل الدخول',
    'auth.orContinueWith': 'أو تابع باستخدام',
    'auth.noAccount': 'ليس لديك حساب؟',
    'auth.signUp': 'إنشاء حساب',
    'auth.hasAccount': 'لديك حساب بالفعل؟',
    'auth.logIn': 'تسجيل الدخول',
    'auth.fullName': 'الاسم الكامل',
    'auth.phone': 'رقم الهاتف',
    'auth.confirmPassword': 'تأكيد كلمة المرور',
    'auth.createAccount': 'إنشاء حساب',
    'auth.terms': 'أوافق على شروط الخدمة وسياسة الخصوصية.',
    
    // Home
    'home.from': 'من',
    'home.to': 'إلى',
    'home.currentLocation': 'الموقع الحالي',
    'home.whereTo': 'إلى أين؟',
    'home.all': 'الكل',
    'home.bus': 'حافلة',
    'home.metro': 'مترو',
    'home.tram': 'ترام',
    'home.aiRoute': 'مسار ذكي',
    'home.smartRoute': 'مسار ذكي',
    'home.goNow': 'انطلق الآن',
    'home.recent': 'الأخيرة',
    'home.clear': 'مسح',
    
    // Results
    'results.aiPick': 'الذكي',
    'results.fastest': 'الأسرع',
    'results.cheapest': 'الأرخص',
    'results.viewDetails': 'عرض التفاصيل',
    'results.transfers': 'تحويلات',
    'results.co2Saved': 'CO2 موفر',
    
    // Route Details
    'route.to': 'إلى',
    'route.onTime': 'في الموعد',
    'route.delayed': 'متأخر',
    'route.arrival': 'الوصول',
    'route.live': 'مباشر',
    'route.walkTo': 'اسلك إلى',
    'route.board': 'اركب',
    'route.getOff': 'انزل في',
    'route.walkToDest': 'اسلك إلى الوجهة',
    'route.stops': 'محطات',
    'route.platform': 'رصيف',
    'route.setAlert': 'تعيين تنبيه',
    'route.buyTicket': 'شراء تذكرة',
    
    // Navigation
    'nav.turnRight': 'انعطف يميناً',
    'nav.turnLeft': 'انعطف يساراً',
    'nav.straight': 'استمر للأمام',
    'nav.arrival': 'الوصول',
    'nav.shareETA': 'مشاركة وقت الوصول',
    'nav.endNavigation': 'إنهاء',
    
    // Trips
    'trips.upcoming': 'القادمة',
    'trips.past': 'السابقة',
    'trips.repeat': 'تكرار الرحلة',
    'trips.noTrips': 'لا توجد رحلات',
    'trips.startExploring': 'ابدأ استكشاف مدينتك!',
    
    // Saved
    'saved.locations': 'المواقع',
    'saved.routes': 'المسارات',
    'saved.addNew': 'إضافة جديد',
    'saved.noSaved': 'لا توجد أماكن محفوظة',
    'saved.addFavorites': 'أضف أماكنك المفضلة',
    
    // Profile
    'profile.memberSince': 'عضو منذ',
    'profile.rating': 'التقييم',
    'profile.co2Saved': 'CO2 موفر',
    'profile.trips': 'الرحلات',
    'profile.myTrips': 'رحلاتي',
    'profile.savedPlaces': 'الأماكن المحفوظة',
    'profile.paymentMethods': 'طرق الدفع',
    'profile.carbonStats': 'إحصائيات البصمة الكربونية',
    'profile.pro': 'PRO',
    'profile.help': 'المساعدة والدعم',
    'profile.signOut': 'تسجيل الخروج',
    
    // Settings
    'settings.title': 'الإعدادات',
    'settings.account': 'إعدادات الحساب',
    'settings.updateEmail': 'تحديث البريد',
    'settings.changePassword': 'تغيير كلمة المرور',
    'settings.preferences': 'التفضيلات',
    'settings.language': 'لغة التطبيق',
    'settings.darkMode': 'الوضع الداكن',
    'settings.notifications': 'الإشعارات',
    'settings.support': 'الدعم',
    'settings.helpCenter': 'مركز المساعدة',
    'settings.about': 'من نحن',
    'settings.logOut': 'تسجيل الخروج',
    'settings.version': 'الإصدار',
  },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Language state
  const [language, setLanguageState] = useState<Language>('en');
  const dir = language === 'ar' ? 'rtl' : 'ltr';
  
  // Theme state
  const [theme, setThemeState] = useState<Theme>('light');
  const isDark = theme === 'dark';
  
  // Navigation state
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [navigationHistory, setNavigationHistory] = useState<Screen[]>(['landing']);
  
  // User state
  const [user, setUser] = useState<User | null>(null);
  const isLoggedIn = !!user;
  
  // UI state
  const [showBottomNav, setShowBottomNav] = useState(true);
  
  // Load saved preferences
  useEffect(() => {
    const savedLang = localStorage.getItem('wasalni-language') as Language;
    const savedTheme = localStorage.getItem('wasalni-theme') as Theme;
    
    if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
      setLanguageState(savedLang);
    }
    
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      setThemeState(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setThemeState('dark');
    }
  }, []);
  
  // Apply theme to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('wasalni-theme', theme);
  }, [theme, isDark]);
  
  // Apply language to document
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
    localStorage.setItem('wasalni-language', language);
  }, [language, dir]);
  
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };
  
  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };
  
  const t = (key: string): string => {
    return translations[language][key] || key;
  };
  
  const navigateTo = (screen: Screen) => {
    setNavigationHistory(prev => [...prev, screen]);
    setCurrentScreen(screen);
    
    // Hide bottom nav during navigation
    if (screen === 'navigation') {
      setShowBottomNav(false);
    } else {
      setShowBottomNav(true);
    }
  };
  
  const goBack = () => {
    setNavigationHistory(prev => {
      if (prev.length <= 1) return prev;
      const newHistory = prev.slice(0, -1);
      setCurrentScreen(newHistory[newHistory.length - 1]);
      return newHistory;
    });
  };
  
  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      dir,
      t,
      theme,
      setTheme,
      isDark,
      currentScreen,
      navigateTo,
      navigationHistory,
      goBack,
      user,
      setUser,
      isLoggedIn,
      showBottomNav,
      setShowBottomNav,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
