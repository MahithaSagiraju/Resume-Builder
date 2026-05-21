export const ContactLine = ({ icon: Icon, children, className = '' }) => {
  if (!children) return null;
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm ${className}`}>
      {Icon && <Icon className="shrink-0 w-3.5 h-3.5" />}
      {children}
    </span>
  );
};

export const SectionTitle = ({ children, className = '' }) => (
  <h2
    className={`text-xs font-bold uppercase tracking-widest mb-3 ${className}`}
  >
    {children}
  </h2>
);

export const BulletList = ({ text, className = '' }) => {
  if (!text?.trim()) return null;
  const lines = text.split('\n').filter((l) => l.trim());
  return (
    <ul className={`list-disc list-outside ml-4 space-y-1 text-sm ${className}`}>
      {lines.map((line, i) => (
        <li key={i}>{line.replace(/^[-•]\s*/, '')}</li>
      ))}
    </ul>
  );
};

export const ProfileAvatar = ({ src, name, size = 'lg', variant = 'light' }) => {
  const sizes = {
    sm: 'w-16 h-16',
    md: 'w-20 h-20',
    lg: 'w-24 h-24',
  };
  const ring =
    variant === 'dark'
      ? 'ring-2 ring-emerald-400/50'
      : 'ring-4 ring-white shadow-md';

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'Profile'}
        className={`${sizes[size]} rounded-full object-cover ${ring}`}
      />
    );
  }
  const initials = (name || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className={`${sizes[size]} rounded-full flex items-center justify-center font-bold text-lg ${
        variant === 'dark'
          ? 'bg-emerald-500/20 text-emerald-300'
          : 'bg-indigo-100 text-indigo-700'
      } ${ring}`}
    >
      {initials}
    </div>
  );
};
