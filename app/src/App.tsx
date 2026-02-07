import { AppProvider, useApp } from '@/context/AppContext';
import { BottomNav } from '@/components/navigation/BottomNav';
import { Landing } from '@/screens/Landing';
import { Login } from '@/screens/Login';
import { SignUp } from '@/screens/SignUp';
import { Home } from '@/screens/Home';
import { Results } from '@/screens/Results';
import { BusRoute } from '@/screens/BusRoute';
import { MetroRoute } from '@/screens/MetroRoute';
import { TrainRoute } from '@/screens/TrainRoute';
import { Navigation } from '@/screens/Navigation';
import { Trips } from '@/screens/Trips';
import { Saved } from '@/screens/Saved';
import { Profile } from '@/screens/Profile';
import { Settings } from '@/screens/Settings';
import { cn } from '@/lib/utils';

function AppContent() {
  const { currentScreen, dir } = useApp();
  
  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <Landing />;
      case 'login':
        return <Login />;
      case 'signup':
        return <SignUp />;
      case 'home':
        return <Home />;
      case 'results':
        return <Results />;
      case 'bus-route':
        return <BusRoute />;
      case 'metro-route':
        return <MetroRoute />;
      case 'train-route':
        return <TrainRoute />;
      case 'navigation':
        return <Navigation />;
      case 'trips':
        return <Trips />;
      case 'saved':
        return <Saved />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      default:
        return <Landing />;
    }
  };
  
  return (
    <div 
      className={cn(
        "min-h-screen bg-background",
        dir === 'rtl' && "rtl"
      )}
      dir={dir}
    >
      {/* Mobile Container - centers content on larger screens */}
      <div className="max-w-md mx-auto min-h-screen relative bg-background shadow-2xl">
        {renderScreen()}
        <BottomNav />
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
