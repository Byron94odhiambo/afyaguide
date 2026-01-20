
import React, { useState } from 'react';
import { 
  LogIn, 
  User, 
  Lock, 
  Fingerprint, 
  AlertCircle, 
  Loader2, 
  ShieldCheck,
  ChevronRight,
  Heart
} from 'lucide-react';
import { Language } from '../types';

interface LoginProps {
  onLogin: (id: string) => void;
  lang: Language;
}

const Login: React.FC<LoginProps> = ({ onLogin, lang }) => {
  const [chwId, setChwId] = useState('CHW-LOD-442');
  const [password, setPassword] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chwId || !password) {
      setError(lang === 'en' ? "Please enter both ID and Password" : "Tafadhali weka ID na Nenosiri");
      return;
    }

    setIsVerifying(true);
    setError(null);

    // Simulated API Call
    setTimeout(() => {
      if (chwId === 'CHW-LOD-442' && password === 'password') {
        onLogin(chwId);
      } else {
        setError(lang === 'en' ? "Invalid credentials. Try CHW-LOD-442 / password" : "ID au Nenosiri si sahihi.");
        setIsVerifying(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Abstract Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-100/30 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md relative animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          {/* Brand Header */}
          <div className="bg-indigo-600 p-10 text-white relative overflow-hidden">
            <div className="relative z-10 space-y-2">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-xl mb-4">
                <ShieldCheck size={32} />
              </div>
              <h2 className="text-3xl font-black tracking-tight leading-none">
                {lang === 'en' ? 'CHW Portal' : 'Tovuti ya CHW'}
              </h2>
              <p className="text-indigo-100 text-sm font-medium">
                {lang === 'en' ? 'Secure Clinical Access' : 'Ufikiaji Salama wa Kliniki'}
              </p>
            </div>
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Heart size={140} className="fill-white" />
            </div>
          </div>

          {/* Form */}
          <div className="p-10">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  {lang === 'en' ? 'CHW Identification ID' : 'Kitambulisho cha CHW'}
                </label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                  <input 
                    type="text" 
                    value={chwId}
                    onChange={(e) => setChwId(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-bold text-slate-700"
                    placeholder="e.g. CHW-LOD-442"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  {lang === 'en' ? 'Security Password' : 'Nenosiri la Usalama'}
                </label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={20} />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-bold text-slate-700"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-600 animate-in shake duration-500">
                  <AlertCircle size={20} />
                  <p className="text-xs font-bold">{error}</p>
                </div>
              )}

              <button 
                type="submit" 
                disabled={isVerifying}
                className="w-full py-5 bg-indigo-600 text-white rounded-[1.5rem] font-black uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    <span>{lang === 'en' ? 'Verifying...' : 'Inathibitisha...'}</span>
                  </>
                ) : (
                  <>
                    <span>{lang === 'en' ? 'Login to Dashboard' : 'Ingia kwenye Dashibodi'}</span>
                    <ChevronRight size={20} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col items-center gap-6">
              <button className="flex flex-col items-center gap-2 group">
                <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-100 transition-all">
                  <Fingerprint size={28} />
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  {lang === 'en' ? 'Biometric Login' : 'Uingiaji wa Kibayometriki'}
                </span>
              </button>
              
              <p className="text-[10px] text-slate-400 font-medium text-center leading-relaxed">
                {lang === 'en' ? 'Forgot your credentials?' : 'Umesahau maelezo yako?'} <br/>
                <span className="text-indigo-600 font-black uppercase cursor-pointer hover:underline">Contact District Health IT</span>
              </p>
            </div>
          </div>
        </div>
        
        <p className="mt-8 text-center text-slate-400 text-xs font-medium">
          &copy; 2024 AfyaGuide Maternal Health Assistant. <br/>
          v1.0.4-production
        </p>
      </div>
    </div>
  );
};

export default Login;
