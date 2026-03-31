"use client"; // Mahalaga ito para gumana ang usePathname

import "./globals.css";
import Link from "next/link"; 
import { usePathname } from "next/navigation"; // Import para sa routing check
import { 
  LayoutDashboard, 
  UserPlus 
} from "lucide-react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname(); // Kukunin natin kung anong page ang naka-open

  // Dito natin itatakda kung kailan itatago ang sidebar
  const isLoginPage = pathname === "/login";

  return (
    <html lang="en">
      {/* Force Arial sa buong body */}
      <body className="flex h-screen bg-gray-50 text-slate-900 overflow-hidden" style={{ fontFamily: 'Arial, sans-serif' }}>
        
        {/* SIDEBAR - Lalabas lang ito kung HINDI login page */}
        {!isLoginPage && (
          <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col shadow-xl shrink-0 border-r border-slate-800">
            
            {/* Logo Section - Inalis ang italic para hindi tabingi */}
            <div className="mb-10 px-2">
              <h2 className="text-xl font-black text-green-400 tracking-tighter uppercase">
                Farmer-Track
              </h2>
              <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Admin Portal</p>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-2 flex-1">
              <Link 
                href="/dashboard" 
                className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 font-bold group ${
                  pathname === "/dashboard" ? "bg-slate-800 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <LayoutDashboard size={20} className={`${pathname === "/dashboard" ? "text-green-400" : "text-slate-400 group-hover:text-green-400"} transition-colors`} />
                Dashboard
              </Link>

              <Link 
                href="/encode" 
                className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 font-bold group ${
                  pathname === "/encode" ? "bg-slate-800 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <UserPlus size={20} className={`${pathname === "/encode" ? "text-green-400" : "text-slate-400 group-hover:text-green-400"} transition-colors`} />
                Encode Farmer
              </Link>
            </nav>

            {/* System Status Indicator */}
            <div className="mt-auto pt-6 border-t border-slate-800">
              <div className="bg-slate-800/50 p-3 rounded-2xl flex items-center gap-3">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </div>
                <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">
                  System Active
                </span>
              </div>
            </div>
          </aside>
        )}

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-auto bg-white relative">
          <div className="min-h-full">
            {children}
          </div>
        </main>

      </body>
    </html>
  );
}