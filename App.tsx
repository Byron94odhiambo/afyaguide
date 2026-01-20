
import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  Activity, 
  AlertTriangle, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Globe,
  Bell,
  Heart,
  ShieldCheck,
  UserCircle
} from 'lucide-react';
import { Language, Patient } from './types';
import { TRANSLATIONS, INITIAL_PATIENTS } from './constants';
import Dashboard from './components/Dashboard';
import PatientList from './components/PatientList';
import ClinicalAssistant from './components/ClinicalAssistant';
import RiskAssessment from './components/RiskAssessment';
import EmergencyProtocols from './components/EmergencyProtocols';
import CHWProfile from './components/CHWProfile';
import Login from './components/Login';
import Notifications from './components/Notifications';

const STORAGE_KEY = 'afyaguide_patients';
const AUTH_KEY = 'afyaguide_auth';

const SplashScreen: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="fixed inset-0 z-[999] bg-indigo-950 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]"></div>

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="relative mb-8 group">
          <div className="absolute inset-0 bg-white/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 animate-pulse"></div>
          <div className="relative w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl animate-in zoom-in-50 duration-700">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl shadow-inner transform rotate-3 hover:rotate-0 transition-transform duration-500">
              AG
            </div>
          </div>
          <div className="absolute -top-2 -right-2 bg-rose-500 p-1.5 rounded-full shadow-lg animate-bounce delay-300">
            <Heart size={16} className="text-white fill-current" />
          </div>
        </div>

        <h1 className="text-4xl font-black text-white tracking-tighter mb-2 animate-in slide-in-from-bottom-4 duration-1000 delay-200">
          AfyaGuide
        </h1>
        <p className="text-indigo-200 font-medium tracking-wide uppercase text-xs animate-in fade-in duration-1000 delay-500">
          {lang === 'en' ? 'Maternal Health Assistant' : 'Msaidizi wa Afya ya Uzazi'}
        </p>

        <div className="mt-12 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full w-0 animate-[loading_2.5s_ease-in-out_forwards]"></div>
        </div>
        <p className="mt-4 text-[10px] text-indigo-400 font-bold uppercase tracking-[0.2em] animate-pulse">
          {lang === 'en' ? 'Initializing Protocols...' : 'Inatayarisha Itifaki...'}
        </p>
      </div>

      <style>{`
        @keyframes loading {
          0% { width: 0% }
          20% { width: 10% }
          50% { width: 60% }
          100% { width: 100% }
        }
      `}</style>
    </div>
  );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'patients' | 'assistant' | 'risk' | 'emergency' | 'profile' | 'notifications'>('dashboard');
  const [lang, setLang] = useState<Language>('en');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAppReady, setIsAppReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem(AUTH_KEY) === 'true';
  });
  
  const [patients, setPatients] = useState<Patient[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_PATIENTS;
  });
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAppReady(true);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
  }, [patients]);

  const handleLogin = (id: string) => {
    setIsAuthenticated(true);
    localStorage.setItem(AUTH_KEY, 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_KEY);
  };

  const t = TRANSLATIONS[lang];

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'patients', label: t.patients, icon: Users },
    { id: 'assistant', label: t.clinicalAssistant, icon: MessageSquare },
    { id: 'risk', label: t.riskAssessment, icon: Activity },
    { id: 'emergency', label: t.emergencyProtocols, icon: AlertTriangle },
    { id: 'notifications', label: lang === 'en' ? 'Notifications' : 'Taarifa', icon: Bell },
    { id: 'profile', label: lang === 'en' ? 'Profile' : 'Wasifu', icon: UserCircle },
  ];

  const handlePatientSelect = (id: string) => {
    setSelectedPatientId(id);
    setActiveTab('risk');
  };

  const handleAddPatient = (newPatient: Patient) => {
    setPatients(prev => [newPatient, ...prev]);
  };

  const selectedPatient = useMemo(() => 
    patients.find(p => p.id === selectedPatientId) || null
  , [patients, selectedPatientId]);

  // Main application logic flow
  if (!isAppReady) return <SplashScreen lang={lang} />;
  if (!isAuthenticated) return <Login onLogin={handleLogin} lang={lang} />;

  return (
    <div className="relative h-screen bg-slate-50 font-sans text-slate-800 overflow-hidden">
      <div className={`flex h-full transition-all duration-700 opacity-100 scale-100`}>
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={toggleSidebar}
          />
        )}

        <aside className={`
          fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-50 transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex flex-col h-full">
            <div className="p-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200">
                AG
              </div>
              <h1 className="text-xl font-bold text-indigo-900 tracking-tight">AfyaGuide</h1>
            </div>

            <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === item.id 
                      ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
                  }`}
                >
                  <item.icon size={20} />
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-slate-100 space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-3 border border-slate-100">
                <ShieldCheck size={20} className="text-emerald-500" />
                <div className="flex-1 overflow-hidden">
                  <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">Security</p>
                  <p className="text-[11px] font-bold text-slate-700 truncate">Encrypted & Secure</p>
                </div>
              </div>
              
              <button 
                onClick={() => setLang(lang === 'en' ? 'sw' : 'en')}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-slate-50 transition-all border border-slate-100"
              >
                <div className="flex items-center gap-3">
                  <Globe size={18} />
                  <span>{lang === 'en' ? 'Swahili' : 'English'}</span>
                </div>
                <span className="text-xs font-bold uppercase text-indigo-600">{lang}</span>
              </button>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col h-full relative overflow-hidden">
          <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-4">
              <button onClick={toggleSidebar} className="lg:hidden p-2 hover:bg-slate-100 rounded-lg">
                <Menu size={24} />
              </button>
              <h2 className="text-lg font-semibold text-slate-800">
                {navItems.find(n => n.id === activeTab)?.label}
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setActiveTab('notifications')}
                className={`p-2 rounded-lg relative transition-all ${activeTab === 'notifications' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}
              >
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white animate-pulse"></span>
              </button>
              <div 
                className="flex items-center gap-3 pl-4 border-l border-slate-200 cursor-pointer group"
                onClick={() => setActiveTab('profile')}
              >
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">CHW Byron</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lodwar Sector B</p>
                </div>
                <img 
                  src="https://picsum.photos/seed/nurse/40/40" 
                  alt="Profile" 
                  className="w-10 h-10 rounded-full border border-slate-200 shadow-sm group-hover:scale-110 transition-transform"
                />
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
            <div className="max-w-6xl mx-auto space-y-6">
              {activeTab === 'dashboard' && <Dashboard patients={patients} lang={lang} />}
              {activeTab === 'patients' && (
                <PatientList 
                  patients={patients} 
                  onSelectPatient={handlePatientSelect} 
                  onAddPatient={handleAddPatient}
                  lang={lang} 
                />
              )}
              {activeTab === 'assistant' && <ClinicalAssistant lang={lang} />}
              {activeTab === 'risk' && (
                <RiskAssessment 
                  patients={patients} 
                  selectedPatient={selectedPatient} 
                  onSelectPatient={setSelectedPatientId}
                  onUpdatePatients={setPatients} 
                  lang={lang} 
                />
              )}
              {activeTab === 'emergency' && <EmergencyProtocols lang={lang} />}
              {activeTab === 'notifications' && <Notifications lang={lang} />}
              {activeTab === 'profile' && (
                <CHWProfile 
                  lang={lang} 
                  setLang={setLang} 
                  patients={patients} 
                  onLogout={handleLogout}
                />
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
