import { forwardRef } from 'react';

const Textarea = forwardRef(
  (
    {
      label,
      id,
      name,
      error,
      helperText,
      maxLength,
      value = '',
      rows = 3,
      className = '',
      ...props
    },
    ref
  ) => {
    const textareaId = id || name;

    return (
      <div className="w-full">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={textareaId}
              className="block text-sm font-medium text-slate-700"
            >
              {label}
            </label>
          )}
          {maxLength !== undefined && (
            <span
              className={`text-xs font-medium ${
                value.length >= maxLength ? 'text-amber-600' : 'text-slate-400'
              }`}
            >
              {value.length}/{maxLength}
            </span>
          )}
        </div>

        <textarea
          ref={ref}
          id={textareaId}
          name={name}
          rows={rows}
          maxLength={maxLength}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error
              ? `${textareaId}-error`
              : helperText
              ? `${textareaId}-helper`
              : undefined
          }
          className={`w-full resize-y rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none ${
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
              : 'border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20'
          } ${className}`}
          {...props}
        />

        {error ? (
          <p
            id={`${textareaId}-error`}
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {error}
          </p>
        ) : helperText ? (
          <p id={`${textareaId}-helper`} className="mt-1.5 text-xs text-slate-500">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;
