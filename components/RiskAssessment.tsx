
import React, { useState, useMemo, useEffect } from 'react';
import { Patient, RiskLevel, Language, Visit, Reminder } from '../types';
import { analyzeRisk } from '../services/geminiService';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { 
  Activity, 
  AlertCircle, 
  CheckCircle2, 
  ChevronRight, 
  Loader2, 
  MapPin, 
  ShieldAlert,
  History,
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronDown,
  ChevronUp,
  Save,
  Scale,
  Heart,
  Plus,
  X,
  BarChart3,
  CalendarDays,
  FileText,
  ArrowRightLeft,
  Search,
  User,
  Bell,
  Calendar
} from 'lucide-react';

interface RiskAssessmentProps {
  patients: Patient[];
  selectedPatient: Patient | null;
  onSelectPatient: (id: string) => void;
  onUpdatePatients: React.Dispatch<React.SetStateAction<Patient[]>>;
  lang: Language;
}

const RiskAssessment: React.FC<RiskAssessmentProps> = ({ patients, selectedPatient, onSelectPatient, onUpdatePatients, lang }) => {
  const [vitals, setVitals] = useState({ sys: 120, dia: 80, weight: 65, fhr: 140 });
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [customSymptomInput, setCustomSymptomInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);
  const [isTrendsExpanded, setIsTrendsExpanded] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [patientSearch, setPatientSearch] = useState("");
  
  // Reminder State
  const [setReminder, setSetReminder] = useState(true);
  const [reminderDate, setReminderDate] = useState("");
  const [reminderNote, setReminderNote] = useState("");

  const symptomOptions = [
    { id: 'headache', labelEn: 'Severe Headache', labelSw: 'Kuumwa na kichwa sana' },
    { id: 'vision', labelEn: 'Blurred Vision', labelSw: 'Kutoona vizuri' },
    { id: 'edema', labelEn: 'Swollen Feet/Face', labelSw: 'Miguu/Uso kuvimba' },
    { id: 'pain', labelEn: 'Abdominal Pain', labelSw: 'Maumivu ya tumbo' },
    { id: 'bleeding', labelEn: 'Vaginal Bleeding', labelSw: 'Kutoka damu ukeni' },
    { id: 'fever', labelEn: 'Fever', labelSw: 'Homa' },
  ];

  const lastVisit = useMemo(() => {
    if (!selectedPatient?.history || selectedPatient.history.length === 0) return null;
    return selectedPatient.history[selectedPatient.history.length - 1];
  }, [selectedPatient]);

  const chartData = useMemo(() => {
    if (!selectedPatient?.history) return [];
    return selectedPatient.history.map(visit => ({
      date: visit.date,
      sys: visit.vitals.bloodPressureSys,
      dia: visit.vitals.bloodPressureDia,
      weight: visit.vitals.weight,
      fhr: visit.vitals.fetalHeartRate,
    }));
  }, [selectedPatient]);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(patientSearch.toLowerCase()) || 
    p.id.toLowerCase().includes(patientSearch.toLowerCase())
  );

  useEffect(() => {
    if (analysisResult) {
      // Suggest reminder date based on risk
      const today = new Date();
      let suggestDays = 28; // Default 4 weeks for low risk
      if (analysisResult.riskScore === 'high') suggestDays = 2;
      else if (analysisResult.riskScore === 'medium') suggestDays = 7;
      
      const suggestDate = new Date(today);
      suggestDate.setDate(today.getDate() + suggestDays);
      setReminderDate(suggestDate.toISOString().split('T')[0]);
      
      const note = analysisResult.riskScore === 'high' 
        ? "Emergency follow-up re-check" 
        : analysisResult.riskScore === 'medium' 
          ? "Weekly BP and symptom monitoring" 
          : "Routine prenatal follow-up";
      setReminderNote(note);
    }
  }, [analysisResult]);

  const getTrendIcon = (current: number, previous: number | undefined) => {
    if (previous === undefined) return <Minus size={14} className="text-slate-300" />;
    if (current > previous) return <TrendingUp size={14} className="text-rose-500" />;
    if (current < previous) return <TrendingDown size={14} className="text-emerald-500" />;
    return <Minus size={14} className="text-slate-300" />;
  };

  const getDifference = (current: number, previous: number | undefined) => {
    if (previous === undefined) return null;
    const diff = current - previous;
    if (diff === 0) return <span className="text-[10px] font-bold text-slate-400">0</span>;
    const color = diff > 0 ? 'text-rose-600' : 'text-emerald-600';
    return <span className={`text-[10px] font-bold ${color}`}>{diff > 0 ? `+${diff}` : diff}</span>;
  };

  const handleToggleSymptom = (id: string) => {
    setSymptoms(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  const handleAddCustomSymptom = () => {
    if (!customSymptomInput.trim()) return;
    const val = customSymptomInput.trim();
    if (!symptoms.includes(val)) {
      setSymptoms(prev => [...prev, val]);
    }
    setCustomSymptomInput("");
  };

  const removeSymptom = (val: string) => {
    setSymptoms(prev => prev.filter(s => s !== val));
  };

  const predefinedIds = symptomOptions.map(o => o.id);
  const customSymptomsInList = symptoms.filter(s => !predefinedIds.includes(s));

  const handleAnalyze = async () => {
    if (!selectedPatient) return;
    setIsAnalyzing(true);
    setAnalysisResult(null);

    const descriptiveSymptoms = symptoms.map(s => {
      const option = symptomOptions.find(o => o.id === s);
      return option ? option.labelEn : s;
    });

    const result = await analyzeRisk(selectedPatient, {
      bloodPressureSys: vitals.sys,
      bloodPressureDia: vitals.dia,
      weight: vitals.weight
    }, descriptiveSymptoms);

    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  const handleSaveVisit = async () => {
    if (!selectedPatient || !analysisResult) return;
    setIsSaving(true);
    
    const newVisit: Visit = {
      id: `V-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      vitals: {
        bloodPressureSys: vitals.sys,
        bloodPressureDia: vitals.dia,
        weight: vitals.weight,
        fetalHeartRate: vitals.fhr
      },
      symptoms: [...symptoms],
      notes: analysisResult.reasoning,
      riskScore: analysisResult.riskScore as RiskLevel,
      recommendations: analysisResult.recommendations
    };

    const newReminder: Reminder | null = setReminder ? {
      id: `R-${Date.now()}`,
      date: reminderDate,
      note: reminderNote,
      completed: false
    } : null;

    onUpdatePatients(prev => prev.map(p => 
      p.id === selectedPatient.id 
        ? { 
            ...p, 
            history: [...p.history, newVisit],
            reminders: newReminder ? [newReminder, ...p.reminders] : p.reminders
          } 
        : p
    ));

    setTimeout(() => {
      setIsSaving(false);
      setAnalysisResult(null);
      setSymptoms([]);
      setSetReminder(true);
      setIsHistoryExpanded(true);
    }, 800);
  };

  if (!selectedPatient) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Activity size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">
            {lang === 'en' ? 'Start Risk Assessment' : 'Anza Tathmini ya Hatari'}
          </h2>
          <p className="text-slate-500">
            {lang === 'en' ? 'Search and select a patient to begin a clinical evaluation.' : 'Tafuta na uchague mgonjwa ili uanze tathmini ya kliniki.'}
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            value={patientSearch}
            onChange={(e) => setPatientSearch(e.target.value)}
            placeholder={lang === 'en' ? "Search patient by name or ID..." : "Tafuta mgonjwa kwa jina au ID..."}
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-lg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPatients.map(p => (
            <button 
              key={p.id}
              onClick={() => onSelectPatient(p.id)}
              className="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-2xl hover:border-indigo-500 hover:shadow-md transition-all text-left group"
            >
              <img src={`https://picsum.photos/seed/${p.id}/48/48`} className="w-12 h-12 rounded-xl border border-slate-100" alt="" />
              <div className="flex-1">
                <h4 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{p.name}</h4>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{p.id} • {p.gestationalWeeks} Weeks</p>
              </div>
              <ChevronRight size={20} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
            </button>
          ))}
          {filteredPatients.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-400">
              <p>{lang === 'en' ? 'No patients found.' : 'Hakuna wagonjwa waliopatikana.'}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  const ComparisonSummary = () => {
    if (!lastVisit) return (
      <div className="bg-slate-100 rounded-2xl p-6 text-slate-500 border border-slate-200 border-dashed mb-6 text-center italic">
        <p className="text-sm">{lang === 'en' ? 'Initial visit - No prior history for trend comparison' : 'Ziara ya kwanza - Hakuna historia ya awali ya kulinganisha'}</p>
      </div>
    );

    const diffs = {
      sys: vitals.sys - lastVisit.vitals.bloodPressureSys,
      weight: (vitals.weight - lastVisit.vitals.weight).toFixed(1),
      fhr: lastVisit.vitals.fetalHeartRate ? (vitals.fhr - lastVisit.vitals.fetalHeartRate) : 0
    };

    return (
      <div className="bg-indigo-900 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100 mb-6 animate-in slide-in-from-top-4 duration-500">
        <div className="flex items-center justify-between mb-4 border-b border-indigo-800 pb-3">
          <div className="flex items-center gap-2">
            <ArrowRightLeft size={18} className="text-indigo-400" />
            <h4 className="font-bold text-sm uppercase tracking-widest">{lang === 'en' ? 'Trend Summary (vs Last Visit)' : 'Muhtasari wa Mabadiliko'}</h4>
          </div>
          <span className="text-[10px] font-bold bg-indigo-800 px-2 py-1 rounded text-indigo-300">{lastVisit.date}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-tighter">Blood Pressure</p>
            <div className="flex items-end gap-3">
              <span className="text-2xl font-black">{vitals.sys}/{vitals.dia}</span>
              <div className="flex flex-col mb-1">
                <div className="flex items-center gap-1">
                  {getTrendIcon(vitals.sys, lastVisit.vitals.bloodPressureSys)}
                  <span className={`text-[10px] font-bold ${Number(diffs.sys) > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {Number(diffs.sys) > 0 ? '+' : ''}{diffs.sys} sys
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-tighter">Weight</p>
            <div className="flex items-end gap-3">
              <span className="text-2xl font-black">{vitals.weight}kg</span>
              <div className="flex flex-col mb-1">
                <div className="flex items-center gap-1">
                  {getTrendIcon(vitals.weight, lastVisit.vitals.weight)}
                  <span className={`text-[10px] font-bold ${Number(diffs.weight) > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {Number(diffs.weight) > 0 ? '+' : ''}{diffs.weight}kg
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-tighter">Fetal Heart Rate</p>
            <div className="flex items-end gap-3">
              <span className="text-2xl font-black">{vitals.fhr || '--'}</span>
              <div className="flex flex-col mb-1">
                <div className="flex items-center gap-1">
                  {getTrendIcon(vitals.fhr, lastVisit.vitals.fetalHeartRate)}
                  <span className={`text-[10px] font-bold ${Number(diffs.fhr) > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {Number(diffs.fhr) > 0 ? '+' : ''}{diffs.fhr} bpm
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in slide-in-from-right-4 duration-500 pb-10">
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4">
             <button 
              onClick={() => onSelectPatient("")}
              className="p-2 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
              title={lang === 'en' ? 'Switch Patient' : 'Badilisha Mgonjwa'}
             >
              <ArrowRightLeft size={18} />
             </button>
          </div>
          <div className="flex items-center gap-4">
            <img src={`https://picsum.photos/seed/${selectedPatient.id}/64/64`} className="w-16 h-16 rounded-2xl shadow-sm border border-slate-100" alt="" />
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">{selectedPatient.name}</h3>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs font-semibold px-2 py-1 bg-indigo-50 text-indigo-700 rounded-lg">
                  {selectedPatient.gestationalWeeks} Weeks
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {selectedPatient.age} Miaka • G{selectedPatient.gravida} P{selectedPatient.para}
                </span>
              </div>
            </div>
          </div>
        </div>

        <ComparisonSummary />

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-700 uppercase tracking-wider text-xs mb-4">Current Vitals Input</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-500">BP Systolic</label>
                {getDifference(vitals.sys, lastVisit?.vitals.bloodPressureSys)}
              </div>
              <input type="number" value={vitals.sys} onChange={(e) => setVitals({...vitals, sys: +e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-500">BP Diastolic</label>
                {getDifference(vitals.dia, lastVisit?.vitals.bloodPressureDia)}
              </div>
              <input type="number" value={vitals.dia} onChange={(e) => setVitals({...vitals, dia: +e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-500">Weight (kg)</label>
                {getDifference(vitals.weight, lastVisit?.vitals.weight)}
              </div>
              <input type="number" value={vitals.weight} onChange={(e) => setVitals({...vitals, weight: +e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-500">Fetal Heart Rate</label>
                {getDifference(vitals.fhr, lastVisit?.vitals.fetalHeartRate)}
              </div>
              <input type="number" value={vitals.fhr} onChange={(e) => setVitals({...vitals, fhr: +e.target.value})} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-700 uppercase tracking-wider text-xs mb-4">Danger Signs</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            {symptomOptions.map((sym) => (
              <button key={sym.id} onClick={() => handleToggleSymptom(sym.id)} className={`p-3 text-left rounded-xl border transition-all flex items-center justify-between group ${symptoms.includes(sym.id) ? 'bg-rose-50 border-rose-200 text-rose-700 ring-2 ring-rose-200' : 'bg-white border-slate-100 text-slate-600 hover:border-slate-300'}`}>
                <span className="text-xs font-bold leading-tight">{lang === 'en' ? sym.labelEn : sym.labelSw}</span>
                {symptoms.includes(sym.id) ? <AlertCircle size={16} /> : <div className="w-4 h-4 rounded-full border border-slate-300 group-hover:border-indigo-400"></div>}
              </button>
            ))}
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Plus className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input type="text" value={customSymptomInput} onChange={(e) => setCustomSymptomInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAddCustomSymptom()} placeholder={lang === 'en' ? "Add other symptoms..." : "Ongeza dalili zingine..."} className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
              </div>
              <button onClick={handleAddCustomSymptom} disabled={!customSymptomInput.trim()} className="px-4 py-2.5 bg-indigo-50 text-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-100 disabled:opacity-50 transition-all">Add</button>
            </div>
            {customSymptomsInList.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {customSymptomsInList.map((sym, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold animate-in zoom-in-95">
                    <span>{sym}</span>
                    <button onClick={() => removeSymptom(sym)} className="hover:text-rose-500 transition-colors"><X size={14} /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button onClick={handleAnalyze} disabled={isAnalyzing} className="w-full mt-6 bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
            {isAnalyzing ? <Loader2 className="animate-spin" size={24} /> : <><ShieldAlert size={24} /><span>Analyze Risk</span></>}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {analysisResult && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-in zoom-in-95 duration-500">
            <div className={`p-6 flex items-center justify-between ${analysisResult.riskScore === 'high' ? 'bg-rose-600' : analysisResult.riskScore === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'} text-white`}>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">Risk Level</p>
                <h3 className="text-2xl font-black uppercase tracking-tight">{analysisResult.riskScore}</h3>
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                {analysisResult.riskScore === 'high' ? <AlertCircle size={32} /> : analysisResult.riskScore === 'medium' ? <ShieldAlert size={32} /> : <CheckCircle2 size={32} />}
              </div>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <h4 className="text-sm font-bold text-slate-800 mb-2 uppercase flex items-center gap-2"><ChevronRight size={18} className="text-indigo-500" />Reasoning</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{analysisResult.reasoning}</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h4 className="text-sm font-bold text-slate-800 mb-4 uppercase flex items-center gap-2"><ChevronRight size={18} className="text-indigo-500" />Recommendations</h4>
                <ul className="space-y-3">
                  {analysisResult.recommendations.map((rec: string, i: number) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-600 bg-white p-3 rounded-xl border border-slate-100">
                      <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex-shrink-0 flex items-center justify-center font-bold text-[10px]">{i + 1}</div>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Follow-up Reminder Flow */}
              <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell size={18} className="text-indigo-600" />
                    <h4 className="text-sm font-bold text-indigo-900">Schedule Follow-up</h4>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={setReminder} 
                    onChange={(e) => setSetReminder(e.target.checked)}
                    className="w-5 h-5 accent-indigo-600 rounded"
                  />
                </div>
                
                {setReminder && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Follow-up Date</label>
                      <div className="relative">
                        <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400" />
                        <input 
                          type="date" 
                          value={reminderDate} 
                          onChange={(e) => setReminderDate(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 bg-white border border-indigo-200 rounded-xl text-sm font-bold text-indigo-700 outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Reminder Note</label>
                      <input 
                        type="text" 
                        value={reminderNote} 
                        onChange={(e) => setReminderNote(e.target.value)}
                        placeholder="e.g. BP re-check"
                        className="w-full px-4 py-2 bg-white border border-indigo-200 rounded-xl text-sm font-medium text-indigo-700 outline-none focus:ring-2 focus:ring-indigo-400"
                      />
                    </div>
                  </div>
                )}
              </div>

              <button onClick={handleSaveVisit} disabled={isSaving} className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-all flex items-center justify-center gap-2 shadow-lg">
                {isSaving ? <Loader2 size={20} className="animate-spin" /> : <Save size={20} />}
                Save Record & Schedule
              </button>
            </div>
          </div>
        )}
        
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <button 
            onClick={() => setIsTrendsExpanded(!isTrendsExpanded)}
            className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <BarChart3 size={20} className="text-indigo-600" />
              <h4 className="font-bold text-slate-800">{lang === 'en' ? 'Vitals Trends' : 'Mwelekeo wa Vipimo'}</h4>
            </div>
            {isTrendsExpanded ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
          </button>
          {isTrendsExpanded && (
            <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-300">
              {chartData.length > 1 ? (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <div className="space-y-3 p-4 bg-slate-50 rounded-xl border border-slate-100 xl:col-span-2">
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Activity size={14} className="text-rose-500" />
                      Blood Pressure (mmHg)
                    </h5>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                          <YAxis domain={['dataMin - 10', 'dataMax + 10']} axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                          <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                          <Legend iconType="circle" align="right" verticalAlign="top" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', paddingBottom: '10px' }} />
                          <Line type="monotone" dataKey="sys" name="Systolic" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1' }} activeDot={{ r: 6 }} />
                          <Line type="monotone" dataKey="dia" name="Diastolic" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4, fill: '#f43f5e' }} activeDot={{ r: 6 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="space-y-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Scale size={14} className="text-emerald-500" />
                      Weight (kg)
                    </h5>
                    <div className="h-48 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                          <YAxis domain={['dataMin - 2', 'dataMax + 2']} axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                          <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                          <Line type="monotone" dataKey="weight" name="Weight" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="space-y-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Heart size={14} className="text-amber-500" />
                      Fetal Heart Rate (bpm)
                    </h5>
                    <div className="h-48 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                          <YAxis domain={['dataMin - 10', 'dataMax + 10']} axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                          <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                          <Line type="monotone" dataKey="fhr" name="FHR" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b' }} activeDot={{ r: 6 }} connectNulls />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-slate-400 opacity-60">
                  <BarChart3 size={48} className="mb-4" />
                  <p className="text-sm text-center">Insufficient history to show trends.<br/>Complete more visits to unlock charts.</p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <button 
            onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}
            className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <History size={20} className="text-indigo-600" />
              <h4 className="font-bold text-slate-800">{lang === 'en' ? 'Visit History' : 'Historia ya Ziara'}</h4>
            </div>
            {isHistoryExpanded ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
          </button>
          {isHistoryExpanded && (
            <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-300">
              {selectedPatient.history && selectedPatient.history.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar p-1">
                  {[...selectedPatient.history].reverse().map((visit) => (
                    <div 
                      key={visit.id} 
                      className={`relative p-5 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-all border-l-4 ${
                        visit.riskScore === 'high' ? 'border-l-rose-500 border-slate-100' :
                        visit.riskScore === 'medium' ? 'border-l-amber-500 border-slate-100' : 
                        'border-l-emerald-500 border-slate-100'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2 text-slate-400">
                          <CalendarDays size={14} />
                          <span className="text-xs font-bold uppercase tracking-wider">{visit.date}</span>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          visit.riskScore === 'high' ? 'bg-rose-100 text-rose-700' :
                          visit.riskScore === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {visit.riskScore}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center flex flex-col items-center">
                          <Activity size={12} className="text-slate-400 mb-1" />
                          <p className="text-[10px] font-bold text-slate-500 uppercase leading-none mb-1">BP</p>
                          <p className="text-sm font-black text-slate-800 tracking-tighter">
                            {visit.vitals.bloodPressureSys}/{visit.vitals.bloodPressureDia}
                          </p>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center flex flex-col items-center">
                          <Scale size={12} className="text-slate-400 mb-1" />
                          <p className="text-[10px] font-bold text-slate-500 uppercase leading-none mb-1">WT</p>
                          <p className="text-sm font-black text-slate-800 tracking-tighter">{visit.vitals.weight}kg</p>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center flex flex-col items-center">
                          <Heart size={12} className="text-slate-400 mb-1" />
                          <p className="text-[10px] font-bold text-slate-500 uppercase leading-none mb-1">FHR</p>
                          <p className="text-sm font-black text-slate-800 tracking-tighter">{visit.vitals.fetalHeartRate || '--'}</p>
                        </div>
                      </div>
                      {visit.notes && (
                        <div className="flex gap-2 p-3 bg-indigo-50/50 rounded-xl border border-indigo-100/50">
                          <FileText size={14} className="text-indigo-400 flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-indigo-700/80 leading-relaxed line-clamp-2">
                            {visit.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-slate-400 opacity-60">
                  <Activity size={48} className="mb-4" />
                  <p className="text-sm text-center font-medium">
                    {lang === 'en' ? 'No historical data found' : 'Hakuna data ya kihistoria'}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RiskAssessment;
