import { useEffect, useRef, useState } from 'react';

export interface PaletteCommand {
  label: string;
  hint: string;
  run: () => void;
}

const searchable = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

export default function CommandPalette({ open, onClose, commands }: {
  open: boolean;
  onClose: () => void;
  commands: PaletteCommand[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const term = searchable(query.trim());
  const matches = commands.filter(({ label, hint }) => searchable(`${label} ${hint}`).includes(term));

  useEffect(() => {
    if (open && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
      inputRef.current?.focus();
    }
  }, [open]);

  const select = (command: PaletteCommand) => {
    dialogRef.current?.close();
    command.run();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="command-palette-title"
      onClose={() => { setQuery(''); setActive(0); onClose(); }}
      onKeyDown={event => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        event.currentTarget.close();
      }}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      className="command-palette panel-surface p-0 overflow-hidden border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 shadow-2xl"
    >
      <div className="flex flex-col max-h-[80vh]">
        <header className="flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 px-4 py-2">
          <h2 id="command-palette-title" className="text-primary text-[12px] uppercase tracking-widest">Command palette</h2>
          <button type="button" onClick={() => dialogRef.current?.close()} className="min-h-9 text-[11px] px-2 text-zinc-600 dark:text-zinc-400 hover:text-primary">Close</button>
        </header>
        <input
          ref={inputRef}
          type="search"
          aria-label="Search commands"
          placeholder="Jump to a section or run a command"
          autoComplete="off"
          value={query}
          onChange={event => { setQuery(event.target.value); setActive(0); }}
          onKeyDown={event => {
            if (!matches.length) return;
            if (event.key === 'Enter') { event.preventDefault(); select(matches[active]); }
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              const next = (active + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
              setActive(next);
              listRef.current?.children[next]?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
            }
          }}
          className="w-full px-4 py-3 bg-transparent border-b border-zinc-200 dark:border-zinc-800 text-[13px]"
        />
        <ul ref={listRef} aria-label="Matching commands" className="overflow-y-auto p-2">
          {matches.map((command, index) => (
            <li key={command.label}>
              <button
                type="button"
                onClick={() => select(command)}
                className={`w-full min-h-10 flex items-center justify-between gap-3 px-3 py-2 text-left text-[12px] hover:bg-primary/10 ${index === active ? 'bg-primary/10' : ''}`}
              >
                <span>{command.label}</span>
                <span className="text-zinc-600 dark:text-zinc-400 text-right text-[10px]">{command.hint}</span>
              </button>
            </li>
          ))}
          {!matches.length && <li className="px-3 py-4 text-[12px] text-zinc-600 dark:text-zinc-400">No matching commands.</li>}
        </ul>
      </div>
    </dialog>
  );
}
