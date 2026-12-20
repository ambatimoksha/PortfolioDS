import {
  Activity,
  BarChart3,
  Globe,
  HeartPulse,
  Users,
  Video,
  Wifi,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectThumbnailProps {
  type: ProjectItem['thumbnailType'];
  screenshotUrl: string | null;
  title: string;
}

export default function ProjectThumbnail({
  type,
  screenshotUrl,
  title,
}: ProjectThumbnailProps) {
  if (screenshotUrl) {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 dark:border-white/[0.07]">
        <img
          src={screenshotUrl}
          alt={`${title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  // Project 1: Heart Disease Prediction (Rose / Sky identity + Vercel)
  if (type === 'heart-disease') {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 bg-gradient-to-br from-[#1d0f1a] via-[#0e101c] to-[#11192a] p-4 dark:border-white/[0.07]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <HeartPulse className="h-3.5 w-3.5 text-rose-400" />
            <span className="font-mono text-[10px] font-semibold text-rose-300">
              Classification Pipeline
            </span>
          </div>
          <span className="rounded-full border border-rose-400/25 bg-rose-500/15 px-2 py-0.5 font-mono text-[9px] text-rose-200">
            Streamlit · Vercel
          </span>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 280 42"
          className="mt-2.5 h-10 w-full opacity-90"
          fill="none"
        >
          <path
            d="M0 24 H55 L68 24 L76 10 L86 35 L95 16 L104 24 H145 L158 24 L166 7 L176 36 L186 15 L194 24 H280"
            stroke="url(#ecg-grad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="ecg-grad" x1="0" y1="0" x2="280" y2="0">
              <stop offset="0%" stopColor="#fb7185" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
            </linearGradient>
          </defs>
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-black/35 p-2.5">
            <p className="font-mono text-[8.5px] uppercase text-slate-400">Primary Models</p>
            <div className="mt-1.5 space-y-1">
              <div className="rounded border border-rose-400/25 bg-rose-500/10 px-2 py-0.5 font-mono text-[9px] text-rose-200">
                Logistic Regression
              </div>
              <div className="rounded border border-sky-400/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[9px] text-sky-200">
                Random Forest
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-2.5">
            <p className="font-mono text-[8.5px] uppercase text-slate-400">Deploy Plan</p>
            <div className="mt-1.5 space-y-0.5 font-mono text-[9px] text-slate-300">
              <div className="flex items-center gap-1">
                <Activity className="h-2.5 w-2.5 text-rose-400" /> Jupyter EDA
              </div>
              <div className="text-slate-400">• VS Code Training</div>
              <div className="flex items-center gap-1 text-sky-300">
                <Globe className="h-2.5 w-2.5" /> Vercel Deploy
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Project 2: Advanced End-to-End Customer Churn Prediction System (Cyan / Emerald identity + Vercel)
  if (type === 'customer-churn') {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 bg-gradient-to-br from-[#081c24] via-[#0b1220] to-[#0f1d28] p-4 dark:border-white/[0.07]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-cyan-400" />
            <span className="font-mono text-[10px] font-semibold text-cyan-300">
              Churn Intelligence
            </span>
          </div>
          <span className="rounded-full border border-cyan-400/25 bg-cyan-500/15 px-2 py-0.5 font-mono text-[9px] text-cyan-200">
            SQL · Power BI · Vercel
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-white/10 bg-black/35 p-2.5 text-center">
            <p className="font-mono text-[8px] uppercase text-slate-400">Segment</p>
            <p className="mt-1 font-mono text-[9.5px] font-semibold text-cyan-200">SQL Analysis</p>
          </div>
          <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/12 p-2.5 text-center">
            <p className="font-mono text-[8px] uppercase text-cyan-200">Predict</p>
            <p className="mt-1 font-mono text-[9.5px] font-semibold text-white">ML Models</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/35 p-2.5 text-center">
            <p className="font-mono text-[8px] uppercase text-slate-400">Deploy</p>
            <p className="mt-1 font-mono text-[9.5px] font-semibold text-emerald-300">Vercel UI</p>
          </div>
        </div>

        {/* Decorative conceptual bars (no fabricated numbers) */}
        <div className="mt-3 flex h-16 items-end gap-2 rounded-xl border border-white/10 bg-black/35 px-3 pt-3 pb-2">
          {[32, 55, 42, 74, 60, 48, 82].map((h, i) => (
            <div
              key={i}
              className={`flex-1 rounded-t ${
                i === 3 || i === 6
                  ? 'bg-gradient-to-t from-amber-500/60 to-rose-400/80'
                  : 'bg-gradient-to-t from-cyan-600/75 to-sky-400/90'
              }`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between font-mono text-[8.5px] text-slate-400">
          <span className="inline-flex items-center gap-1 text-slate-300">
            <BarChart3 className="h-2.5 w-2.5 text-cyan-400" /> Retention Drivers
          </span>
          <span className="text-emerald-300">Power BI (Learning)</span>
        </div>
      </div>
    );
  }

  // Project 3: Connectify – Real-Time Video Conferencing Application (Violet / Indigo identity)
  return (
    <div className="relative h-52 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 bg-gradient-to-br from-[#0d172a] via-[#0b101d] to-[#1a1030] p-4 dark:border-white/[0.07]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="font-mono text-[10px] text-emerald-300">WebRTC · Meeting Room</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-sky-400/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[9px] text-sky-300">
          <Wifi className="h-2.5 w-2.5" /> Socket.IO
        </span>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <div className="flex h-28 flex-col justify-between rounded-xl border border-violet-400/25 bg-gradient-to-br from-violet-600/20 to-indigo-900/30 p-3">
          <div className="flex items-center justify-between">
            <Video className="h-3.5 w-3.5 text-violet-300" />
            <span className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[8px] text-slate-300">
              Active Stream
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-violet-500/40 text-center text-[10px] font-bold leading-6 text-white">
              AM
            </div>
            <span className="text-[10px] font-medium text-slate-200">Host Session</span>
          </div>
        </div>

        <div className="flex h-28 flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] text-sky-300">MERN + REAL-TIME</span>
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          </div>
          <div className="space-y-1.5">
            <div className="rounded-md bg-white/[0.06] px-2 py-1 text-[9px] text-slate-300">
              Room created &amp; synced
            </div>
            <div className="rounded-md bg-violet-500/20 px-2 py-1 text-[9px] text-violet-200">
              Peer signaling active
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
