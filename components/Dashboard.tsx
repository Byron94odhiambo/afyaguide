
import React, { useMemo } from 'react';
import { Users, TrendingUp, AlertCircle, CheckCircle2, Calendar, MapPin, ChevronRight, Activity as ActivityIcon, Bell, Clock } from 'lucide-react';
import { Patient, Language, Visit, Reminder } from '../types';
import { TRANSLATIONS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  patients: Patient[];
  lang: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ patients, lang }) => {
  const t = TRANSLATIONS[lang];

  // Calculate real metrics
  const stats = useMemo(() => {
    const highRisk = patients.filter(p => {
      const lastVisit = p.history[p.history.length - 1];
      return lastVisit?.riskScore === 'high';
    }).length;

    const mediumRisk = patients.filter(p => {
      const lastVisit = p.history[p.history.length - 1];
      return lastVisit?.riskScore === 'medium';
    }).length;

    const activeVisits = patients.reduce((acc, p) => acc + p.history.length, 0);

    return [
      { label: lang === 'en' ? "Total Patients" : "Wagonjwa Jumla", value: patients.length, icon: Users, color: "indigo" },
      { label: lang === 'en' ? "High Risk Cases" : "Kesi za Hatari", value: highRisk, icon: AlertCircle, color: "rose" },
      { label: lang === 'en' ? "Moderate Risk" : "Hatari ya Kati", value: mediumRisk, icon: TrendingUp, color: "amber" },
      { label: lang === 'en' ? "Total Assessments" : "Tathmini Jumla", value: activeVisits, icon: CheckCircle2, color: "emerald" },
    ];
  }, [patients, lang]);

  // Dynamically compute chart data
  const chartData = useMemo(() => {
    const counts = { low: 0, medium: 0, high: 0, none: 0 };
    
    patients.forEach(p => {
      const lastVisit = p.history[p.history.length - 1];
      if (!lastVisit) counts.none++;
      else counts[lastVisit.riskScore]++;
    });

    return [
      { name: lang === 'en' ? 'Low Risk' : 'Ndogo', count: counts.low, color: '#10b981' },
      { name: lang === 'en' ? 'Moderate' : 'Kati', count: counts.medium, color: '#f59e0b' },
      { name: lang === 'en' ? 'High Risk' : 'Kuu', count: counts.high, color: '#f43f5e' },
      { name: lang === 'en' ? 'Pending' : 'Inasubiri', count: counts.none, color: '#94a3b8' },
    ];
  }, [patients, lang]);

  // Get upcoming reminders
  const upcomingReminders = useMemo(() => {
    const allReminders: { patientName: string, patientId: string, reminder: Reminder }[] = [];
    patients.forEach(p => {
      p.reminders.forEach(r => {
        if (!r.completed) {
          allReminders.push({ patientName: p.name, patientId: p.id, reminder: r });
        }
      });
    });

    // Sort by date ascending
    return allReminders
      .sort((a, b) => new Date(a.reminder.date).getTime() - new Date(b.reminder.date).getTime())
      .slice(0, 4);
  }, [patients]);

  // Get recent activity from actual visit history
  const recentActivities = useMemo(() => {
    const allVisits: { patientName: string, visit: Visit }[] = [];
    patients.forEach(p => {
      p.history.forEach(v => {
        allVisits.push({ patientName: p.name, visit: v });
      });
    });

    // Sort by date descending
    return allVisits
      .sort((a, b) => new Date(b.visit.date).getTime() - new Date(a.visit.date).getTime())
      .slice(0, 5);
  }, [patients]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
            <div className={`w-12 h-12 rounded-xl bg-${stat.color}-50 flex items-center justify-center text-${stat.color}-600 mb-4 group-hover:scale-110 transition-transform`}>
              <stat.icon size={24} />
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-3xl font-black text-slate-800 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Real-time Risk Distribution Chart */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-slate-800">{lang === 'en' ? 'Patient Risk Distribution' : 'Mgawanyo wa Hatari'}</h3>
                <p className="text-sm text-slate-400 font-medium">{lang === 'en' ? 'Real-time metrics from registry' : 'Vipimo vya wakati halisi'}</p>
              </div>
              <div className="flex gap-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">High</span>
                </div>
                <div className="flex items-center gap-1.5 ml-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Low</span>
                </div>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11, fontWeight: 600}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}} 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '12px' }}
                  />
                  <Bar dataKey="count" radius={[10, 10, 0, 0]} barSize={45}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Upcoming Reminders Section */}
          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Bell size={20} className="text-indigo-600" />
                <h3 className="text-xl font-bold text-slate-800">{lang === 'en' ? 'Upcoming Follow-ups' : 'Vipindi vya Ufuatiliaji'}</h3>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingReminders.length > 0 ? (
                upcomingReminders.map((rem, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-indigo-200 transition-all">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0">
                      <Clock size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-bold text-slate-800">{rem.patientName}</p>
                        <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{rem.reminder.date}</span>
                      </div>
                      <p className="text-xs text-slate-500 italic">"{rem.reminder.note}"</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 py-8 text-center text-slate-400">
                  <p className="text-sm font-medium">No pending follow-ups found.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Activity Feed */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold text-slate-800 mb-6">{lang === 'en' ? 'Recent Activity' : 'Shughuli'}</h3>
          <div className="space-y-4 flex-1">
            {recentActivities.length > 0 ? (
              recentActivities.map((act, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:rotate-3 ${
                    act.visit.riskScore === 'high' ? 'bg-rose-50 text-rose-600' :
                    act.visit.riskScore === 'medium' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    {act.visit.riskScore === 'high' ? <AlertCircle size={24} /> : <ActivityIcon size={24} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-slate-800">{act.patientName}</p>
                      <span className="text-[10px] font-black text-slate-400 uppercase">{act.visit.date}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">{act.visit.notes || "Routine checkup completed."}</p>
                    <div className="mt-2 flex items-center gap-2">
                       <span className={`text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest ${
                         act.visit.riskScore === 'high' ? 'bg-rose-100 text-rose-700' :
                         act.visit.riskScore === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                       }`}>
                         {act.visit.riskScore}
                       </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400 text-center">
                 <Calendar size={40} className="mb-2 opacity-20" />
                 <p className="text-sm font-medium">No recent assessments<br/>found in registry.</p>
              </div>
            )}
          </div>
          <button className="w-full mt-6 py-4 text-sm font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-2xl transition-all flex items-center justify-center gap-2">
            {lang === 'en' ? 'View All Records' : 'Ona yote'}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
