"use client";

import { useState, useRef } from "react";
import { db } from "../firebase"; 
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { 
  Save, 
  Loader2, 
  Zap, 
  AlertCircle, 
  CheckCircle2, 
  Clock,
  FilePlus,
  RefreshCcw,
  ClipboardCheck,
  CheckCircle,
  ArrowLeftRight
} from "lucide-react";

// --- SUCCESS MODAL COMPONENT ---
const SuccessModal = ({ isOpen, onClose, message }: any) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" />
      <div className="relative bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200 text-center">
        <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={40} />
        </div>
        <h3 className="text-xl font-black text-slate-900 uppercase mb-2">Record Saved!</h3>
        <p className="text-slate-500 text-xs font-bold leading-relaxed mb-6">{message}</p>
        <button 
          onClick={onClose}
          className="w-full py-4 bg-slate-900 hover:bg-black text-white rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all active:scale-95"
        >
          Great, Continue
        </button>
      </div>
    </div>
  );
};

const municipalities = [
  "Baco", "Bansud", "Bongabong", "Bulalacao", "Calapan City", 
  "Gloria", "Mansalay", "Naujan", "Pinamalayan", "Pola", 
  "Puerto Galera", "Roxas", "San Teodoro", "Socorro", "Victoria"
];

const statusConfig: any = {
  "FOR ENCODING": { icon: FilePlus, label: "For Encoding" },
  "TO UPDATE": { icon: RefreshCcw, label: "To Update" },
  "FOR VALIDATION": { icon: ClipboardCheck, label: "For Validation" },
  "TO RECEIVE": { icon: CheckCircle, label: "To Receive" },
  "TO RETURN": { icon: ArrowLeftRight, label: "To Return" },
};

export default function EncodePage() {
  const [name, setName] = useState("");
  const [rsbsa, setRsbsa] = useState("");
  const [municipality, setMunicipality] = useState(""); 
  const [status, setStatus] = useState("FOR ENCODING");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const rsbsaRef = useRef<HTMLInputElement>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!municipality) return;
    
    setLoading(true);
    try {
      await addDoc(collection(db, "farmers"), {
        fullName: name.toUpperCase().trim(),
        rsbsaNumber: rsbsa.trim(),
        municipality: municipality,
        status: status,
        createdAt: serverTimestamp(),
      });

      setSuccessMsg(`Successfully added to ${statusConfig[status].label} `);
      setShowSuccess(true);
      setName("");
      setRsbsa("");
      rsbsaRef.current?.focus();
      
    } catch (error) {
      alert("Error: " + error);
    } finally {
      setLoading(false);
    }
  };

  const SelectedIcon = statusConfig[status].icon;

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6 animate-in fade-in duration-700" style={{ fontFamily: 'Arial, sans-serif' }}>
      
      <SuccessModal 
        isOpen={showSuccess} 
        onClose={() => setShowSuccess(false)} 
        message={successMsg} 
      />

      <header className="flex items-center gap-3">
        <div className="bg-green-600 p-3 rounded-2xl text-white shadow-lg shadow-green-100">
          <Zap size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-black uppercase text-slate-800 tracking-tighter">Data Entry</h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">Oriental Mindoro Agriculture Office</p>
        </div>
      </header>

      <form onSubmit={handleSave} className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 space-y-8 relative overflow-hidden">
        <SelectedIcon className="absolute -right-10 -top-10 text-slate-50 opacity-50" size={200} strokeWidth={1} />

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Municipality</label>
            <select 
              required
              value={municipality}
              onChange={(e) => setMunicipality(e.target.value)}
              className="w-full border-2 border-slate-100 bg-slate-50/50 p-4 rounded-2xl font-bold text-slate-700 focus:border-green-500 focus:bg-white outline-none transition-all cursor-pointer"
            >
              <option value="" disabled>-- SELECT TOWN --</option>
              {municipalities.map(m => <option key={m} value={m}>{m.toUpperCase()}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              Entry Destination <SelectedIcon size={12} className="text-slate-900 animate-pulse" />
            </label>
            <select 
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border-2 border-slate-200 bg-slate-50 p-4 rounded-2xl font-black uppercase text-xs outline-none transition-all cursor-pointer text-slate-600 focus:border-slate-900"
            >
              {Object.keys(statusConfig).map((key) => (
                <option key={key} value={key}>{statusConfig[key].label.toUpperCase()}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">RSBSA No.</label>
            <input 
              ref={rsbsaRef}
              required 
              type="text" 
              value={rsbsa}
              onChange={(e) => setRsbsa(e.target.value)}
              placeholder="17-52-..." 
              className="w-full border-2 border-slate-100 p-5 rounded-2xl focus:border-slate-900 outline-none font-mono text-xl shadow-inner bg-slate-50/30 focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Farmer Full Name</label>
            <input 
              required 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="SURNAME, GIVEN NAME" 
              className="w-full border-2 border-slate-100 p-5 rounded-2xl focus:border-slate-900 outline-none font-black text-slate-700 uppercase shadow-inner bg-slate-50/30 focus:bg-white transition-all"
            />
          </div>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full bg-slate-900 text-white font-black py-6 rounded-2xl hover:bg-green-600 transition-all flex items-center justify-center gap-4 uppercase tracking-[0.2em] shadow-xl active:scale-95 disabled:opacity-50 relative z-10"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Save size={24} />}
          {loading ? "SAVING..." : "SAVE RECORD"}
        </button>
      </form>

      <div className="flex justify-center gap-6 text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">
        <span className="flex items-center gap-1"><Clock size={12}/> Tab to Switch</span>
        <span className="flex items-center gap-1"><CheckCircle2 size={12}/> Enter to Save</span>
        <span className="flex items-center gap-1"><AlertCircle size={12}/> Auto-Capitalize On</span>
      </div>
    </div>
  );
}