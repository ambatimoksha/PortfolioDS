import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Database,
  FileText,
  Layers,
  MessageSquareText,
  SearchCode,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './SectionHeader';

const ragFlow = [
  { label: 'Upload PDF', detail: 'Extract raw document text', icon: FileText },
  { label: 'Chunk Text', detail: 'Split into smaller passages', icon: Layers },
  { label: 'Embeddings', detail: 'Convert text to numeric vectors', icon: BrainCircuit },
  { label: 'Vector Store', detail: 'Index chunks in FAISS', icon: Database },
  { label: 'Retrieve', detail: 'Match question to top chunks', icon: SearchCode },
  { label: 'LLM Answer', detail: 'Generate cited response', icon: MessageSquareText },
];

const comparisons = [
  {
    title: 'Traditional Chatbots',
    tag: 'Rule-Based',
    description:
      'Operate on predefined scripts, keywords, or decision trees. Reliable for narrow menus but struggle with open-ended questions.',
    icon: Bot,
  },
  {
    title: 'Large Language Models (LLMs)',
    tag: 'Pre-Trained Models',
    description:
      'Understand and generate natural language from broad training data. Used as existing models via API or open weights — not trained from scratch.',
    icon: Sparkles,
  },
  {
    title: 'Retrieval-Augmented Generation',
    tag: 'Grounded AI (Exploring)',
    description:
      'Pairs vector similarity search with an existing LLM so answers stay grounded in uploaded PDF context with clear source references.',
    icon: SearchCode,
  },
];

export default function AiMlSection() {
  return (
    <section id="ai-ml" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="AI & Machine Learning"
          title="Exploring Predictive Modeling, LLMs & RAG"
          description="Building clear mental models of classical machine learning algorithms and modern Retrieval-Augmented Generation architectures before scaling complexity."
        />

        {/* Conceptual Comparison Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {comparisons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/12 text-violet-700 dark:text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-violet-700 dark:text-violet-300">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Visual RAG Architecture Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card mt-8 rounded-2xl p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                RAG Architecture Overview
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                How Document Question Answering Works
              </h3>
            </div>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              Uses Existing LLM · No Training From Scratch
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {ragFlow.map((node, idx) => {
              const Icon = node.icon;
              return (
                <div key={node.label} className="relative flex items-center">
                  <div className="flex w-full flex-col rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
                    <div className="flex items-center justify-between">
                      <Icon className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                      <span className="font-mono text-[10px] text-slate-400">0{idx + 1}</span>
                    </div>
                    <p className="mt-2.5 font-display text-sm font-bold text-slate-900 dark:text-white">
                      {node.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      {node.detail}
                    </p>
                  </div>
                  {idx < ragFlow.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden h-4 w-4 shrink-0 text-slate-400 lg:mx-0.5 lg:block dark:text-slate-600"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Supervised vs Unsupervised Mini Note */}
          <div className="mt-6 grid gap-4 border-t border-slate-200/80 pt-5 sm:grid-cols-2 dark:border-white/[0.08]">
            <div className="rounded-xl border border-slate-200/70 bg-white/60 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                Supervised Learning Focus
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Classification and regression on labeled data — starting with{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Logistic Regression
                </strong>{' '}
                and{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Random Forest Classifier
                </strong>{' '}
                for Heart Disease Prediction, and classification modeling for Customer Churn Prediction.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/70 bg-white/60 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                Exploratory ML Concepts
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Studying Decision Trees, K-Nearest Neighbors, Naive Bayes, Support Vector Machines,
                Clustering, Feature Engineering, and evaluation tradeoffs as ongoing coursework.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
