"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, LayoutDashboard, User } from "lucide-react";

export default function DashboardNav() {
  const pathname = usePathname();
  const isResident = pathname === "/dashboard/resident";

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-bleu-roi">
          <Building2 className="h-7 w-7" />
          <span className="font-bold text-lg">SyndicPro Maroc</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/dashboard"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              !isResident ? "text-bleu-roi bg-bleu-roi/10" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span className="hidden sm:inline">Syndic</span>
          </Link>
          <Link
            href="/dashboard/resident"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isResident ? "text-bleu-roi bg-bleu-roi/10" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Résident</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
