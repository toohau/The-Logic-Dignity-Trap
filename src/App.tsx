import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, ChevronDown, Copy, Zap } from 'lucide-react';
import { type Lang, translations } from './data/translations';

type DiagramType = 'sufficient' | 'necessary';

const LANGUAGE_OPTIONS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'bm', label: 'BM' },
  { code: 'tw', label: '繁中' },
];

function stripSurroundingQuotes(text: string): string {
  return text.replace(/^["「]|["」]$/g, '');
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeDiagram, setActiveDiagram] = useState<DiagramType>('sufficient');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2500);
  };

  const handleCopy = async (rawScript: string) => {
    const textToCopy = stripSurroundingQuotes(rawScript);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        showToast(t.toastCopied);
        return;
      }
    } catch {
      // Fallback below for restricted iframe contexts
    }

    const tempInput = document.createElement('textarea');
    tempInput.value = textToCopy;
    tempInput.setAttribute('readonly', '');
    tempInput.className = 'fixed -top-96 opacity-0';
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast(t.toastCopied);
    } catch (err) {
      console.error('Copy failed', err);
    } finally {
      document.body.removeChild(tempInput);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-[#F1F5F9] antialiased">
      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed top-6 right-6 z-50 transform transition-all duration-300 pointer-events-none ${
          toastVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
      >
        <div className="bg-emerald-500 text-slate-950 font-semibold px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2">
          <Check className="w-5 h-5" strokeWidth={2.5} />
          <span>{toastMsg}</span>
        </div>
      </div>

      {/* Language Toggle Bar */}
      <div className="fixed top-4 left-4 sm:top-6 sm:left-6 z-40">
        <div
          className="inline-flex bg-slate-900/90 backdrop-blur border border-slate-700 rounded-xl p-1 shadow-xl"
          role="group"
          aria-label="Language selector"
        >
          {LANGUAGE_OPTIONS.map((option) => (
            <button
              key={option.code}
              type="button"
              onClick={() => setLang(option.code)}
              aria-pressed={lang === option.code}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                lang === option.code
                  ? 'bg-sky-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Header Hero Section */}
      <header className="relative border-b border-slate-800/80 bg-gradient-to-b from-slate-900 to-[#0B1120] py-16 px-4 sm:px-6 lg:px-8 pt-24 sm:pt-20">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-6">
            {t.heroBadge}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            {t.heroTitle1 ? <span>{t.heroTitle1} </span> : null}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
              {t.heroTitle2}
            </span>{' '}
            <span>{t.heroTitle3}</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg text-slate-400 leading-relaxed mb-8">
            {t.heroDescParts[0]}
            <strong className="text-slate-200">{t.heroDescParts[1]}</strong>
            {t.heroDescParts[2]}
            <strong className="text-slate-200">{t.heroDescParts[3]}</strong>
            {t.heroDescParts[4]}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#visual-anatomy"
              className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold transition-all shadow-lg shadow-sky-500/20"
            >
              {t.ctaVisual}
            </a>
            <a
              href="#counter-directory"
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold border border-slate-700 transition-all"
            >
              {t.ctaScripts}
            </a>
          </div>
        </div>
      </header>

      {/* Section 1: Two-Stage Trap Overview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
            {t.sec1Title}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">{t.sec1Desc}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative">
          {/* Stage 1 */}
          <div className="glass-panel rounded-2xl p-8 glow-danger relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-rose-400 bg-rose-500/10 px-3 py-1 rounded-lg border border-rose-500/20">
                {t.stage1Badge}
              </span>
              <AlertTriangle className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-3">{t.stage1Title}</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">{t.stage1Desc}</p>
            <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 text-xs font-mono text-rose-300">
              {t.stage1Box}
            </div>
          </div>

          {/* Stage 2 */}
          <div className="glass-panel rounded-2xl p-8 glow-safe relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
                {t.stage2Badge}
              </span>
              <Zap className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-3">{t.stage2Title}</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              {t.stage2DescParts[0]}
              <strong>{t.stage2DescParts[1]}</strong>
              {t.stage2DescParts[2]}
            </p>
            <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 text-xs font-mono text-amber-300">
              {t.stage2Box}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Visual Explainer */}
      <section
        id="visual-anatomy"
        className="bg-slate-900/50 border-y border-slate-800/80 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              {t.sec2Title}
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">{t.sec2Desc}</p>
          </div>

          {/* Toggle Controls */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <button
              type="button"
              onClick={() => setActiveDiagram('sufficient')}
              aria-pressed={activeDiagram === 'sufficient'}
              className={`px-6 py-2.5 rounded-xl font-semibold text-sm border transition-all cursor-pointer ${
                activeDiagram === 'sufficient'
                  ? 'tab-active border-transparent'
                  : 'bg-slate-800 text-slate-300 hover:text-white border-slate-700'
              }`}
            >
              {t.btnSufficient}
            </button>
            <button
              type="button"
              onClick={() => setActiveDiagram('necessary')}
              aria-pressed={activeDiagram === 'necessary'}
              className={`px-6 py-2.5 rounded-xl font-semibold text-sm border transition-all cursor-pointer ${
                activeDiagram === 'necessary'
                  ? 'tab-active border-transparent'
                  : 'bg-slate-800 text-slate-300 hover:text-white border-slate-700'
              }`}
            >
              {t.btnNecessary}
            </button>
          </div>

          {activeDiagram === 'sufficient' ? (
            <div className="glass-panel rounded-2xl p-6 sm:p-10 transition-all">
              <div className="grid lg:grid-cols-2 gap-10 items-center">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-rose-400">
                    {t.suffBadge}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mt-2 mb-4">
                    <span>{t.suffTitle}</span>
                    <br />
                    <span className="text-slate-400 text-lg font-normal">{t.suffSub}</span>
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {t.suffDescParts[0]}
                    <strong>{t.suffDescParts[1]}</strong>
                    {t.suffDescParts[2]}
                    <em>{t.suffDescParts[3]}</em>
                    {t.suffDescParts[4]}
                    <strong>{t.suffDescParts[5]}</strong>
                    {t.suffDescParts[6]}
                  </p>
                  <div className="space-y-4">
                    <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4">
                      <div className="text-xs font-bold text-rose-400 uppercase mb-1">
                        {t.attackLabel}
                      </div>
                      <p className="text-sm text-white italic">{t.suffAttack}</p>
                    </div>
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
                      <div className="text-xs font-bold text-emerald-400 uppercase mb-1">
                        {t.realityLabel}
                      </div>
                      <p className="text-sm text-slate-200">
                        {t.suffRealityParts[0]}
                        <strong>{t.suffRealityParts[1]}</strong>
                        {t.suffRealityParts[2]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Logical Structure Diagram */}
                <div className="bg-slate-950/90 rounded-2xl p-6 border border-slate-800 flex flex-col items-center justify-center">
                  <div className="text-xs text-slate-400 font-mono mb-6 uppercase tracking-wider">
                    {t.diagTitleA}
                  </div>
                  <div className="flex flex-col items-center w-full max-w-sm gap-4">
                    <div className="diagram-node w-full bg-slate-800 border border-slate-600 rounded-xl p-4 text-center">
                      <div className="text-xs text-sky-400 font-mono mb-1">{t.suffNodeALabel}</div>
                      <div className="font-semibold text-white">{t.suffNodeAText}</div>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-8 w-0.5 bg-rose-500" />
                      <span className="bg-rose-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider -my-2 z-10 shadow-lg">
                        {t.suffLeap}
                      </span>
                      <ChevronDown className="w-5 h-5 text-rose-500 mt-1" />
                    </div>
                    <div className="diagram-node w-full bg-rose-950/60 border border-rose-500/60 rounded-xl p-4 text-center">
                      <div className="text-xs text-rose-400 font-mono mb-1">{t.suffNodeBLabel}</div>
                      <div className="font-semibold text-white">{t.suffNodeBText}</div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-800 w-full text-center text-xs text-emerald-400">
                    {t.suffCounter}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-panel rounded-2xl p-6 sm:p-10 transition-all">
              <div className="grid lg:grid-cols-2 gap-10 items-center">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    {t.necBadge}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mt-2 mb-4">
                    <span>{t.necTitle}</span>
                    <br />
                    <span className="text-slate-400 text-lg font-normal">{t.necSub}</span>
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {t.necDescParts[0]}
                    <strong>{t.necDescParts[1]}</strong>
                    {t.necDescParts[2]}
                    <strong>{t.necDescParts[3]}</strong>
                    {t.necDescParts[4]}
                    <strong>{t.necDescParts[5]}</strong>
                    {t.necDescParts[6]}
                  </p>
                  <div className="space-y-4">
                    <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
                      <div className="text-xs font-bold text-amber-400 uppercase mb-1">
                        {t.attackLabel}
                      </div>
                      <p className="text-sm text-white italic">{t.necAttack}</p>
                    </div>
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
                      <div className="text-xs font-bold text-emerald-400 uppercase mb-1">
                        {t.realityLabel}
                      </div>
                      <p className="text-sm text-slate-200">
                        {t.necRealityParts[0]}
                        <strong>{t.necRealityParts[1]}</strong>
                        {t.necRealityParts[2]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Gatekeeping Structure Diagram */}
                <div className="bg-slate-950/90 rounded-2xl p-6 border border-slate-800 flex flex-col items-center justify-center">
                  <div className="text-xs text-slate-400 font-mono mb-6 uppercase tracking-wider">
                    {t.diagTitleB}
                  </div>
                  <div className="flex flex-col items-center w-full max-w-sm gap-4">
                    <div className="diagram-node w-full bg-amber-950/50 border border-amber-500/60 rounded-xl p-4 text-center">
                      <div className="text-xs text-amber-400 font-mono mb-1">{t.necNodeXLabel}</div>
                      <div className="font-semibold text-white">{t.necNodeXText}</div>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-8 w-0.5 bg-amber-500" />
                      <span className="bg-amber-500 text-slate-950 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider -my-2 z-10 shadow-lg">
                        {t.necGate}
                      </span>
                      <ChevronDown className="w-5 h-5 text-amber-500 mt-1" />
                    </div>
                    <div className="diagram-node w-full bg-slate-800 border border-slate-600 rounded-xl p-4 text-center">
                      <div className="text-xs text-emerald-400 font-mono mb-1">{t.necNodeYLabel}</div>
                      <div className="font-semibold text-white">{t.necNodeYText}</div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-800 w-full text-center text-xs text-emerald-400">
                    {t.necCounter}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Tactical Counter-Strategy Directory */}
      <section id="counter-directory" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
              {t.sec3Title}
            </h2>
            <p className="text-slate-400 text-sm">{t.sec3Desc}</p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-300">
              {t.sec3Badge}
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.moves.map((move) => (
            <div
              key={move.id}
              className={`glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-sky-500/50 transition-all ${
                move.featured ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded ${
                      move.featured
                        ? 'text-emerald-400 bg-emerald-500/10'
                        : 'text-sky-400 bg-sky-500/10'
                    }`}
                  >
                    {move.badge}
                  </span>
                  <span className="text-xs text-slate-500">{move.tag}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{move.title}</h3>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">{move.description}</p>
                <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 italic mb-5">
                  {move.script}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(move.script)}
                className={`w-full py-2.5 rounded-xl font-semibold text-xs border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  move.featured
                    ? 'bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 border-emerald-500/30 hover:border-emerald-400'
                    : 'bg-slate-800 hover:bg-sky-500 hover:text-slate-950 text-sky-400 border-slate-700 hover:border-sky-400'
                }`}
              >
                <Copy className="w-4 h-4" />
                <span>{t.copyBtn}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Holiday Survival Guide */}
      <section
        id="holiday-guide"
        className="bg-slate-900/40 border-t border-slate-800/80 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-4">
              {t.holBadge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              {t.sec4Title}
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm">{t.sec4Desc}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {t.holidayCases.map((item) => (
              <div
                key={item.id}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between border-amber-500/20 hover:border-amber-500/50 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded">
                      {item.badge}
                    </span>
                    <span className="text-[11px] text-rose-400 font-semibold">{item.tag}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-rose-300 italic bg-rose-500/10 border border-rose-500/20 rounded-lg p-3 mb-3">
                    {item.attack}
                  </p>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">{item.why}</p>
                  <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 italic mb-5">
                    {item.script}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(item.script)}
                  className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-semibold text-xs border border-amber-500/30 hover:border-amber-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  <span>{t.copyBtn}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Top 3 Universal Fallacy Attacks */}
      <section
        id="top-fallacies"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-800/80"
      >
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-rose-500/10 text-rose-400 border border-rose-500/20 mb-4">
            {t.falBadge}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
            {t.sec5Title}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm">{t.sec5Desc}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {t.fallacies.map((fallacy) => (
            <div
              key={fallacy.id}
              className="glass-panel rounded-2xl p-6 flex flex-col justify-between border-rose-500/20 hover:border-rose-500/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded">
                    {fallacy.badge}
                  </span>
                  <span className="text-[11px] text-slate-400 font-semibold">{fallacy.tag}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{fallacy.title}</h3>
                <p className="text-xs text-sky-300 bg-sky-500/10 border border-sky-500/20 rounded-lg p-3 mb-3">
                  <strong>{fallacy.seenLabel}</strong> {fallacy.seenIn}
                </p>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">{fallacy.why}</p>
                <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 italic mb-5">
                  {fallacy.script}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(fallacy.script)}
                className="w-full py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500 hover:text-slate-950 text-rose-400 font-semibold text-xs border border-rose-500/30 hover:border-rose-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>{t.copyBtn}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-10 text-center text-slate-500 text-xs">
        <p>
          {t.footerBefore}
          <strong className="text-slate-400">{t.footerStrong}</strong>
          {t.footerAfter}
        </p>
      </footer>
    </div>
  );
}
