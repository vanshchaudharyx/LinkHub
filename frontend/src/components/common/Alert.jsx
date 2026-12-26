import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

const styles = {
  error: {
    container: 'border-red-200 bg-red-50 text-red-800',
    icon: AlertCircle,
    iconColor: 'text-red-500',
  },
  success: {
    container: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    icon: CheckCircle2,
    iconColor: 'text-emerald-500',
  },
  info: {
    container: 'border-violet-200 bg-violet-50 text-violet-800',
    icon: Info,
    iconColor: 'text-violet-500',
  },
};

const Alert = ({ variant = 'error', children, className = '' }) => {
  if (!children) return null;

  const config = styles[variant] || styles.error;
  const Icon = config.icon;

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${config.container} ${className}`}
    >
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.iconColor}`} aria-hidden="true" />
      <div className="leading-snug">{children}</div>
    </div>
  );
};

export default Alert;
