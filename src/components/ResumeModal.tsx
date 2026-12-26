import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import digitalResumeUrl from '../data/Kaustubh_Pandey_Digital_Resume.pdf';
import analogResumeUrl from '../data/Kaustubh_Pandey_Analog_Resume.pdf';
import pcbResumeUrl from '../data/Kaustubh_Pandey_PCB_Resume.pdf';

const resumes = [
  { label: 'Digital', url: digitalResumeUrl, filename: 'Kaustubh_Pandey_Digital_Resume.pdf' },
  { label: 'Analog', url: analogResumeUrl, filename: 'Kaustubh_Pandey_Analog_Resume.pdf' },
  { label: 'PCB', url: pcbResumeUrl, filename: 'Kaustubh_Pandey_PCB_Resume.pdf' },
] as const;

interface ResumeModalProps { open: boolean; onClose: () => void; }

const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const [resume, setResume] = useState<(typeof resumes)[number]>(resumes[0]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-10"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <motion.div className="absolute inset-0 bg-bg-dark/90 backdrop-blur-xl" onClick={onClose} />
          <motion.div role="dialog" aria-modal="true" aria-labelledby="resume-heading" className="panel-surface relative z-10 w-full max-w-5xl h-[90vh] bg-zinc-950 border border-zinc-800 flex flex-col overflow-hidden"
            initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            <div className="px-3 md:px-6 py-3 md:py-4 border-b border-zinc-800 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <h2 id="resume-heading" className="text-primary text-[11px] tracking-widest uppercase">&gt; RESUME_VIEWER.EXE</h2>
                <div className="flex items-center gap-2 sm:gap-4">
                  <a href={resume.url} download={resume.filename} aria-label={`Download ${resume.label} résumé`}
                    className="inline-flex items-center gap-1.5 min-h-9 text-[11px] uppercase tracking-wide text-zinc-500 hover:text-primary transition-colors">
                    Download
                  </a>
                  <button type="button" aria-label="Close résumé" onClick={onClose} className="w-8 h-8 flex items-center justify-center border border-zinc-700 text-zinc-500 hover:border-primary hover:text-primary transition-all">
                    <span aria-hidden="true" className="text-base leading-none">×</span>
                  </button>
                </div>
              </div>
              <div role="group" aria-label="Résumé version" className="flex flex-wrap gap-2 mt-3">
                {resumes.map(version => (
                  <button
                    key={version.label}
                    type="button"
                    aria-pressed={version === resume}
                    onClick={() => setResume(version)}
                    className="min-h-9 px-2.5 border border-zinc-700 text-zinc-400 text-[11px] hover:border-primary hover:text-primary aria-pressed:border-primary aria-pressed:bg-primary/10"
                  >
                    {version.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 bg-zinc-900">
              <iframe key={resume.label} src={`${resume.url}#toolbar=0&navpanes=0&scrollbar=0`} className="w-full h-full border-none" title={`Kaustubh Pandey ${resume.label} résumé`} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default ResumeModal;
