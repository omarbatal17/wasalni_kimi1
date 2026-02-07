import { useApp } from '@/context/AppContext';
import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';
import { cn } from '@/lib/utils';

export function Landing() {
  const { navigateTo, t, dir, language, setLanguage } = useApp();
  const isRtl = dir === 'rtl';
  
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md px-4 py-3 border-b border-border">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Icon name="directions_bus" size="sm" className="text-white" />
            </div>
            <h2 className="text-lg font-black text-foreground">{t('app.name')}</h2>
          </div>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card hover:bg-muted transition-colors"
          >
            <Icon name="language" size="sm" className="text-primary" />
            <span className="text-primary text-sm font-bold">
              {language === 'en' ? 'العربية' : 'English'}
            </span>
          </button>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative px-4 py-8">
          <div className="max-w-md mx-auto">
            {/* Hero Illustration */}
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/10 mb-8">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="flex justify-center gap-4 mb-6">
                    <div className="w-20 h-20 bg-bus/20 rounded-2xl flex items-center justify-center">
                      <Icon name="directions_bus" size="xl" className="text-bus" />
                    </div>
                    <div className="w-20 h-20 bg-metro/20 rounded-2xl flex items-center justify-center">
                      <Icon name="train" size="xl" className="text-metro" />
                    </div>
                    <div className="w-20 h-20 bg-train/20 rounded-2xl flex items-center justify-center">
                      <Icon name="directions_railway" size="xl" className="text-train" />
                    </div>
                  </div>
                  <div className="flex justify-center gap-2">
                    <span className="material-symbols-outlined text-primary text-4xl">location_on</span>
                    <span className="material-symbols-outlined text-metro text-4xl">swap_calls</span>
                    <span className="material-symbols-outlined text-train text-4xl">flag</span>
                  </div>
                </div>
              </div>
              {/* Decorative circles */}
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
              <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-metro/10 blur-2xl" />
            </div>
            
            {/* Headlines */}
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl font-black text-foreground mb-2 tracking-tight">
                {t('landing.headline')}
              </h1>
              <p className="text-primary text-xl sm:text-2xl font-bold mb-4">
                {language === 'ar' ? 'وصلني' : 'Wasalni'}
              </p>
              <p className="text-muted-foreground text-lg font-medium">
                {t('landing.subheadline')}
              </p>
            </div>
            
            {/* CTAs */}
            <div className={cn(
              "flex flex-col sm:flex-row gap-4",
              isRtl && "sm:flex-row-reverse"
            )}>
              <Button
                fullWidth
                onClick={() => navigateTo('signup')}
                className="min-w-[200px]"
              >
                {t('landing.getStarted')}
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => navigateTo('login')}
                className="min-w-[200px]"
              >
                {t('landing.login')}
              </Button>
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section className="bg-card py-12 px-4">
          <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-foreground text-center mb-8">
              {language === 'en' ? 'Why Choose Wasalni?' : 'لماذا تختار وصلني؟'}
            </h2>
            
            <div className="space-y-4">
              {/* Feature 1 */}
              <div className="bg-background rounded-2xl border border-border p-5 hover:shadow-card-hover hover:-translate-y-0.5 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon name="savings" size="md" className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{t('landing.feature1.title')}</h3>
                    <p className="text-sm text-muted-foreground">{t('landing.feature1.desc')}</p>
                  </div>
                </div>
              </div>
              
              {/* Feature 2 */}
              <div className="bg-background rounded-2xl border border-border p-5 hover:shadow-card-hover hover:-translate-y-0.5 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon name="bolt" size="md" className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{t('landing.feature2.title')}</h3>
                    <p className="text-sm text-muted-foreground">{t('landing.feature2.desc')}</p>
                  </div>
                </div>
              </div>
              
              {/* Feature 3 */}
              <div className="bg-background rounded-2xl border border-border p-5 hover:shadow-card-hover hover:-translate-y-0.5 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon name="swap_calls" size="md" className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{t('landing.feature3.title')}</h3>
                    <p className="text-sm text-muted-foreground">{t('landing.feature3.desc')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="px-4 py-12">
          <div className="max-w-md mx-auto">
            <div className="bg-primary rounded-3xl px-8 py-10 text-center text-white relative overflow-hidden shadow-2xl">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '24px 24px'
              }} />
              
              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl font-black mb-4">
                  {language === 'en' ? 'Ready to start your journey?' : 'مستعد لبدء رحلتك؟'}
                </h2>
                <p className="text-white/80 mb-6">
                  {language === 'en' 
                    ? 'Join over 500,000 commuters who trust Wasalni for their daily travel.'
                    : 'انضم إلى أكثر من 500,000 راكب يثقون بوصلني في تنقلاتهم اليومية.'}
                </p>
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => navigateTo('signup')}
                  className="bg-white text-primary border-none hover:bg-slate-50"
                >
                  {language === 'en' ? 'Download the App' : 'حمّل التطبيق'}
                </Button>
                
                <div className="flex justify-center gap-6 mt-6">
                  <div className="flex items-center gap-2">
                    <Icon name="stars" size="sm" />
                    <span className="font-bold text-sm">4.9/5</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="verified_user" size="sm" />
                    <span className="font-bold text-sm">
                      {language === 'en' ? 'Secure' : 'آمن'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-card border-t border-border px-6 py-8">
        <div className="max-w-md mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-primary p-1 rounded-lg">
              <Icon name="directions_bus" size="sm" className="text-white" />
            </div>
            <span className="text-xl font-black">Wasalni</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Wasalni Transportation Technologies
          </p>
        </div>
      </footer>
    </div>
  );
}
