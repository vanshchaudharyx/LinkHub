import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Pencil,
  Trash2,
} from 'lucide-react';
import Button from '../common/Button';

const LinkCard = ({
  link,
  index,
  total,
  busy = false,
  reordering = false,
  onEdit,
  onToggle,
  onDelete,
  onMoveUp,
  onMoveDown,
}) => {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const isFirst = index === 0;
  const isLast = index === total - 1;
  const disableControls = busy || reordering || deleting;

  const handleConfirmDelete = async () => {
    if (deleting) return;
    setDeleting(true);
    try {
      await onDelete(link._id);
    } finally {
      setDeleting(false);
      setConfirmingDelete(false);
    }
  };

  return (
    <article
      className={`rounded-2xl border bg-white p-4 shadow-sm transition-all sm:p-5 ${
        link.isActive
          ? 'border-slate-200/90 hover:border-violet-200'
          : 'border-slate-200/70 bg-slate-50/70 opacity-85'
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        {/* Left: Reorder + Details */}
        <div className="flex min-w-0 flex-1 items-start gap-3">
          {/* Accessible Move Up / Down Controls */}
          <div className="flex shrink-0 flex-col gap-1 pt-0.5">
            <button
              type="button"
              onClick={() => onMoveUp(index)}
              disabled={isFirst || disableControls}
              aria-label={`Move "${link.title}" up`}
              title="Move up"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onMoveDown(index)}
              disabled={isLast || disableControls}
              aria-label={`Move "${link.title}" down`}
              title="Move down"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Link Content */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-base font-bold text-slate-900">
                {link.title}
              </h3>
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  link.isActive
                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                    : 'bg-slate-200/70 text-slate-600'
                }`}
              >
                {link.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>

            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex max-w-full items-center gap-1 truncate text-sm font-medium text-violet-600 hover:text-violet-700 hover:underline"
            >
              <span className="truncate">{link.url}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>

            {link.description && (
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {link.description}
              </p>
            )}
          </div>
        </div>

        {/* Right: Toggle + Edit + Delete */}
        <div className="flex shrink-0 items-center justify-end gap-2 sm:pt-0.5">
          {/* Active Toggle Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={Boolean(link.isActive)}
            aria-label={link.isActive ? `Disable "${link.title}"` : `Enable "${link.title}"`}
            disabled={disableControls}
            onClick={() => onToggle(link._id)}
            title={link.isActive ? 'Disable link' : 'Enable link'}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              link.isActive ? 'bg-violet-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                link.isActive ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => onEdit(link)}
            disabled={disableControls}
            aria-label={`Edit "${link.title}"`}
            title="Edit link"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
          </button>

          {!confirmingDelete && (
            <button
              type="button"
              onClick={() => setConfirmingDelete(true)}
              disabled={disableControls}
              aria-label={`Delete "${link.title}"`}
              title="Delete link"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Inline Delete Confirmation */}
      {confirmingDelete && (
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium text-red-800 sm:text-sm">
            Delete <span className="font-bold">&ldquo;{link.title}&rdquo;</span>? This cannot be undone.
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              disabled={deleting}
              onClick={() => setConfirmingDelete(false)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              variant="danger"
              loading={deleting}
              onClick={handleConfirmDelete}
            >
              {deleting ? 'Deleting...' : 'Confirm delete'}
            </Button>
          </div>
        </div>
      )}
    </article>
  );
};

export default LinkCard;
