import { motion } from 'framer-motion';
import {
  BarChart3,
  Database,
  FileSearch,
  Filter,
  LineChart,
  Lightbulb,
} from 'lucide-react';
import { technicalInterests } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const pipelineSteps = [
  {
    step: '01',
    title: 'Data Collection',
    description:
      'Sourcing genuine, publicly available datasets (e.g., Kaggle Heart Disease and customer churn datasets) and inspecting column definitions.',
    tools: ['Kaggle', 'CSV / Excel'],
    icon: Database,
  },
  {
    step: '02',
    title: 'Cleaning & Preprocessing',
    description:
      'Checking missing values, duplicate records, data types, and preparing structured inputs for analysis and modeling.',
    tools: ['Python', 'Pandas', 'NumPy'],
    icon: Filter,
  },
  {
    step: '03',
    title: 'Exploratory Data Analysis',
    description:
      'Visualizing distributions, correlations, and trends to uncover meaningful patterns before selecting models.',
    tools: ['Matplotlib', 'Seaborn', 'Jupyter'],
    icon: FileSearch,
  },
  {
    step: '04',
    title: 'SQL Business Querying',
    description:
      'Using SELECT, GROUP BY, joins, subqueries, and aggregations in MySQL to answer structured analytical questions.',
    tools: ['SQL', 'MySQL'],
    icon: BarChart3,
  },
  {
    step: '05',
    title: 'Modeling & Evaluation',
    description:
      'Splitting train/test sets, training interpretable models in VS Code, and evaluating only genuine outputs.',
    tools: ['Scikit-learn', 'VS Code'],
    icon: LineChart,
  },
  {
    step: '06',
    title: 'Visualization & Storytelling',
    description:
      'Presenting insights clearly through Streamlit apps and beginner-friendly Power BI dashboards (currently learning).',
    tools: ['Streamlit', 'Power BI (Learning)'],
    icon: Lightbulb,
  },
];

export default function DataScienceSection() {
  return (
    <section id="data-science" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Data Science"
          title="Analytical Workflow – From Raw Data to Actionable Insight"
          description="How I approach learning and building Data Science mini-projects: clean foundations, honest evaluation, and clear communication without fabricated metrics."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pipelineSteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-3.5 dark:border-white/[0.07]">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-800 dark:text-cyan-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Technical Interests Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="glass-card mt-8 rounded-2xl p-6"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
            Core Technical Interests
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {technicalInterests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
              >
                {interest}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
