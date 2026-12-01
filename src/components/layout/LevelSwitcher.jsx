/**
 * src/components/layout/LevelSwitcher.jsx
 *
 * Fast Target CEFR Level Switcher dropdown (A1 to B2) for Navbar.
 * Allows learners to freely choose the CEFR level they want to learn (A1, A2, B1, B2)
 * from anywhere in the app, immediately unlocking and opening that level.
 */

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Compass } from "lucide-react";
import { useProgress } from "../../context/ProgressContext";

export const CEFR_LEVEL_OPTIONS = [
  {
    id: "A1",
    label: "Beginner",
    desc: "Foundations & everyday survival",
    badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
  },
  {
    id: "A2",
    label: "Elementary",
    desc: "Routine, travel & conversations",
    badgeClass: "bg-sky-500/20 text-sky-300 border-sky-500/30"
  },
  {
    id: "B1",
    label: "Intermediate",
    desc: "Work, opinions & independent fluency",
    badgeClass: "bg-amber-500/20 text-amber-300 border-amber-500/30"
  },
  {
    id: "B2",
    label: "Upper Intermediate",
    desc: "Complex debate & academic fluency",
    badgeClass: "bg-purple-500/20 text-purple-300 border-purple-500/30"
  }
];

export function LevelSwitcher({ onLevelSelected }) {
  const { activeLevel, selectLearningLevel } = useProgress();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const currentOpt =
    CEFR_LEVEL_OPTIONS.find((opt) => opt.id === activeLevel) || CEFR_LEVEL_OPTIONS[0];

  const handleSelect = (levelId) => {
    selectLearningLevel(levelId);
    setIsOpen(false);
    if (onLevelSelected) onLevelSelected(levelId);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        data-testid="level-switcher-btn"
        onClick={() => setIsOpen((prev) => !prev)}
        title="Choose the CEFR level you want to learn (A1 to B2)"
        aria-label="Choose CEFR learning level"
        className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 text-white font-bold text-xs transition-all hover:scale-105 active:scale-95 shadow-sm"
      >
        <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span className="hidden md:inline text-slate-300 font-semibold">Level</span>
        <span className={`px-1.5 py-0.2 rounded-md font-black font-mono text-[11px] border ${currentOpt.badgeClass}`}>
          {currentOpt.id}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          data-testid="level-switcher-menu"
          className="absolute right-0 mt-2 w-64 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="px-3 py-2 border-b border-slate-800 text-[11px] font-bold text-slate-400 flex items-center justify-between">
            <span className="uppercase tracking-wider">Target CEFR Level</span>
            <span className="text-[10px] text-amber-400 font-normal">A1 – B2</span>
          </div>

          <div className="py-1 space-y-1">
            {CEFR_LEVEL_OPTIONS.map((opt) => {
              const isSelected = opt.id === currentOpt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  data-testid={`level-option-${opt.id}`}
                  onClick={() => handleSelect(opt.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                    isSelected
                      ? "bg-slate-800 text-amber-400 font-extrabold border border-slate-700"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-left">
                    <span
                      className={`px-2 py-0.5 rounded-lg font-black text-xs border ${opt.badgeClass}`}
                    >
                      {opt.id}
                    </span>
                    <div>
                      <div className="font-bold">{opt.label}</div>
                      <div className="text-[10px] text-slate-400 font-normal">
                        {opt.desc}
                      </div>
                    </div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-amber-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
