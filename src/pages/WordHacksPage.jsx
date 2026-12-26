import React, { useState, useMemo, useEffect } from "react";
import {
  Sparkles,
  Search,
  ArrowRight,
  Volume2,
  Wand2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen
} from "lucide-react";
import { useProgress } from "../context/ProgressContext";
import { AudioButton } from "../components/common/AudioButton";
import {
  getWordHacksByLanguage,
  buildWordHacksQuiz
} from "../data/multilingual/wordHacksCatalog";

const GENDER_BADGE_STYLES = {
  die: "bg-rose-500/15 text-rose-400 border-rose-500/30",
  der: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  das: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  la: "bg-rose-500/15 text-rose-400 border-rose-500/30",
  el: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  adjective: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  noun: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30"
};

function getGenderBadgeClass(label) {
  const key = (label || "").toLowerCase().trim();
  return (
    GENDER_BADGE_STYLES[key] ||
    "bg-slate-800 text-slate-300 border-slate-700"
  );
}

export function WordHacksPage() {
  const { activeTargetLanguage, activeCurriculum } = useProgress();
  const langCode = activeTargetLanguage || "de";
  const pack = useMemo(() => getWordHacksByLanguage(langCode), [langCode]);
  const quizItems = useMemo(() => buildWordHacksQuiz(langCode), [langCode]);

  const [activeTab, setActiveTab] = useState("endings"); // "endings" | "shifts" | "quiz" | "traps"
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRuleId, setSelectedRuleId] = useState("all");

  // Interactive Quiz State
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(0);

  useEffect(() => {
    setSelectedRuleId("all");
    setSearchQuery("");
    setQuizIndex(0);
    setSelectedAnswer(null);
    setQuizScore(0);
    setQuizAnswered(0);
  }, [langCode]);

  const q = searchQuery.toLowerCase().trim();

  const filteredEndings = useMemo(() => {
    return pack.endings
      .filter((r) => selectedRuleId === "all" || r.id === selectedRuleId)
      .map((rule) => {
        if (!q) return rule;
        const ruleMatches =
          rule.englishEnding.toLowerCase().includes(q) ||
          rule.targetEnding.toLowerCase().includes(q) ||
          rule.summary.toLowerCase().includes(q);
        const matchingExamples = rule.examples.filter(
          (ex) =>
            ex.en.toLowerCase().includes(q) ||
            ex.target.toLowerCase().includes(q) ||
            (ex.note && ex.note.toLowerCase().includes(q))
        );
        if (ruleMatches) return rule;
        if (matchingExamples.length > 0) {
          return { ...rule, examples: matchingExamples };
        }
        return null;
      })
      .filter(Boolean);
  }, [pack.endings, selectedRuleId, q]);

  const filteredShifts = useMemo(() => {
    return pack.soundShifts
      .filter((s) => selectedRuleId === "all" || s.id === selectedRuleId)
      .map((shift) => {
        if (!q) return shift;
        const shiftMatches =
          shift.englishSound.toLowerCase().includes(q) ||
          shift.targetSound.toLowerCase().includes(q) ||
          shift.ruleName.toLowerCase().includes(q);
        const matchingExamples = shift.examples.filter(
          (ex) =>
            ex.en.toLowerCase().includes(q) ||
            ex.target.toLowerCase().includes(q) ||
            (ex.note && ex.note.toLowerCase().includes(q))
        );
        if (shiftMatches) return shift;
        if (matchingExamples.length > 0) {
          return { ...shift, examples: matchingExamples };
        }
        return null;
      })
      .filter(Boolean);
  }, [pack.soundShifts, selectedRuleId, q]);

  const totalEndingExamples = useMemo(
    () => pack.endings.reduce((sum, r) => sum + r.examples.length, 0),
    [pack.endings]
  );

  const totalShiftExamples = useMemo(
    () => pack.soundShifts.reduce((sum, s) => sum + s.examples.length, 0),
    [pack.soundShifts]
  );

  const currentQuestion = quizItems[quizIndex % (quizItems.length || 1)];

  const handleSelectQuizOption = (option) => {
    if (selectedAnswer !== null || !currentQuestion) return;
    setSelectedAnswer(option);
    setQuizAnswered((n) => n + 1);
    if (option === currentQuestion.correctTarget) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setQuizIndex((prev) => (prev + 1) % (quizItems.length || 1));
  };

  const handleResetQuiz = () => {
    setQuizIndex(0);
    setSelectedAnswer(null);
    setQuizScore(0);
    setQuizAnswered(0);
  };

  const tabs = [
    {
      id: "endings",
      label: `Word Endings (${pack.endings.length})`,
      icon: Sparkles
    },
    {
      id: "shifts",
      label: `Sound Shifts (${pack.soundShifts.length})`,
      icon: Volume2
    },
    {
      id: "quiz",
      label: "Pattern Quiz",
      icon: Wand2
    },
    {
      id: "traps",
      label: `False Friends (${pack.falseFriends.length})`,
      icon: AlertTriangle
    }
  ];

  return (
    <div className="max-w-5xl mx-auto py-4 px-3 sm:px-6 space-y-6">
      {/* Hero Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-amber-500/15 via-slate-900 to-indigo-500/15 border border-amber-500/30 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Shortcut Method • {activeCurriculum?.languageName || pack.languageName}</span>
          </span>
          <span className="text-xs font-bold text-slate-400">
            {totalEndingExamples + totalShiftExamples}+ ready-to-use cognates
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          {pack.heroTitle}
        </h1>
        <p className="text-sm text-slate-300 mt-1.5 max-w-3xl leading-relaxed">
          {pack.heroSubtitle}
        </p>

        {/* Quick-glance Pattern Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mt-4">
          {pack.endings.slice(0, 5).map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                setActiveTab("endings");
                setSelectedRuleId(r.id);
              }}
              className="p-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 text-left transition-all"
            >
              <div className="flex items-center justify-between gap-1 text-xs font-extrabold">
                <span className="text-slate-300 truncate">{r.englishEnding}</span>
                <ArrowRight className="w-3 h-3 text-amber-400 shrink-0" />
                <span className="text-amber-400 truncate">{r.targetEnding}</span>
              </div>
              <div className="mt-1 flex items-center justify-between gap-1">
                <span className="text-[11px] text-slate-400 truncate">
                  {r.examples[0]?.target}
                </span>
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${getGenderBadgeClass(
                    r.gender
                  )}`}
                >
                  {r.gender}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedRuleId("all");
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all ${
                isActive
                  ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20"
                  : "bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search & Pattern Filter Bar (for Endings & Sound Shifts) */}
      {(activeTab === "endings" || activeTab === "shifts") && (
        <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search English word, target word, or pattern (e.g., University, -ität, Apple, th → d)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedRuleId("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedRuleId === "all"
                  ? "bg-amber-500 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              All Patterns
            </button>
            {(activeTab === "endings" ? pack.endings : pack.soundShifts).map((item) => {
              const label =
                activeTab === "endings"
                  ? `${item.englishEnding} → ${item.targetEnding}`
                  : `${item.englishSound} → ${item.targetSound}`;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedRuleId(item.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedRuleId === item.id
                      ? "bg-amber-500 text-slate-950"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 1: WORD ENDINGS */}
      {activeTab === "endings" && (
        <div className="space-y-5">
          {/* Quick Reference Summary Table */}
          {selectedRuleId === "all" && !q && (
            <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 overflow-x-auto">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-black uppercase tracking-wider text-slate-200">
                  Word Endings Cheat Sheet
                </h2>
              </div>
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-4 font-bold">English → {pack.languageName}</th>
                    <th className="py-2 pr-4 font-bold">Examples</th>
                    <th className="py-2 font-bold">Gender / Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {pack.endings.map((rule) => (
                    <tr
                      key={rule.id}
                      onClick={() => setSelectedRuleId(rule.id)}
                      className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                    >
                      <td className="py-2.5 pr-4 font-extrabold text-amber-300 whitespace-nowrap">
                        {rule.englishEnding} → {rule.targetEnding}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-200">
                        {rule.examples
                          .slice(0, 3)
                          .map((ex) => ex.target)
                          .join(", ")}
                      </td>
                      <td className="py-2.5">
                        <span
                          className={`inline-block text-[11px] font-extrabold px-2 py-0.5 rounded-lg border ${getGenderBadgeClass(
                            rule.gender
                          )}`}
                        >
                          {rule.gender}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {filteredEndings.length === 0 ? (
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center text-slate-400 text-sm">
              No word-ending examples match &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            filteredEndings.map((rule) => (
              <section
                key={rule.id}
                className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-lg sm:text-xl font-black text-white">
                        {rule.englishEnding}
                      </span>
                      <ArrowRight className="w-5 h-5 text-amber-400" />
                      <span className="text-lg sm:text-xl font-black text-amber-400">
                        {rule.targetEnding}
                      </span>
                      <span
                        className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${getGenderBadgeClass(
                          rule.gender
                        )}`}
                      >
                        {rule.gender}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                      {rule.summary}
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-slate-800 text-slate-300">
                    {rule.examples.length} examples
                  </span>
                </div>

                {rule.pronunciationTip && (
                  <div className="px-3.5 py-2.5 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 text-xs text-indigo-200 flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>
                      <strong className="text-indigo-300">Pronunciation:</strong>{" "}
                      {rule.pronunciationTip}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {rule.examples.map((ex, idx) => (
                    <div
                      key={`${rule.id}-${idx}`}
                      className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-slate-800/60 border border-slate-700/70 hover:border-amber-500/40 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-slate-400 truncate">
                          {ex.en}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                          {ex.article && (
                            <span
                              className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md border ${getGenderBadgeClass(
                                ex.article
                              )}`}
                            >
                              {ex.article}
                            </span>
                          )}
                          <span className="text-sm font-extrabold text-white truncate">
                            {ex.target}
                          </span>
                        </div>
                        {ex.note && (
                          <div className="text-[10px] text-amber-300/90 mt-0.5">
                            {ex.note}
                          </div>
                        )}
                      </div>
                      <AudioButton
                        text={ex.article ? `${ex.article} ${ex.target}` : ex.target}
                        size="sm"
                        label={`Listen to ${ex.target}`}
                      />
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      )}

      {/* TAB 2: SOUND SHIFTS */}
      {activeTab === "shifts" && (
        <div className="space-y-5">
          {selectedRuleId === "all" && !q && (
            <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 overflow-x-auto">
              <div className="flex items-center gap-2 mb-3">
                <Volume2 className="w-4 h-4 text-emerald-400" />
                <h2 className="text-sm font-black uppercase tracking-wider text-slate-200">
                  Consonant Sound Shifts Overview
                </h2>
              </div>
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-4 font-bold">English → {pack.languageName}</th>
                    <th className="py-2 font-bold">Sample Cognates</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {pack.soundShifts.map((shift) => (
                    <tr
                      key={shift.id}
                      onClick={() => setSelectedRuleId(shift.id)}
                      className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                    >
                      <td className="py-2.5 pr-4 font-extrabold text-emerald-400 whitespace-nowrap">
                        {shift.englishSound} → {shift.targetSound}
                      </td>
                      <td className="py-2.5 text-slate-200">
                        {shift.examples
                          .slice(0, 3)
                          .map((ex) => `${ex.en} → ${ex.target}`)
                          .join(" • ")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {filteredShifts.length === 0 ? (
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center text-slate-400 text-sm">
              No sound-shift examples match &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            filteredShifts.map((shift) => (
              <section
                key={shift.id}
                className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-xl bg-slate-800 text-white font-black text-base">
                        {shift.englishSound}
                      </span>
                      <ArrowRight className="w-5 h-5 text-emerald-400" />
                      <span className="px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-black text-base">
                        {shift.targetSound}
                      </span>
                      <span className="text-sm font-bold text-slate-200">
                        {shift.ruleName}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2">
                      {shift.summary}
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-slate-800 text-slate-300">
                    {shift.examples.length} examples
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {shift.examples.map((ex, idx) => (
                    <div
                      key={`${shift.id}-${idx}`}
                      className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-slate-800/60 border border-slate-700/70 hover:border-emerald-500/40 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="text-slate-400 font-semibold">{ex.en}</span>
                          <ArrowRight className="w-3 h-3 text-emerald-400 shrink-0" />
                          {ex.article && (
                            <span
                              className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md border ${getGenderBadgeClass(
                                ex.article
                              )}`}
                            >
                              {ex.article}
                            </span>
                          )}
                          <span className="text-sm font-extrabold text-white truncate">
                            {ex.target}
                          </span>
                        </div>
                        {ex.note && (
                          <div className="text-[10px] text-emerald-300/90 mt-1">
                            {ex.note}
                          </div>
                        )}
                      </div>
                      <AudioButton
                        text={ex.article ? `${ex.article} ${ex.target}` : ex.target}
                        size="sm"
                        label={`Listen to ${ex.target}`}
                      />
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      )}

      {/* TAB 3: PATTERN QUIZ */}
      {activeTab === "quiz" && currentQuestion && (
        <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                {currentQuestion.category} • Pattern Drill
              </span>
              <h2 className="text-lg font-black text-white mt-0.5">
                Decode the {pack.languageName} word from English
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl bg-slate-800 text-xs font-extrabold text-slate-200">
                Score: {quizScore}/{quizAnswered}
              </span>
              <button
                type="button"
                onClick={handleResetQuiz}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                title="Reset quiz score"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700 space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-xs font-bold text-amber-300">
              <span>Pattern: {currentQuestion.ruleLabel}</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white pt-1">
              {currentQuestion.promptEn}
            </div>
            <p className="text-xs text-slate-400">{currentQuestion.hint}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedAnswer === opt;
              const isCorrect = opt === currentQuestion.correctTarget;
              let btnClass =
                "bg-slate-800 border-slate-700 text-white hover:border-amber-500/60";
              if (selectedAnswer !== null) {
                if (isCorrect) {
                  btnClass =
                    "bg-emerald-500/20 border-emerald-500 text-emerald-200";
                } else if (isSelected) {
                  btnClass = "bg-rose-500/20 border-rose-500 text-rose-200";
                } else {
                  btnClass = "bg-slate-800/40 border-slate-800 text-slate-500";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selectedAnswer !== null}
                  onClick={() => handleSelectQuizOption(opt)}
                  className={`flex items-center justify-between p-4 rounded-2xl border text-left font-extrabold text-sm sm:text-base transition-all ${btnClass}`}
                >
                  <span>{opt}</span>
                  {selectedAnswer !== null && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                  {selectedAnswer !== null && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedAnswer !== null && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
              <div className="flex items-center gap-3">
                <AudioButton
                  text={
                    currentQuestion.article &&
                    ["der", "die", "das", "el", "la", "l'"].includes(
                      currentQuestion.article
                    )
                      ? `${currentQuestion.article} ${currentQuestion.correctTarget}`
                      : currentQuestion.correctTarget
                  }
                  size="md"
                />
                <div className="text-xs sm:text-sm text-slate-200">
                  <strong>
                    {currentQuestion.article ? `${currentQuestion.article} ` : ""}
                    {currentQuestion.correctTarget}
                  </strong>{" "}
                  — follows <span className="text-amber-300">{currentQuestion.ruleLabel}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm"
              >
                <span>Next Word</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: FALSE FRIENDS */}
      {activeTab === "traps" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pack.falseFriends.map((trap, idx) => (
            <div
              key={`${trap.word}-${idx}`}
              className="p-5 rounded-3xl bg-slate-900 border border-rose-500/30 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {trap.article && (
                    <span
                      className={`text-xs font-extrabold px-2 py-0.5 rounded-lg border ${getGenderBadgeClass(
                        trap.article
                      )}`}
                    >
                      {trap.article}
                    </span>
                  )}
                  <span className="text-lg font-black text-white">{trap.word}</span>
                </div>
                <AudioButton
                  text={trap.article ? `${trap.article} ${trap.word}` : trap.word}
                  size="sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/20">
                  <div className="text-rose-400 font-bold uppercase text-[10px]">
                    Looks like
                  </div>
                  <div className="text-slate-200 font-semibold mt-0.5">
                    {trap.looksLike}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20">
                  <div className="text-emerald-400 font-bold uppercase text-[10px]">
                    Actually means
                  </div>
                  <div className="text-slate-100 font-bold mt-0.5">
                    {trap.actualMeaning}
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-300">
                <strong className="text-amber-300">Instead use:</strong> {trap.realTarget}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{trap.tip}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
