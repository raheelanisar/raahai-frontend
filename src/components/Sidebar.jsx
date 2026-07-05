"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaComments, FaMap, FaUser, FaCog } from "react-icons/fa";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, href: "/dashboard" },
    { name: "AI Chat", icon: <FaComments />, href: "/chat" },
    { name: "Roadmap", icon: <FaMap />, href: "/roadmap" },
    { name: "Portfolio", icon: <FaUser />, href: "/portfolio" },
    { name: "Settings", icon: <FaCog />, href: "/settings" },
  ];

  return (
    <div className="w-64 min-h-screen bg-blue-600 text-white flex flex-col p-5">
      <h1 className="text-2xl font-bold mb-10">RaahAI</h1>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive
                  ? "bg-white text-blue-600 font-semibold"
                  : "text-white/90 hover:bg-blue-500"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}