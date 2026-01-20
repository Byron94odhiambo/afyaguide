
import React, { useState } from 'react';
import { Search, Plus, MapPin, Phone, Calendar, X, User, Baby, Activity, Info, Download, FileSpreadsheet, Bell, Clock } from 'lucide-react';
import { Patient, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface PatientListProps {
  patients: Patient[];
  onSelectPatient: (id: string) => void;
  onAddPatient: (patient: Patient) => void;
  lang: Language;
}

const PatientList: React.FC<PatientListProps> = ({ patients, onSelectPatient, onAddPatient, lang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gestationalWeeks: '',
    gravida: '',
    para: '',
    phoneNumber: '',
    location: ''
  });

  const t = TRANSLATIONS[lang];

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPatient: Patient = {
      id: `P-${Math.floor(Math.random() * 900) + 100}`,
      name: formData.name,
      age: parseInt(formData.age),
      gestationalWeeks: parseInt(formData.gestationalWeeks),
      gravida: parseInt(formData.gravida),
      para: parseInt(formData.para),
      phoneNumber: formData.phoneNumber,
      location: formData.location,
      history: [],
      reminders: []
    };
    onAddPatient(newPatient);
    setIsModalOpen(false);
    setFormData({
      name: '',
      age: '',
      gestationalWeeks: '',
      gravida: '',
      para: '',
      phoneNumber: '',
      location: ''
    });
  };

  const handleExportCSV = () => {
    const headers = [
      "Patient ID", "Name", "Age", "Gestational Weeks", "Gravida", "Para", "Location", "Phone",
      "Visit Date", "BP Sys", "BP Dia", "Weight", "FHR", "Symptoms", "Risk Score", "Recommendations"
    ];

    const rows = patients.flatMap(p => {
      if (p.history.length === 0) {
        return [[
          p.id, p.name, p.age, p.gestationalWeeks, p.gravida, p.para, p.location, p.phoneNumber,
          "No visits", "", "", "", "", "", "N/A", ""
        ]];
      }
      return p.history.map(v => [
        p.id, p.name, p.age, p.gestationalWeeks, p.gravida, p.para, p.location, p.phoneNumber,
        v.date, v.vitals.bloodPressureSys, v.vitals.bloodPressureDia, v.vitals.weight, v.vitals.fetalHeartRate || "",
        v.symptoms.join("; "), v.riskScore, v.recommendations.join("; ")
      ]);
    });

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    const dateStr = new Date().toISOString().split('T')[0];
    
    link.setAttribute("href", url);
    link.setAttribute("download", `AfyaGuide_Patient_Records_${dateStr}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={lang === 'en' ? "Search by name, ID or location..." : "Tafuta kwa jina, kitambulisho au mahali..."}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleExportCSV}
            className="flex items-center justify-center gap-2 bg-white text-slate-600 border border-slate-200 px-4 py-2.5 rounded-xl font-semibold hover:bg-slate-50 hover:text-indigo-600 transition-all shadow-sm"
            title={lang === 'en' ? "Export all patients to CSV" : "Hamisha wagonjwa wote kwenye CSV"}
          >
            <FileSpreadsheet size={18} />
            <span className="hidden sm:inline">{lang === 'en' ? 'Export CSV' : 'Hamisha'}</span>
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            <Plus size={20} />
            <span>{t.addPatient}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredPatients.map((patient) => {
          const activeReminders = patient.reminders.filter(r => !r.completed);
          return (
            <div 
              key={patient.id} 
              onClick={() => onSelectPatient(patient.id)}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group relative overflow-hidden"
            >
              {activeReminders.length > 0 && (
                <div className="absolute top-0 right-0 p-2">
                  <div className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center animate-pulse">
                    <Bell size={14} />
                  </div>
                </div>
              )}
              
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold overflow-hidden border border-slate-100">
                    <img src={`https://picsum.photos/seed/${patient.id}/48/48`} alt={patient.name} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{patient.name}</h4>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{patient.id}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                  patient.gestationalWeeks > 35 ? 'bg-amber-100 text-amber-700' : 'bg-indigo-100 text-indigo-700'
                }`}>
                  {patient.gestationalWeeks} {lang === 'en' ? 'Weeks' : 'Wiki'}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-500">
                  <Calendar size={16} className="text-indigo-500" />
                  <span className="text-sm font-medium">{patient.age} {lang === 'en' ? 'years old' : 'miaka'}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500">
                  <MapPin size={16} className="text-indigo-500" />
                  <span className="text-sm">{patient.location}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500">
                  <Phone size={16} className="text-indigo-500" />
                  <span className="text-sm">{patient.phoneNumber}</span>
                </div>
              </div>

              {activeReminders.length > 0 && (
                <div className="mt-4 p-3 bg-indigo-50/50 rounded-xl flex items-center gap-2 border border-indigo-100/30">
                  <Clock size={12} className="text-indigo-400" />
                  <p className="text-[10px] font-bold text-indigo-700 italic truncate">
                    Next: {activeReminders[0].date} - {activeReminders[0].note}
                  </p>
                </div>
              )}

              <div className="mt-5 pt-4 border-t border-slate-50 flex items-center justify-between">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-50 flex items-center justify-center text-[10px] font-bold text-indigo-600">
                    G{patient.gravida}
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                    P{patient.para}
                  </div>
                </div>
                <button className="text-xs font-bold text-indigo-600 px-3 py-1.5 bg-indigo-50 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  {lang === 'en' ? 'Start Assessment' : 'Anza Tathmini'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Patient Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 bg-indigo-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <User size={24} />
                </div>
                <h3 className="text-xl font-bold">{lang === 'en' ? 'Register New Patient' : 'Sajili Mgonjwa Mpya'}</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/20 rounded-xl transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Full Name' : 'Jina Kamili'}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      required
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Jane Doe"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Age' : 'Umri'}</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        required
                        type="number" 
                        value={formData.age}
                        onChange={(e) => setFormData({...formData, age: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 font-medium"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Gestational Weeks' : 'Wiki za Mimba'}</label>
                    <div className="relative">
                      <Baby className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        required
                        type="number" 
                        value={formData.gestationalWeeks}
                        onChange={(e) => setFormData({...formData, gestationalWeeks: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Gravida (G)</label>
                    <div className="relative">
                      <Activity className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        required
                        type="number" 
                        value={formData.gravida}
                        onChange={(e) => setFormData({...formData, gravida: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 font-medium"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Para (P)</label>
                    <div className="relative">
                      <Info className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        required
                        type="number" 
                        value={formData.para}
                        onChange={(e) => setFormData({...formData, para: e.target.value})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Phone Number' : 'Namba ya Simu'}</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      required
                      type="tel" 
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                      placeholder="+254..."
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 font-medium"
                    />
                  </div>
                </div>

                {/* Location Field */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{lang === 'en' ? 'Location / Village' : 'Mahali / Kijiji'}</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      required
                      type="text" 
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      placeholder="e.g. Lodwar Sector A"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 flex gap-3 sticky bottom-0 bg-white">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3.5 px-4 border border-slate-200 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 transition-all"
                >
                  {lang === 'en' ? 'Cancel' : 'Ghairi'}
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3.5 px-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95"
                >
                  {lang === 'en' ? 'Create Patient' : 'Unda Mgonjwa'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientList;
