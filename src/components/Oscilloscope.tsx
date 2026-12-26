import { useEffect, useRef, useState } from 'react';

const HARMONICS = [1, 3, 5, 7];
const PERIOD = 1 / 40;

export default function Oscilloscope() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(HARMONICS);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const { width, height } = canvas;
    ctx.fillStyle = '#0d090c';
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = '#39232d';
    ctx.lineWidth = 1;
    const divisions = 8;
    for (let i = 1; i < divisions; i++) {
      const x = i * width / divisions;
      const y = i * height / divisions;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const scale = height * 0.31;
    const middle = height / 2;
    ctx.strokeStyle = '#a49aa2';
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(0, middle - scale);
    for (let halfCycle = 1; halfCycle <= 4; halfCycle++) {
      const x = halfCycle * width / 4;
      ctx.lineTo(x, middle + (halfCycle % 2 ? -scale : scale));
      if (halfCycle < 4) ctx.lineTo(x, middle + (halfCycle % 2 ? scale : -scale));
    }
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.strokeStyle = '#ff6383';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= width; x++) {
      const time = (x / width) * 2 * PERIOD;
      const angle = (2 * Math.PI * time) / PERIOD;
      const voltage = (4 / Math.PI) * active.reduce(
        (sum, harmonic) => sum + Math.sin(harmonic * angle) / harmonic, 0
      );
      const y = middle - scale * voltage;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }, [active]);

  return (
    <figure className="border border-primary/30 bg-black px-3 py-2 text-[11px] leading-relaxed">
      <figcaption className="text-primary mb-2">Oscilloscope · 40 Hz Fourier demo</figcaption>
      <canvas
        ref={canvasRef}
        width={640}
        height={208}
        role="img"
        aria-label={`Two periods of a 40 Hz square wave and its reconstruction. Enabled harmonics: ${active.join(', ') || 'none'}.`}
        className="block w-full h-auto border border-zinc-700"
      />
      <div className="flex justify-between text-zinc-400">
        <span>0 ms</span><span>25 ms</span><span>50 ms</span>
      </div>
      <fieldset className="mt-1">
        <legend className="text-zinc-400">Harmonics</legend>
        <div className="flex flex-wrap gap-x-3">
          {HARMONICS.map(harmonic => (
            <label key={harmonic} className="inline-flex items-center gap-1.5 min-h-9 text-zinc-200">
              <input
                type="checkbox"
                checked={active.includes(harmonic)}
                onChange={() => setActive(current => current.includes(harmonic)
                  ? current.filter(value => value !== harmonic)
                  : [...current, harmonic].sort((a, b) => a - b))}
                className="accent-primary"
              />
              {harmonic}×
            </label>
          ))}
        </div>
      </fieldset>
      <p className="text-zinc-400">Dashed gray: ideal square wave. Red: selected sine components.</p>
    </figure>
  );
}
