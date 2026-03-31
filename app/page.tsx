"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    // Pagkabukas ng localhost:3000, didiretso agad sa /login
    router.push("/login");
  }, [router]);

  return (
    <div className="h-screen flex items-center justify-center bg-slate-50">
      {/* Short loading state habang nagre-redirect */}
      <div className="animate-pulse font-black text-slate-400 uppercase tracking-widest text-xs">
        Redirecting to Login...
      </div>
    </div>
  );
}