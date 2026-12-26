import { useEffect, useState } from 'react';

const sizeClasses = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-12 w-12 text-sm',
  lg: 'h-16 w-16 text-lg',
  xl: 'h-20 w-20 text-xl',
};

const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const Avatar = ({ src, name, size = 'md', className = '' }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  const showImage = Boolean(src && src.trim() && !imgError);
  const sizeClass = sizeClasses[size] || sizeClasses.md;

  if (showImage) {
    return (
      <img
        src={src.trim()}
        alt={name || 'User avatar'}
        onError={() => setImgError(true)}
        className={`shrink-0 rounded-full border border-slate-200 object-cover ${sizeClass} ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={name || 'User avatar'}
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 font-bold text-white shadow-sm shadow-violet-600/20 ${sizeClass} ${className}`}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
