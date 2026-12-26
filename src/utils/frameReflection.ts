import type { PointerEvent } from 'react';

export function moveFrameReflection(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const frame = event.currentTarget;
  const bounds = frame.getBoundingClientRect();
  frame.style.setProperty('--reflection-x', `${event.clientX - bounds.left}px`);
  frame.style.setProperty('--reflection-y', `${event.clientY - bounds.top}px`);
}
