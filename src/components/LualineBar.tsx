import React, { useState, useEffect } from 'react';

const sectors = ['about', 'work', 'journey'] as const;
const sections = ['hero', ...sectors, 'contact'] as const;

const LualineBar: React.FC = () => {
  const [scrollPct, setScrollPct] = useState(0);
  const [section, setSection] = useState<(typeof sections)[number]>('hero');
  const activeSector = sections.indexOf(section) - 1;

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const pct = Math.round((window.scrollY / (el.scrollHeight - el.clientHeight)) * 100) || 0;
      setScrollPct(pct);
      // Determine current section
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight / 2) {
          setSection(id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[200] h-6 flex items-center justify-between px-3 bg-[#0a0a0a] border-t border-zinc-900"
      style={{ fontSize: '10px', fontFamily: "'JetBrains Mono', monospace" }}
    >
      <div className="flex items-center gap-3">
        <span className="px-2 py-0.5 bg-primary text-black uppercase tracking-widest font-bold text-[9px]">
          NORMAL
        </span>
        <span className="text-zinc-500 tracking-wider hidden sm:block">~/portfolio/KP.v</span>
        <span className="hidden md:block text-zinc-700">·</span>
        <span className="hidden md:block text-zinc-600">{section}</span>
      </div>
      <div className="flex items-center gap-3 text-zinc-600">
        <span className="hidden md:block">UTF-8</span>
        <span className="hidden md:block">·</span>
        <span className="hidden md:block">React 19</span>
        <div role="group" aria-label="Page sectors" className="flex items-center gap-1">
          {sectors.map((sector, index) => (
            <span
              key={sector}
              aria-current={index === activeSector ? 'step' : undefined}
              aria-label={`Sector ${index + 1}: ${sector}`}
              title={`Sector ${index + 1} · ${sector}`}
              className={`h-[3px] w-[13px] sm:w-5 ${index === activeSector ? 'bg-[#fa7890]' : index < activeSector ? 'bg-[#a83350]' : 'bg-[#3c2f37]'}`}
            />
          ))}
        </div>
        <span>·</span>
        <span>{scrollPct}%</span>
      </div>
    </div>
  );
};

export default LualineBar;
