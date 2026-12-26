import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { parseApiError } from '../../services/api';
import Alert from '../common/Alert';
import Button from '../common/Button';
import Input from '../common/Input';
import Textarea from '../common/Textarea';

const SAFE_URL_REGEX = /^https?:\/\/.+/i;

const LinkFormModal = ({ isOpen, mode = 'create', initialLink = null, onClose, onSubmit }) => {
  const [form, setForm] = useState({ title: '', url: '', description: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isEdit = mode === 'edit' && Boolean(initialLink);

  useEffect(() => {
    if (!isOpen) return;
    setForm({
      title: isEdit ? initialLink.title || '' : '',
      url: isEdit ? initialLink.url || '' : '',
      description: isEdit ? initialLink.description || '' : '',
    });
    setFieldErrors({});
    setServerError('');
    setSubmitting(false);
  }, [isOpen, isEdit, initialLink]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) return null;

  const validateForm = () => {
    const errors = {};
    const title = form.title.trim();
    const url = form.url.trim();
    const description = form.description.trim();

    if (!title) {
      errors.title = 'Title is required';
    } else if (title.length > 80) {
      errors.title = 'Title cannot exceed 80 characters';
    }

    if (!url) {
      errors.url = 'URL is required';
    } else if (!SAFE_URL_REGEX.test(url)) {
      errors.url = 'URL must start with http:// or https://';
    } else {
      try {
        new URL(url);
      } catch {
        errors.url = 'Please enter a valid URL';
      }
    }

    if (description.length > 140) {
      errors.description = 'Description cannot exceed 140 characters';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setServerError('');

    if (!validateForm()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        title: form.title.trim(),
        url: form.url.trim(),
        description: form.description.trim(),
      });
      onClose();
    } catch (err) {
      const parsed = parseApiError(
        err,
        isEdit ? 'Unable to update link.' : 'Unable to create link.'
      );
      if (Object.keys(parsed.fieldErrors).length > 0) {
        setFieldErrors(parsed.fieldErrors);
      }
      setServerError(parsed.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="link-modal-title"
      onClick={() => {
        if (!submitting) onClose();
      }}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2
              id="link-modal-title"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              {isEdit ? 'Edit link' : 'Add new link'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {isEdit
                ? 'Update the details for this link.'
                : 'Add a destination to display on your LinkHub profile.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Alert variant="error">{serverError}</Alert>

          <Input
            label="Title"
            name="title"
            autoFocus
            placeholder="e.g. Portfolio Website"
            value={form.title}
            onChange={handleChange}
            error={fieldErrors.title}
            maxLength={80}
          />

          <Input
            label="URL"
            name="url"
            type="url"
            placeholder="https://example.com"
            value={form.url}
            onChange={handleChange}
            error={fieldErrors.url}
            helperText="Only http:// and https:// links are allowed."
          />

          <Textarea
            label="Description (optional)"
            name="description"
            rows={2}
            maxLength={140}
            placeholder="Short note about what visitors will find..."
            value={form.description}
            onChange={handleChange}
            error={fieldErrors.description}
          />

          <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="secondary"
              disabled={submitting}
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit" loading={submitting}>
              {submitting
                ? isEdit
                  ? 'Saving...'
                  : 'Adding...'
                : isEdit
                ? 'Save changes'
                : 'Add link'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LinkFormModal;
