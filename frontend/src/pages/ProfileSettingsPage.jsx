import { useEffect, useState } from 'react';
import { Calendar, Mail, Save, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { parseApiError } from '../services/api';
import { updateProfile } from '../services/userService';
import Alert from '../components/common/Alert';
import Avatar from '../components/common/Avatar';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Textarea from '../components/common/Textarea';

const USERNAME_REGEX = /^[a-z0-9_]+$/;
const SAFE_URL_REGEX = /^https?:\/\/.+/i;

const buildFormFromUser = (user) => ({
  username: user?.username || '',
  displayName: user?.displayName || '',
  bio: user?.bio || '',
  avatarUrl: user?.avatarUrl || '',
});

const ProfileSettingsPage = () => {
  const { user, setUser } = useAuth();

  const [form, setForm] = useState(() => buildFormFromUser(user));
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Keep form synchronized when AuthContext user updates
  useEffect(() => {
    setForm(buildFormFromUser(user));
  }, [user]);

  const validateForm = () => {
    const errors = {};
    const username = form.username.trim().toLowerCase();
    const displayName = form.displayName.trim();
    const bio = form.bio.trim();
    const avatarUrl = form.avatarUrl.trim();

    if (!username) {
      errors.username = 'Username is required';
    } else if (username.length < 3 || username.length > 30) {
      errors.username = 'Username must be between 3 and 30 characters';
    } else if (!USERNAME_REGEX.test(username)) {
      errors.username = 'Use only lowercase letters, numbers, and underscores';
    }

    if (displayName.length > 60) {
      errors.displayName = 'Display name cannot exceed 60 characters';
    }

    if (bio.length > 200) {
      errors.bio = 'Bio cannot exceed 200 characters';
    }

    if (avatarUrl && !SAFE_URL_REGEX.test(avatarUrl)) {
      errors.avatarUrl = 'Avatar URL must start with http:// or https://';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const getChangedFields = () => {
    const changes = {};
    const nextUsername = form.username.trim().toLowerCase();
    const nextDisplayName = form.displayName.trim();
    const nextBio = form.bio.trim();
    const nextAvatarUrl = form.avatarUrl.trim();

    if (nextUsername !== (user?.username || '')) {
      changes.username = nextUsername;
    }
    if (nextDisplayName !== (user?.displayName || '')) {
      changes.displayName = nextDisplayName;
    }
    if (nextBio !== (user?.bio || '')) {
      changes.bio = nextBio;
    }
    if (nextAvatarUrl !== (user?.avatarUrl || '')) {
      changes.avatarUrl = nextAvatarUrl;
    }

    return changes;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) setServerError('');
    if (successMessage) setSuccessMessage('');
    if (infoMessage) setInfoMessage('');
  };

  const handleReset = () => {
    setForm(buildFormFromUser(user));
    setFieldErrors({});
    setServerError('');
    setSuccessMessage('');
    setInfoMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSuccessMessage('');
    setInfoMessage('');

    if (!validateForm()) return;

    const payload = getChangedFields();
    if (Object.keys(payload).length === 0) {
      setInfoMessage('No changes to save.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await updateProfile(payload);
      setUser(response.data.user);
      setSuccessMessage('Profile updated successfully.');
    } catch (err) {
      const parsed = parseApiError(err, 'Unable to update profile. Please try again.');
      const nextFieldErrors = { ...parsed.fieldErrors };

      // Map 409 duplicate username error directly onto the username input
      if (parsed.status === 409 && /username/i.test(parsed.message)) {
        nextFieldErrors.username = parsed.message;
      }

      if (Object.keys(nextFieldErrors).length > 0) {
        setFieldErrors(nextFieldErrors);
      }
      setServerError(parsed.message);
    } finally {
      setSubmitting(false);
    }
  };

  const hasChanges = Object.keys(getChangedFields()).length > 0;
  const previewUsername = form.username.trim().toLowerCase() || user?.username || '';
  const previewName = form.displayName.trim() || previewUsername;
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '—';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
          Settings
        </p>
        <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
          Profile Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Update how your profile appears on your public LinkHub URL.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-12">
        {/* Profile Form */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm xl:col-span-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Alert variant="error">{serverError}</Alert>
            <Alert variant="success">{successMessage}</Alert>
            <Alert variant="info">{infoMessage}</Alert>

            <Input
              label="Username"
              name="username"
              prefix="linkhub/"
              placeholder="yourname"
              value={form.username}
              onChange={handleChange}
              error={fieldErrors.username}
              helperText="Changing your username immediately updates your public profile URL."
            />

            <Input
              label="Display name"
              name="displayName"
              placeholder="Your full name or brand"
              value={form.displayName}
              onChange={handleChange}
              error={fieldErrors.displayName}
              helperText="Max 60 characters. Defaults to your username if left blank."
            />

            <Textarea
              label="Bio"
              name="bio"
              rows={3}
              maxLength={200}
              placeholder="Tell visitors a little about yourself..."
              value={form.bio}
              onChange={handleChange}
              error={fieldErrors.bio}
            />

            <Input
              label="Avatar URL"
              name="avatarUrl"
              type="url"
              placeholder="https://example.com/avatar.jpg"
              value={form.avatarUrl}
              onChange={handleChange}
              error={fieldErrors.avatarUrl}
              helperText="Use a direct image URL starting with http:// or https:// (optional)."
            />

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="secondary"
                disabled={!hasChanges || submitting}
                onClick={handleReset}
              >
                Discard changes
              </Button>
              <Button type="submit" loading={submitting} disabled={!hasChanges && !submitting}>
                <Save className="h-4 w-4" aria-hidden="true" />
                {submitting ? 'Saving...' : 'Save changes'}
              </Button>
            </div>
          </form>
        </section>

        {/* Live Profile Preview */}
        <aside className="xl:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Live Preview
            </p>
            <div className="mt-4 flex flex-col items-center rounded-2xl bg-gradient-to-b from-violet-50/70 to-slate-50 px-4 py-6 text-center">
              <Avatar src={form.avatarUrl} name={previewName} size="xl" />
              <h2 className="mt-3 max-w-full truncate text-lg font-bold text-slate-900">
                {previewName}
              </h2>
              <p className="max-w-full truncate text-sm font-medium text-violet-600">
                /{previewUsername}
              </p>
              <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-slate-600">
                {form.bio.trim() || 'Your bio will appear here.'}
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Account Information */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Account Information
            </h2>
            <p className="text-xs text-slate-500">
              Read-only account details protected by HttpOnly cookie authentication.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500">Email Address</p>
              <p className="truncate text-sm font-semibold text-slate-900">
                {user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <Calendar className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500">Member Since</p>
              <p className="truncate text-sm font-semibold text-slate-900">
                {memberSince}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProfileSettingsPage;
