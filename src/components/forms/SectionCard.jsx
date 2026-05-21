import { motion } from 'framer-motion';

const SectionCard = ({ title, icon: Icon, children, action }) => (
  <motion.section
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass rounded-2xl p-5 sm:p-6 shadow-sm"
  >
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="p-2 rounded-xl bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <h2 className="font-display font-semibold text-lg text-slate-800 dark:text-slate-100">
          {title}
        </h2>
      </div>
      {action}
    </div>
    {children}
  </motion.section>
);

export default SectionCard;
