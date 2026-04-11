"use client";

import React, { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  X,
  BarChart3,
  BookOpen,
  Trophy,
  Sparkles,
} from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  description: string;
}

const navItems: NavItem[] = [
  {
    id: "stats",
    label: "Dashboard Stats",
    href: "/dashboard",
    icon: <BarChart3 size={20} />,
    description: "Streaks, courses & certificates",
  },
  {
    id: "courses",
    label: "Course Progress",
    href: "/dashboard/courses",
    icon: <BookOpen size={20} />,
    description: "Your active learning paths",
  },
  {
    id: "achievements",
    label: "Achievements",
    href: "/dashboard/achievements",
    icon: <Trophy size={20} />,
    description: "Badges & gamification",
  },
  {
    id: "recommended",
    label: "Recommended",
    href: "/dashboard/recommended",
    icon: <Sparkles size={20} />,
    description: "Courses picked for you",
  },
];

interface DashboardSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DashboardSidebar({ isOpen, onClose }: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  // Close on Escape
  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const navigateTo = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 z-40
          bg-black/50 backdrop-blur-sm
          transition-opacity duration-300
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      />

      {/* Sidebar Panel */}
      <div
        ref={sidebarRef}
        className={`
          fixed top-0 left-0 z-50
          h-full w-80
          bg-[#0f1117]/95 backdrop-blur-xl
          border-r border-white/10
          shadow-2xl shadow-black/50
          transition-transform duration-300 ease-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Sidebar Header */}
        <div className="px-6 py-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-primary/25">
                S
              </div>
              <div>
                <h2 className="text-base font-bold text-white tracking-tight">SkillUp</h2>
                <p className="text-[11px] text-white/40 font-medium">Dashboard Navigation</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/50 hover:text-white"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="px-3 py-4 space-y-1">
          <p className="px-3 pb-2 text-[11px] font-semibold text-white/30 uppercase tracking-widest">
            Sections
          </p>
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <button
                key={item.id}
                onClick={() => navigateTo(item.href)}
                className={`
                  w-full flex items-center gap-3 px-3 py-3 rounded-xl
                  text-left transition-all duration-200
                  group/item
                  ${
                    isActive
                      ? "bg-primary/15 text-primary border border-primary/20"
                      : "text-white/60 hover:bg-white/5 hover:text-white border border-transparent"
                  }
                `}
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div
                  className={`
                    w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-primary/20 text-primary shadow-lg shadow-primary/10"
                        : "bg-white/5 text-white/50 group-hover/item:bg-white/10 group-hover/item:text-white/80"
                    }
                  `}
                >
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">{item.label}</p>
                  <p
                    className={`text-[11px] truncate mt-0.5 ${
                      isActive ? "text-primary/60" : "text-white/30"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary animate-pulse flex-shrink-0" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
    </>
  );
}
