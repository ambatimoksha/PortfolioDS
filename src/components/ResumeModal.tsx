import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const pdfViewerUrl = `${personalInfo.resumeUrl}#view=FitH`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-[#0d101b]"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5 sm:px-6 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                    {personalInfo.name} — Resume
                  </h3>
                  <p className="font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                    {personalInfo.resumeFileName}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:from-violet-500 hover:to-cyan-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>
                <a
                  href="/resume/Ambati_Moksha_Resume.docx"
                  download="Ambati_Moksha_Resume.docx"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-violet-400 hover:text-violet-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Word (.docx)
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:text-slate-900 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-white"
                >
                  Open PDF
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="relative flex-1 bg-slate-200/80 dark:bg-[#07090f]">
              <iframe
                src={pdfViewerUrl}
                title={`${personalInfo.name} Resume PDF`}
                className="h-full w-full border-0"
              />
            </div>

            {/* Compact Fallback Footer for Mobile Browsers */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-2.5 text-[11px] text-slate-600 sm:px-6 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-slate-400">
              <span>
                If the inline PDF preview doesn&apos;t display on your device, use{' '}
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-violet-700 underline underline-offset-2 dark:text-violet-300"
                >
                  Open PDF
                </a>{' '}
                or{' '}
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="font-semibold text-violet-700 underline underline-offset-2 dark:text-violet-300"
                >
                  Download Resume
                </a>
                .
              </span>
              <span className="font-mono text-[10px]">Includes clickable Portfolio &amp; Certificate links</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
