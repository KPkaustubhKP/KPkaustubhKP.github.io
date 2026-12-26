import { useState } from 'react';
import inputFrame from '../data/lane-demo-input.png';
import grayFrame from '../data/lane-demo-gray.png';
import edgeFrame from '../data/lane-demo-edge.png';

const stages = [
  { name: 'Input', image: inputFrame, alt: 'Color frame showing the test track and lane markings', description: 'The RGB test image resized to 320 × 240 before simulation.' },
  { name: 'Grayscale', image: grayFrame, alt: 'Grayscale luminance for the same test frame', description: 'The RTL grayscale stage combines red, green, and blue into one luminance value per pixel.' },
  { name: 'Edge map', image: edgeFrame, alt: 'Binary edge map for the same test frame', description: 'After horizontal smoothing, the RTL marks pixels where the two-sample horizontal difference crosses the threshold.' },
] as const;

export default function LaneStageViewer() {
  const [stage, setStage] = useState<(typeof stages)[number]>(stages[0]);

  return (
    <section aria-label="Same-frame lane processing" className="mb-7 border border-zinc-300 dark:border-zinc-800 p-3 md:p-4">
      <h3 className="text-[14px] mb-2 font-medium">Same-frame lane processing</h3>
      <div role="group" aria-label="Processing stage" className="mb-3 flex flex-wrap gap-1.5">
        {stages.map(item => (
          <button
            key={item.name}
            type="button"
            aria-pressed={stage === item}
            onClick={() => setStage(item)}
            className="min-h-9 px-2 border border-zinc-400 dark:border-zinc-700 text-[11px] aria-pressed:border-primary aria-pressed:bg-primary/10"
          >
            {item.name}
          </button>
        ))}
      </div>
      <figure>
        <img src={stage.image} alt={stage.alt} width="320" height="240" className="block max-w-full h-auto bg-black" />
        <figcaption aria-live="polite" className="text-[12px] text-zinc-600 dark:text-zinc-400 mt-2">
          {stage.description}
        </figcaption>
      </figure>
      <p className="mt-2 text-[11px] text-zinc-600 dark:text-zinc-500">
        Icarus Verilog simulation · <a className="underline" href="https://github.com/KPkaustubhKP/FPGA-Based-Lane-and-Obstacle-Detection/blob/HEAD/test_data/images/my_lane.jpg" target="_blank" rel="noopener noreferrer">Repository test frame</a>
      </p>
    </section>
  );
}
