"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "📊" },
  { label: "Notebooks", href: "/notebooks", icon: "📓" },
  { label: "Add Words", href: "/input", icon: "✏️" },
  { label: "My Cards", href: "/flashcards", icon: "🗃️" },
  { label: "Study", href: "/study", icon: "📖" },
  { label: "Quiz", href: "/quiz", icon: "🧪" },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-[260px] min-h-screen bg-[#111] border-r border-[#222] fixed left-0 top-0 z-40">
        {/* Logo */}
        <Link href="/" className="px-6 py-6 mb-2">
          <span className="text-lg font-bold text-white tracking-[-0.5px]">Vocara</span>
        </Link>

        {/* Nav */}
        <nav className="flex flex-col gap-0.5 px-3 flex-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-medium transition-colors ${
                  isActive
                    ? "bg-white/[0.06] text-white"
                    : "text-[#999] hover:text-white hover:bg-white/[0.03]"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Settings */}
        <div className="px-3 pb-4">
          <Link
            href="/settings"
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-medium transition-colors ${
              pathname === "/settings"
                ? "bg-white/[0.06] text-white"
                : "text-[#999] hover:text-white hover:bg-white/[0.03]"
            }`}
          >
            <span className="text-base">⚙️</span>
            Settings
          </Link>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#111] border-t border-[#222]">
        <div className="flex items-center justify-around py-2">
          {navItems.slice(0, 5).map((item) => {
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 text-xs transition-colors ${
                  isActive ? "text-white" : "text-[#666]"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-[10px]">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
