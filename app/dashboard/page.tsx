"use client";

import { useState, useEffect, useMemo } from "react";
import { db } from "../firebase";
import { useRouter } from "next/navigation";
import { 
  collection, 
  query, 
  onSnapshot, 
  orderBy, 
  doc, 
  deleteDoc 
} from "firebase/firestore";
import { 
  FilePlus, 
  ClipboardCheck, 
  CheckCircle, 
  RefreshCcw, 
  ArrowLeftRight, 
  Loader2,
  MousePointer2,
  Search,
  Trash2,
  LogOut
} from "lucide-react";

// --- CUSTOM MODAL COMPONENT ---
const CustomModal = ({ isOpen, onClose, onConfirm, title, message, type = "danger" }: any) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />
      <div className="relative bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center ${type === "danger" ? "bg-red-50 text-red-600" : "bg-slate-50 text-slate-600"}`}>
            {type === "danger" ? <Trash2 size={40} /> : <LogOut size={40} />}
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-900 uppercase leading-tight">{title}</h3>
            <p className="text-slate-500 text-xs font-bold leading-relaxed px-4">{message}</p>
          </div>
          <div className="flex flex-col w-full gap-2 pt-4">
            <button
              onClick={onConfirm}
              className={`w-full py-4 text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] shadow-lg transition-all active:scale-95 ${type === "danger" ? "bg-red-600 hover:bg-red-700 shadow-red-100" : "bg-slate-900 hover:bg-black shadow-slate-200"}`}
            >
              Confirm Action
            </button>
            <button onClick={onClose} className="w-full py-4 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-2xl font-bold uppercase tracking-widest text-[10px] transition-all">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const router = useRouter();
  const [allFarmers, setAllFarmers] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const [modalConfig, setModalConfig] = useState({ 
    isOpen: false, 
    type: "danger", 
    title: "", 
    message: "", 
    onConfirm: () => {} 
  });

  useEffect(() => {
    const q = query(collection(db, "farmers"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setAllFarmers(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleDeleteClick = (id: string, name: string) => {
    setModalConfig({
      isOpen: true,
      type: "danger",
      title: "Delete Record?",
      message: `Are you sure you want to delete "${name}"?`,
      onConfirm: async () => {
        try {
          await deleteDoc(doc(db, "farmers", id));
          setModalConfig(prev => ({ ...prev, isOpen: false }));
        } catch (error) {
          alert("Error: " + error);
        }
      }
    });
  };

  const handleLogoutClick = () => {
    setModalConfig({
      isOpen: true,
      type: "logout",
      title: "System Logout",
      message: "Are you sure you want to log out?",
      onConfirm: () => router.push("/login")
    });
  };

  const { filteredFarmers, stats } = useMemo(() => {
    let list = activeFilter ? allFarmers.filter((f) => f.status === activeFilter) : [];
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      list = list.filter((f) => 
        f.fullName.toLowerCase().includes(term) || f.municipality.toLowerCase().includes(term)
      );
    }
    const counts = {
      total: allFarmers.length,
      encoding: allFarmers.filter((f) => f.status === "FOR ENCODING").length,
      update: allFarmers.filter((f) => f.status === "TO UPDATE").length,
      validation: allFarmers.filter((f) => f.status === "FOR VALIDATION").length,
      receive: allFarmers.filter((f) => f.status === "TO RECEIVE").length,
      return: allFarmers.filter((f) => f.status === "TO RETURN").length,
    };
    return { filteredFarmers: list, stats: counts };
  }, [allFarmers, activeFilter, searchTerm]);

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-slate-50" style={{ fontFamily: 'Arial, sans-serif' }}>
      <Loader2 className="animate-spin text-green-600" size={32} />
    </div>
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-500" style={{ fontFamily: 'Arial, sans-serif' }}>
      
      <CustomModal 
        isOpen={modalConfig.isOpen} 
        onClose={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
        onConfirm={modalConfig.onConfirm}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />

      {/* HEADER */}
      <header className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Monitoring</h1>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest leading-none">Farmer Data Overview</p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text"
              placeholder="Search..."  
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 outline-none w-48 lg:w-64 transition-all font-bold text-slate-900"
            />
          </div>
          
          <div className="bg-slate-900 text-white px-4 py-1.5 rounded-xl text-center min-w-[80px]">
            <p className="text-[8px] font-black uppercase text-slate-400 leading-none">Total</p>
            <p className="text-lg font-black leading-none mt-1">{stats.total}</p>
          </div>

          <button 
            onClick={handleLogoutClick}
            className="flex items-center gap-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-xl border border-red-100 transition-all font-black text-[10px] uppercase tracking-widest shadow-sm"
          >
            <LogOut size={16} strokeWidth={3} />
            Logout
          </button>
        </div>
      </header>

      {/* CARDS SECTION */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { id: "FOR ENCODING", label: "For Encoding", count: stats.encoding, icon: FilePlus, color: "border-slate-800", activeBg: "bg-slate-800", textColor: "text-slate-800" },
          { id: "TO UPDATE", label: "To Update", count: stats.update, icon: RefreshCcw, color: "border-blue-600", activeBg: "bg-blue-600", textColor: "text-blue-600" },
          { id: "FOR VALIDATION", label: "For Validation", count: stats.validation, icon: ClipboardCheck, color: "border-amber-500", activeBg: "bg-amber-500", textColor: "text-amber-600" },
          { id: "TO RECEIVE", label: "To Receive", count: stats.receive, icon: CheckCircle, color: "border-green-600", activeBg: "bg-green-600", textColor: "text-green-700" },
          { id: "TO RETURN", label: "To Return", count: stats.return, icon: ArrowLeftRight, color: "border-red-600", activeBg: "bg-red-600", textColor: "text-red-600" },
        ].map((card) => (
          <button
            key={card.id}
            onClick={() => { setActiveFilter(card.id); setSearchTerm(""); }}
            className={`p-4 rounded-2xl border-2 transition-all text-left flex flex-col gap-2 shadow-sm ${
              activeFilter === card.id ? `${card.color} bg-white ring-4 ring-slate-50 scale-105` : "border-transparent bg-white hover:border-slate-200"
            }`}
          >
            <div className={`p-2 w-fit rounded-lg ${activeFilter === card.id ? `${card.activeBg} text-white` : "bg-slate-100 text-slate-400"}`}>
              <card.icon size={18} />
            </div>
            <div>
              <p className="text-[9px] text-slate-500 font-black uppercase leading-none">{card.label}</p>
              <h3 className={`text-xl font-black mt-1 ${activeFilter === card.id ? card.textColor : "text-slate-800"}`}>{card.count}</h3>
            </div>
          </button>
        ))}
      </div>

      {/* TABLE AREA */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden min-h-[400px]">
        {!activeFilter ? (
          <div className="flex flex-col items-center justify-center p-32 text-slate-300">
            <MousePointer2 size={48} className="mb-4 animate-bounce" />
            <p className="font-bold uppercase tracking-widest text-xs text-center">Select a status card above</p>
          </div>
        ) : (
          <div>
            <div className="p-5 border-b flex justify-between items-center bg-slate-50/50">
              <h2 className="font-black text-slate-900 text-sm uppercase tracking-tighter">
                {activeFilter} LIST ({filteredFarmers.length})
              </h2>
              <button onClick={() => setActiveFilter(null)} className="text-[10px] font-black text-slate-400 hover:text-red-600 uppercase tracking-widest">Close ×</button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full table-fixed">
                <thead>
                  <tr className="bg-slate-900 text-slate-300 text-[9px] uppercase font-black tracking-widest border-b border-slate-800">
                    <th className="px-6 py-4 text-center w-[40%]">Farmer Name</th>
                    <th className="px-6 py-4 text-center w-[25%]">RSBSA No.</th>
                    <th className="px-6 py-4 text-center w-[25%]">Municipality</th>
                    <th className="px-6 py-4 text-center w-[10%]">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredFarmers.map((f) => (
                    <tr key={f.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-center font-black text-black text-sm uppercase">{f.fullName}</td>
                      <td className="px-6 py-4 text-center text-slate-900 font-mono text-xs font-black">{f.rsbsaNumber}</td>
                      <td className="px-6 py-4 text-center text-slate-800 font-black text-[11px] uppercase">{f.municipality}</td>
                      <td className="px-6 py-4 text-center">
                        <button 
                          onClick={() => handleDeleteClick(f.id, f.fullName)} 
                          className="p-2 text-red-700 hover:text-white hover:bg-red-700 border border-red-200 hover:border-red-700 rounded-xl transition-all shadow-sm"
                        >
                          <Trash2 size={16} strokeWidth={3} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}