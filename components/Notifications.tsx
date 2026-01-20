
import React, { useState, useMemo } from 'react';
import { 
  Bell, 
  AlertCircle, 
  Calendar, 
  Info, 
  Zap, 
  CheckCircle2, 
  Trash2, 
  Filter,
  ChevronRight,
  Clock,
  Search
} from 'lucide-react';
import { Language } from '../types';

interface NotificationItem {
  id: string;
  type: 'alert' | 'reminder' | 'system' | 'emergency';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
}

const Notifications: React.FC<{ lang: Language }> = ({ lang }) => {
  const [filter, setFilter] = useState<'all' | 'alert' | 'reminder' | 'system'>('all');
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: '1',
      type: 'alert',
      title: 'High Risk Alert: Mary Atieno',
      message: 'BP recorded at 165/105. Immediate referral recommended per Preeclampsia protocol.',
      time: '10 mins ago',
      isRead: false,
      priority: 'high'
    },
    {
      id: '2',
      type: 'reminder',
      title: 'Follow-up Due: Grace Nabwire',
      message: 'Scheduled BP re-check for today at Kakuma Camp.',
      time: '2 hours ago',
      isRead: false,
      priority: 'medium'
    },
    {
      id: '3',
      type: 'system',
      title: 'Protocol Update',
      message: 'WHO PPH guidelines updated. Review the new steps in the Emergency Guide.',
      time: '5 hours ago',
      isRead: true,
      priority: 'low'
    },
    {
      id: '4',
      type: 'reminder',
      title: 'Clinic Day Tomorrow',
      message: 'Reminder: 12 patients scheduled for Sector B maternity outreach.',
      time: '1 day ago',
      isRead: true,
      priority: 'low'
    },
    {
      id: '5',
      type: 'emergency',
      title: 'System Maintenance',
      message: 'AfyaGuide servers will undergo brief maintenance tonight at 02:00 AM.',
      time: '2 days ago',
      isRead: true,
      priority: 'low'
    }
  ]);

  const filteredNotifications = useMemo(() => {
    if (filter === 'all') return notifications;
    return notifications.filter(n => n.type === filter);
  }, [notifications, filter]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: !n.isRead } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'alert': return <AlertCircle className="text-rose-500" size={20} />;
      case 'reminder': return <Calendar className="text-indigo-500" size={20} />;
      case 'system': return <Info className="text-emerald-500" size={20} />;
      case 'emergency': return <Zap className="text-amber-500" size={20} />;
      default: return <Bell className="text-slate-400" size={20} />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
            <Bell size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
              {lang === 'en' ? 'Notifications' : 'Taarifa'}
            </h2>
            <p className="text-sm text-slate-400 font-medium">
              {notifications.filter(n => !n.isRead).length} {lang === 'en' ? 'unread messages' : 'jumbe ambazo hazijasomwa'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={markAllRead}
            className="px-4 py-2 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-all flex items-center gap-2"
          >
            <CheckCircle2 size={16} />
            {lang === 'en' ? 'Mark all as read' : 'Soma zote'}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {(['all', 'alert', 'reminder', 'system'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap border ${
              filter === f 
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100' 
                : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((n) => (
            <div 
              key={n.id}
              onClick={() => toggleRead(n.id)}
              className={`group bg-white p-5 rounded-[1.5rem] border transition-all cursor-pointer relative overflow-hidden flex items-start gap-4 ${
                n.isRead ? 'border-slate-100 opacity-80' : 'border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md'
              }`}
            >
              {!n.isRead && (
                <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600"></div>
              )}
              
              <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center ${
                n.type === 'alert' ? 'bg-rose-50' : 
                n.type === 'reminder' ? 'bg-indigo-50' : 
                n.type === 'system' ? 'bg-emerald-50' : 'bg-amber-50'
              }`}>
                {getIcon(n.type)}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className={`text-sm font-bold ${n.isRead ? 'text-slate-600' : 'text-slate-800'}`}>
                    {n.title}
                  </h4>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                      <Clock size={12} />
                      {n.time}
                    </span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); deleteNotification(n.id); }}
                      className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-300 hover:text-rose-500 transition-all rounded-lg hover:bg-rose-50"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {n.message}
                </p>
                {n.type === 'alert' && !n.isRead && (
                  <div className="pt-2 flex items-center gap-2">
                    <button className="text-[10px] font-black uppercase tracking-widest text-white bg-rose-500 px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-rose-600 transition-colors">
                      Action Required <ChevronRight size={12} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white p-20 rounded-[3rem] border border-slate-200 border-dashed text-center space-y-4">
            <div className="w-20 h-20 bg-slate-50 text-slate-200 rounded-full flex items-center justify-center mx-auto">
              <Bell size={40} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">{lang === 'en' ? 'All caught up!' : 'Uko sawa kabisa!'}</h3>
              <p className="text-sm text-slate-400">No notifications in this category.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
