import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Icon } from '@/components/common/Icon';
import { cn } from '@/lib/utils';

export function Login() {
  const { navigateTo, t, dir, language, setLanguage, setUser } = useApp();
  const isRtl = dir === 'rtl';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUser({
      name: 'Ahmed Ali',
      email: email || 'ahmed@wasalni.app',
      rating: 4.9,
      co2Saved: 124,
      tripsCount: 152,
      memberSince: 'Jan 2023',
    });
    
    setIsLoading(false);
    navigateTo('home');
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Background Map Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between p-4">
        <button
          onClick={() => navigateTo('landing')}
          className={cn(
            "flex size-10 items-center justify-center rounded-full hover:bg-muted transition-colors",
            isRtl && "order-last"
          )}
        >
          <Icon name={isRtl ? 'arrow_forward' : 'arrow_back'} size="md" />
        </button>
        <h2 className="text-lg font-bold">{t('app.name')}</h2>
        <button
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          className="text-primary text-sm font-bold hover:underline"
        >
          {language === 'en' ? 'العربية' : 'English'}
        </button>
      </header>
      
      <main className="flex-1 flex flex-col px-6 py-8 relative z-10">
        <div className="max-w-md mx-auto w-full">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary mb-6 shadow-primary-glow">
              <Icon name="directions_car" size="xl" className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {t('auth.welcome')}
            </h1>
            <p className="text-muted-foreground">
              {t('auth.journeyStarts')}
            </p>
          </div>
          
          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label={t('auth.email')}
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Icon name="mail" size="sm" />}
            />
            
            <div>
              <div className="flex justify-between items-center mb-1.5 px-1">
                <label className="text-sm font-semibold text-foreground">
                  {t('auth.password')}
                </label>
                <button type="button" className="text-primary text-xs font-bold hover:underline">
                  {t('auth.forgotPassword')}
                </button>
              </div>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Icon name="lock" size="sm" />}
              />
            </div>
            
            <div className="pt-4">
              <Button
                type="submit"
                fullWidth
                loading={isLoading}
              >
                {t('auth.login')}
              </Button>
            </div>
          </form>
          
          {/* Divider */}
          <div className="relative py-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-4 text-muted-foreground text-sm font-medium">
                {t('auth.orContinueWith')}
              </span>
            </div>
          </div>
          
          {/* Social Login */}
          <div className={cn(
            "grid grid-cols-2 gap-4",
            isRtl && "flex-row-reverse"
          )}>
            <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border bg-card hover:bg-muted transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="font-semibold text-sm">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border bg-card hover:bg-muted transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05 1.78-3.19 1.76-1.14-.02-1.5-.72-2.82-.72-1.31 0-1.74.7-2.82.74-1.12.04-2.22-.84-3.21-1.79-2.02-1.94-3.56-5.48-1.5-9.04 1.02-1.77 2.84-2.89 4.54-2.89 1.28 0 2.49.88 3.28.88.78 0 2.27-.92 3.84-.76 1.63.16 2.87.75 3.53 1.72-2.92 1.76-2.45 5.6.43 6.74-.63 1.57-1.46 3.12-2.08 3.36zm-3.83-14.89c.7-1.01 1.16-2.41.92-3.82-1.19.05-2.64.8-3.5 1.8-.77.89-1.44 2.34-1.21 3.72 1.33.1 2.7-.68 3.79-1.7z"/>
              </svg>
              <span className="font-semibold text-sm">Apple</span>
            </button>
          </div>
          
          {/* Sign Up Link */}
          <div className="mt-auto pt-12 text-center">
            <p className="text-muted-foreground text-sm">
              {t('auth.noAccount')}{' '}
              <button
                onClick={() => navigateTo('signup')}
                className="text-primary font-bold hover:underline"
              >
                {t('auth.signUp')}
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
