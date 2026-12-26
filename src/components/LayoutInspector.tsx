import { useState } from 'react';
import otaCloseup from '../data/ldo-ota-closeup.webp';

const regions: { name: string; x: number; y: number; detail: string; closeup?: string }[] = [
  { name: 'PMOS pass transistor', x: 0.50, y: 0.084, detail: 'The topmost MOSFET is the PMOS pass transistor. The feedback loop adjusts its gate to regulate the output.' },
  { name: 'BGR BJT array', x: 0.477, y: 0.787, detail: 'The repeated cells in the lower array are BJTs used in the bandgap reference (BGR).' },
  { name: 'Poly resistors', x: 0.335, y: 0.364, detail: 'The beige banks are polysilicon resistors. This marker points to the large bank on the left.' },
  { name: 'Mirrored OTAs', x: 0.570, y: 0.315, detail: 'Two OTAs are placed as mirror images for differential signal pairing.', closeup: otaCloseup },
];

const fit = (coordinate: number, zoom: number) => Math.min(0, Math.max(1 - zoom, 0.5 - coordinate * zoom));
const center = { x: 0.5, y: 0.5 };

export default function LayoutInspector({ image, alt }: { image: string; alt: string }) {
  const [zoom, setZoom] = useState(1);
  const [active, setActive] = useState<number | null>(null);
  const selected = active === null ? null : regions[active];
  const focus = selected ?? center;
  const left = fit(focus.x, zoom);
  const top = fit(focus.y, zoom);
  const control = 'min-h-8 px-2 border border-zinc-400 dark:border-zinc-700 text-[11px] hover:border-primary disabled:opacity-50 aria-pressed:border-primary aria-pressed:bg-primary/10';

  return (
    <div className="bg-zinc-100 dark:bg-black">
      <div className="relative overflow-hidden bg-black aspect-[640/279]">
        <img
          src={image}
          alt={alt}
          draggable={false}
          className="absolute max-w-none"
          style={{ left: `${left * 100}%`, top: `${top * 100}%`, width: `${zoom * 100}%` }}
        />
        {regions.map((region, index) => (
          <span
            key={region.name}
            aria-hidden="true"
            className={`pointer-events-none absolute flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white text-[10px] font-bold ${active === index ? 'bg-white text-black' : 'bg-[#921a41] text-white'}`}
            style={{ left: `${(left + region.x * zoom) * 100}%`, top: `${(top + region.y * zoom) * 100}%` }}
          >
            {index + 1}
          </span>
        ))}
      </div>
      <div className="px-3 pt-3">
        <div role="group" aria-label="Layout magnification" className="flex flex-wrap items-center gap-1.5">
          <button type="button" className={control} disabled={zoom === 1} onClick={() => setZoom(Math.max(1, zoom - 0.5))} aria-label="Zoom out">−</button>
          <button type="button" className={control} disabled={zoom === 3} onClick={() => setZoom(Math.min(3, zoom + 0.5))} aria-label="Zoom in">+</button>
          <button type="button" className={control} onClick={() => { setZoom(1); setActive(null); }}>Fit</button>
          <output className="ml-1 text-[11px] text-zinc-600 dark:text-zinc-400">{zoom}×</output>
        </div>
        <div role="group" aria-label="Layout callouts" className="flex flex-wrap gap-1.5 mt-2">
          {regions.map((region, index) => (
            <button
              key={region.name}
              type="button"
              className={control}
              aria-pressed={active === index}
              onClick={() => { setActive(index); setZoom(Math.max(2, zoom)); }}
            >
              {index + 1} {region.name}
            </button>
          ))}
        </div>
        {selected && (
          <div className="mt-2">
            <p role="status" className="text-[11px] text-zinc-600 dark:text-zinc-400">{selected.detail}</p>
            {selected.closeup && (
              <figure className="mt-2">
                <img src={selected.closeup} alt="Supplied close-up of the two mirrored OTA layouts" width="149" height="87" className="block w-52 max-w-full h-auto border border-zinc-300 dark:border-zinc-700" />
                <figcaption className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">Mirrored OTA pair · layout close-up</figcaption>
              </figure>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
