
import React, { useState } from 'react';
import { 
  AlertCircle, 
  Zap, 
  Shield, 
  PhoneForwarded, 
  X, 
  ChevronRight, 
  CheckCircle2, 
  ClipboardCheck, 
  Stethoscope, 
  Search,
  AlertTriangle,
  ArrowRight,
  Clock,
  Briefcase,
  // Added Activity icon to fix "Cannot find name 'Activity'" error
  Activity
} from 'lucide-react';
import { Language } from '../types';

interface ProtocolDetails {
  title: string;
  id: string;
  color: string;
  goal: string;
  steps: string[];
  equipment: string[];
  referralTriggers: string[];
  swTitle?: string;
}

const EmergencyProtocols: React.FC<{ lang: Language }> = ({ lang }) => {
  const [selectedProtocol, setSelectedProtocol] = useState<ProtocolDetails | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const protocols: ProtocolDetails[] = [
    {
      id: 'pph',
      title: "Postpartum Hemorrhage (PPH)",
      swTitle: "Kutoka Damu Sana baada ya Uzazi",
      color: "bg-rose-600",
      goal: "Stop the bleeding and maintain circulatory volume.",
      steps: [
        "Shout for help! Never manage PPH alone.",
        "Rub the fundus (Uterine Massage) immediately until hard.",
        "Empty the bladder (catheterize if necessary).",
        "Administer Oxytocin 10IU IM or 20IU in 1L IV drip (60 drops/min).",
        "Give Misoprostol 800mcg sublingually if Oxytocin is unavailable.",
        "Perform bimanual uterine compression if massage fails.",
        "Secure two large-bore (16-18G) IV lines with Normal Saline."
      ],
      equipment: ["Sterile Gloves", "Oxytocin/Misoprostol", "IV Giving Set", "Normal Saline/Ringer's", "Catheter Kit"],
      referralTriggers: ["Bleeding doesn't stop after massage", "Patient looks pale or cold", "Uncontrolled BP drop"]
    },
    {
      id: 'preeclampsia',
      title: "Pre-Eclampsia & Eclampsia",
      swTitle: "Kifafa cha Mimba",
      color: "bg-amber-600",
      goal: "Prevent seizures and control blood pressure.",
      steps: [
        "Check BP. If >140/90, monitor closely. If >160/110, it's an emergency.",
        "Administer Magnesium Sulfate (MgSO4) 4g IV (20%) over 5-15 mins.",
        "Follow with 5g IM in each buttock (Loading Dose).",
        "Position patient on left side in a quiet, dark room.",
        "Ensure clear airway; have suction ready.",
        "Administer Nifedipine 10mg if BP > 160/110.",
        "Monitor respiratory rate and deep tendon reflexes (patellar)."
      ],
      equipment: ["BP Machine", "MgSO4 Vials", "Syringes (10ml, 20ml)", "Nifedipine", "Reflex Hammer"],
      referralTriggers: ["Convulsions (Seizures)", "BP persists >160/110", "Severe headache/Blurred vision"]
    },
    {
      id: 'fetal_distress',
      title: "Fetal Distress",
      swTitle: "Kufadhaika kwa Kijusi",
      color: "bg-indigo-600",
      goal: "Improve oxygen delivery to the fetus.",
      steps: [
        "Position mother in strict Left Lateral position.",
        "Discontinue Oxytocin if an infusion is running.",
        "Start IV fluids (Normal Saline) to increase volume.",
        "Perform vaginal exam to check for Cord Prolapse.",
        "Monitor FHR every 15 minutes or continuously.",
        "Prepare for rapid transfer to C-section facility."
      ],
      equipment: ["Fetoscope/Doppler", "IV Fluids", "Vaginal Exam Kit", "Oxygen (if available)"],
      referralTriggers: ["FHR <110 bpm or >160 bpm", "Meconium-stained liquor", "Decreased fetal movement"]
    },
    {
      id: 'sepsis',
      title: "Puerperal Sepsis",
      swTitle: "Maambukizi baada ya Uzazi",
      color: "bg-emerald-600",
      goal: "Identify infection early and start broad-spectrum treatment.",
      steps: [
        "Screen for Fever (>38°C) or Hypothermia (<36°C).",
        "Check for foul-smelling vaginal discharge (lochia).",
        "Start IV Ampicillin 2g every 6 hours.",
        "Add IV Gentamicin 5mg/kg once daily.",
        "Add IV Metronidazole 500mg every 8 hours.",
        "Ensure patient stays hydrated (Oral or IV)."
      ],
      equipment: ["Thermometer", "IV Antibiotics", "Clean Gloves", "IV Infusion Set"],
      referralTriggers: ["High fever with shaking (rigors)", "Abdominal pain/tenderness", "Altered mental state"]
    }
  ];

  const filteredProtocols = protocols.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.swTitle?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      {/* Emergency Header */}
      <div className="bg-rose-600 p-8 rounded-[2rem] text-white relative overflow-hidden shadow-2xl shadow-rose-200">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-2xl shadow-inner animate-pulse">
            <PhoneForwarded size={48} />
          </div>
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-4xl font-black tracking-tight leading-none">
              {lang === 'en' ? 'URGENT REFERRAL' : 'RUFAA YA HARAKA'}
            </h2>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-rose-100 font-bold uppercase tracking-widest text-xs">
              <span className="flex items-center gap-1"><Clock size={14} /> Available 24/7</span>
              <span className="flex items-center gap-1"><AlertTriangle size={14} /> Lodwar Base Station</span>
            </div>
            <p className="text-rose-50 font-medium text-lg pt-1">Lodwar District Referral Hospital: <span className="font-black">+254 700 000 000</span></p>
          </div>
          <button 
            className="md:ml-auto bg-white text-rose-600 px-10 py-5 rounded-2xl font-black text-xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
            onClick={() => window.open('tel:+254700000000')}
          >
            {lang === 'en' ? 'PIGA SASA' : 'CALL NOW'}
          </button>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
           <AlertCircle size={240} className="rotate-12" />
        </div>
      </div>

      {/* Protocol Search */}
      <div className="max-w-xl mx-auto relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={lang === 'en' ? "Search for a protocol (e.g. Bleeding)..." : "Tafuta itifaki (mfano: Kutoka damu)..."}
          className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-lg"
        />
      </div>

      {/* Grid of Protocols */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProtocols.map((protocol, i) => (
          <div 
            key={i} 
            className="group bg-white rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 overflow-hidden flex flex-col"
          >
            <div className={`${protocol.color} p-6 text-white flex items-center justify-between`}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-lg">
                  <Zap size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase tracking-tight leading-none">{lang === 'en' ? protocol.title : protocol.swTitle}</h3>
                  <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest mt-1">Life-Saving Protocol</p>
                </div>
              </div>
              <Shield size={24} className="opacity-30" />
            </div>
            
            <div className="p-8 flex-1">
               <div className="flex items-center gap-2 mb-6 text-slate-400">
                  <ClipboardCheck size={18} className="text-indigo-500" />
                  <span className="text-xs font-black uppercase tracking-widest">Priority Actions</span>
               </div>
              <ul className="space-y-4">
                {protocol.steps.slice(0, 4).map((step, si) => (
                  <li key={si} className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-lg bg-slate-50 border border-slate-100 text-slate-400 font-black text-[10px] flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                      {si + 1}
                    </div>
                    <p className="text-slate-600 font-bold text-sm leading-snug">{step}</p>
                  </li>
                ))}
              </ul>
              {protocol.steps.length > 4 && (
                <p className="mt-4 text-[10px] text-slate-400 font-bold uppercase text-center">+ {protocol.steps.length - 4} more technical steps</p>
              )}
            </div>

            <div className="p-4 px-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <div className="flex -space-x-2">
                 {protocol.equipment.slice(0, 3).map((_, idx) => (
                    <div key={idx} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center">
                       <Briefcase size={12} className="text-slate-500" />
                    </div>
                 ))}
              </div>
              <button 
                onClick={() => setSelectedProtocol(protocol)}
                className="text-xs font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2 group/btn hover:text-indigo-700 transition-colors"
              >
                {lang === 'en' ? 'View Detailed Protocol' : 'Angalia Itifaki Kamili'}
                <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Protocol Modal */}
      {selectedProtocol && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-300">
            <div className={`${selectedProtocol.color} p-8 text-white relative`}>
              <button 
                onClick={() => setSelectedProtocol(null)}
                className="absolute top-8 right-8 p-2 bg-white/20 hover:bg-white/30 rounded-2xl transition-all"
              >
                <X size={24} />
              </button>
              <div className="flex items-center gap-4 mb-2">
                 <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-xl">
                   <Stethoscope size={32} />
                 </div>
                 <div>
                   <h3 className="text-3xl font-black uppercase tracking-tighter">{selectedProtocol.title}</h3>
                   <p className="text-white/80 font-bold uppercase tracking-widest text-[10px]">{selectedProtocol.id} clinical guideline</p>
                 </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-8">
              {/* Goal Section */}
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm text-indigo-600 flex-shrink-0">
                    <Shield size={24} />
                 </div>
                 <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Primary Clinical Goal</h4>
                    <p className="text-slate-800 font-bold leading-tight">{selectedProtocol.goal}</p>
                 </div>
              </div>

              {/* Equipment Checklist */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Briefcase size={18} className="text-slate-400" />
                  <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">Equipment Checklist</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProtocol.equipment.map((item, idx) => (
                    <span key={idx} className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-bold border border-indigo-100">
                      <CheckCircle2 size={14} />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Steps List */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Activity size={18} className="text-slate-400" />
                  <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight">Clinical Actions (Step-by-Step)</h4>
                </div>
                <div className="space-y-4">
                  {selectedProtocol.steps.map((step, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-white border border-slate-100 rounded-2xl hover:border-indigo-200 transition-colors shadow-sm">
                      <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center text-xs font-black flex-shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-sm font-bold text-slate-700 leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Referral Triggers */}
              <div className="p-8 bg-rose-50 rounded-[2.5rem] border border-rose-100 border-dashed">
                <div className="flex items-center gap-3 mb-4 text-rose-600">
                  <AlertTriangle size={24} />
                  <h4 className="text-lg font-black uppercase tracking-tight">Referral Red Flags</h4>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProtocol.referralTriggers.map((trigger, idx) => (
                    <li key={idx} className="flex gap-2 items-center text-sm font-bold text-rose-800">
                      <div className="w-2 h-2 rounded-full bg-rose-600 animate-pulse"></div>
                      {trigger}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-4">
               <button 
                 onClick={() => setSelectedProtocol(null)}
                 className="flex-1 py-4 bg-white border border-slate-200 rounded-2xl font-black text-slate-400 uppercase tracking-widest hover:bg-slate-100 transition-all"
               >
                 Close Guide
               </button>
               <button 
                 onClick={() => {
                   window.open('tel:+254700000000');
                   setSelectedProtocol(null);
                 }}
                 className="flex-1 py-4 bg-rose-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-rose-200 hover:bg-rose-700 transition-all flex items-center justify-center gap-2"
               >
                 <PhoneForwarded size={20} />
                 Refer Now
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmergencyProtocols;
