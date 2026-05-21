const FormField = ({
  label,
  name,
  register,
  rules,
  error,
  type = 'text',
  placeholder,
  rows,
  className = '',
}) => (
  <div className={className}>
    <label
      htmlFor={name}
      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
    >
      {label}
    </label>
    {rows ? (
      <textarea
        id={name}
        rows={rows}
        placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 ${
          error
            ? 'border-rose-400 dark:border-rose-500'
            : 'border-slate-200 dark:border-slate-600'
        }`}
        {...register(name, rules)}
      />
    ) : (
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 ${
          error
            ? 'border-rose-400 dark:border-rose-500'
            : 'border-slate-200 dark:border-slate-600'
        }`}
        {...register(name, rules)}
      />
    )}
    {error && (
      <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">{error.message}</p>
    )}
  </div>
);

export default FormField;
