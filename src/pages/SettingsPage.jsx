import { useState } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { LogOut, Loader2, User, Users, Factory, Home } from 'lucide-react';
import paramSdk from '@/sdk/sdk';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

function SettingsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Determine active tab from current route
  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes('/users')) return 'users';
    if (path.includes('/plants')) return 'plants';
    return 'profile';
  };

  const activeTab = getActiveTab();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await paramSdk.logout();
      navigate('/login');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50/20 to-blue-100/20">
      {/* Top Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-slate-200/50 flex-shrink-0 sticky top-0 z-10">
        <div className="w-full h-16 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <img src="/src/components/svgIcons/param_icon.svg" alt="Param" className="w-8 h-8" />
            <h1 className="text-base font-semibold text-slate-900">ParamNetwork</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/dashboard')}
              className="gap-2"
            >
              <Home className="h-4 w-4" />
              Dashboard
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              {isLoggingOut ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
              <span>{isLoggingOut ? 'Logging out...' : 'Logout'}</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {/* Settings Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Settings</h2>
            <p className="text-sm text-slate-500">Manage your account preferences and configurations</p>
          </div>

          {/* Tabs */}
          <div className="bg-white/80 backdrop-blur-lg rounded-xl border border-slate-200/50 shadow-sm overflow-hidden">
            <Tabs defaultValue={activeTab} className="w-full">
              <div className="border-b border-slate-200/50 px-6 pt-4">
                <TabsList className="bg-slate-100/50 border-0 p-1 gap-1">
                  <TabsTrigger
                    value="profile"
                    onClick={() => navigate('/settings')}
                    className="data-[state=active]:bg-white data-[state=active]:text-blue-700 data-[state=active]:shadow-sm data-[state=active]:font-semibold text-slate-600 hover:text-slate-900"
                  >
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </TabsTrigger>
                  <TabsTrigger
                    value="users"
                    onClick={() => navigate('/settings/users')}
                    className="data-[state=active]:bg-white data-[state=active]:text-blue-700 data-[state=active]:shadow-sm data-[state=active]:font-semibold text-slate-600 hover:text-slate-900"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Users
                  </TabsTrigger>
                  <TabsTrigger
                    value="plants"
                    onClick={() => navigate('/settings/plants')}
                    className="data-[state=active]:bg-white data-[state=active]:text-blue-700 data-[state=active]:shadow-sm data-[state=active]:font-semibold text-slate-600 hover:text-slate-900"
                  >
                    <Factory className="h-4 w-4 mr-2" />
                    Plants
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                <Outlet />
              </div>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}

export default SettingsPage;
