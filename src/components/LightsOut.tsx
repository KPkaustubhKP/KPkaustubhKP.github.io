import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const LAMP_COUNT = 5;

export default function LightsOut() {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState(0);
  const launched = reducedMotion || phase > LAMP_COUNT;

  useEffect(() => {
    if (launched) return;
    const timer = window.setTimeout(() => setPhase(current => current + 1), phase === LAMP_COUNT ? 720 : 330);
    return () => window.clearTimeout(timer);
  }, [launched, phase]);

  return (
    <div className="max-w-xs border border-primary/30 bg-black px-3 py-2.5 text-[11px]">
      <p className="text-primary mb-2">Starting grid</p>
      <div aria-hidden="true" className="flex gap-2">
        {Array.from({ length: LAMP_COUNT }, (_, index) => (
          <span
            key={index}
            data-lit={!launched && index < phase ? 'true' : 'false'}
            className="h-4 w-4 rounded-full border border-[#693340] bg-[#22151b] data-[lit=true]:border-[#ff7888] data-[lit=true]:bg-[#f14360]"
          />
        ))}
      </div>
      <p className="min-h-5 mt-2 text-zinc-300 flex items-center gap-2" role="status">
        {launched && (
          <>
            <span aria-hidden="true" className="w-3 h-3" style={{ background: 'conic-gradient(#e7e2e4 25%, #251a20 0 50%, #e7e2e4 0 75%, #251a20 0) 0 0 / 6px 6px' }} />
            Lights out.
          </>
        )}
      </p>
    </div>
  );
}
