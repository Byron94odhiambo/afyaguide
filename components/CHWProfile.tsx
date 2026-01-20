
import React from 'react';
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Award, 
  Calendar, 
  TrendingUp, 
  ShieldCheck, 
  Settings, 
  Bell, 
  Globe, 
  LogOut,
  Star,
  Activity,
  ChevronRight,
  ClipboardList
} from 'lucide-react';
import { Language, Patient } from '../types';

interface CHWProfileProps {
  lang: Language;
  setLang: (l: Language) => void;
  patients: Patient[];
  onLogout: () => void;
}

const CHWProfile: React.FC<CHWProfileProps> = ({ lang, setLang, patients, onLogout }) => {
  // Mock data for CHW - In a real app, this would come from an auth context
  const chwUser = {
    name: "Byron Okello",
    id: "CHW-LOD-442",
    role: "Senior Community Health Worker",
    email: "byron.okello@health.go.ke",
    phone: "+254 700 123 456",
    location: "Lodwar District",
    assignedArea: "Sector B & Turkana West",
    joinedDate: "Jan 2022",
    rating: 4.9,
    totalVisits: patients.reduce((acc, p) => acc + p.history.length, 0),
    referralsCount: patients.reduce((acc, p) => 
      acc + p.history.filter(v => v.riskScore === 'high').length, 0
    )
  };

  const performanceMetrics = [
    { label: lang === 'en' ? "Patients Managed" : "Wagonjwa Wanasimamiwa", value: patients.length, icon: User, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: lang === 'en' ? "Total Assessments" : "Tathmini Jumla", value: chwUser.totalVisits, icon: ClipboardList, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: lang === 'en' ? "Emergency Referrals" : "Rufaa za Dharura", value: chwUser.referralsCount, icon: Activity, color: "text-rose-600", bg: "bg-rose-50" },
    { label: lang === 'en' ? "Performance Rating" : "Kiwango cha Kazi", value: chwUser.rating, icon: Star, color: "text-amber-600", bg: "bg-amber-50" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      {/* Hero Header */}
      <div className="relative group">
        <div className="h-48 w-full bg-gradient-to-r from-indigo-600 to-indigo-900 rounded-[2.5rem] shadow-lg overflow-hidden relative">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <ShieldCheck size={180} />
          </div>
        </div>
        
        <div className="px-8 -mt-16 relative z-10 flex flex-col md:flex-row items-end gap-6">
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/nurse/160/160" 
              className="w-40 h-40 rounded-[2.5rem] border-8 border-slate-50 shadow-xl object-cover" 
              alt="Profile" 
            />
            <div className="absolute bottom-2 right-2 w-8 h-8 bg-emerald-500 border-4 border-slate-50 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <div className="flex-1 pb-2">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">{chwUser.name}</h2>
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <span className="flex items-center gap-1.5 text-slate-500 font-bold text-xs uppercase tracking-widest">
                <Award size={14} className="text-indigo-600" /> {chwUser.role}
              </span>
              <span className="flex items-center gap-1.5 text-slate-500 font-bold text-xs uppercase tracking-widest">
                <MapPin size={14} className="text-rose-500" /> {chwUser.location}
              </span>
            </div>
          </div>

          <div className="pb-2">
             <button className="px-6 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-2">
                <Settings size={18} />
                {lang === 'en' ? 'Edit Profile' : 'Hariri'}
             </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {performanceMetrics.map((metric, i) => (
              <div key={i} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center group hover:border-indigo-200 transition-all">
                <div className={`w-12 h-12 rounded-2xl ${metric.bg} ${metric.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <metric.icon size={24} />
                </div>
                <h4 className="text-2xl font-black text-slate-800">{metric.value}</h4>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1 leading-tight">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Details Card */}
          <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">{lang === 'en' ? 'Service Details' : 'Maelezo ya Kazi'}</h3>
              <div className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-100">Active Duty</div>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Employee ID</p>
                    <p className="text-sm font-bold text-slate-700">{chwUser.id}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Work Email</p>
                    <p className="text-sm font-bold text-slate-700">{chwUser.email}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contact Number</p>
                    <p className="text-sm font-bold text-slate-700">{chwUser.phone}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assigned Region</p>
                    <p className="text-sm font-bold text-slate-700">{chwUser.assignedArea}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Member Since</p>
                    <p className="text-sm font-bold text-slate-700">{chwUser.joinedDate}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Certification Status</p>
                    <p className="text-sm font-bold text-emerald-600">Valid until Dec 2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Settings & Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8 space-y-6">
            <h3 className="text-xl font-bold text-slate-800 tracking-tight">{lang === 'en' ? 'App Settings' : 'Mipangilio'}</h3>
            
            <div className="space-y-2">
              <button 
                onClick={() => setLang(lang === 'en' ? 'sw' : 'en')}
                className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <Globe size={18} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{lang === 'en' ? 'App Language' : 'Lugha'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-indigo-600 uppercase tracking-widest">{lang === 'en' ? 'English' : 'Swahili'}</span>
                  <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <Bell size={18} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{lang === 'en' ? 'Notifications' : 'Taarifa'}</span>
                </div>
                <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <ShieldCheck size={18} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{lang === 'en' ? 'Privacy & Security' : 'Siri'}</span>
                </div>
                <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="pt-4">
              <button 
                onClick={onLogout}
                className="w-full flex items-center justify-center gap-2 py-4 bg-rose-50 text-rose-600 border border-rose-100 rounded-2xl font-bold hover:bg-rose-100 transition-all active:scale-95"
              >
                <LogOut size={20} />
                {lang === 'en' ? 'Logout Account' : 'Ondoka'}
              </button>
            </div>
          </div>

          {/* Quick Help Link */}
          <div className="bg-indigo-900 rounded-[2rem] p-8 text-white relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
               <h4 className="text-lg font-bold tracking-tight">Need technical support?</h4>
               <p className="text-indigo-200 text-sm leading-relaxed">Contact your district health officer or visit the nearest health sub-station for app updates.</p>
               <button className="text-white font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2 group-hover:gap-3 transition-all">
                 Health Desk <ChevronRight size={14} />
               </button>
            </div>
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <Mail size={120} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CHWProfile;
