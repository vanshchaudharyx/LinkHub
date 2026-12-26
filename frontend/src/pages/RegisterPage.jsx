import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Link2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { parseApiError } from '../services/api';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Alert from '../components/common/Alert';

const USERNAME_REGEX = /^[a-z0-9_]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    displayName: '',
    email: '',
    password: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validateForm = () => {
    const errors = {};
    const username = form.username.trim().toLowerCase();
    const email = form.email.trim();

    if (!username) {
      errors.username = 'Username is required';
    } else if (username.length < 3 || username.length > 30) {
      errors.username = 'Username must be between 3 and 30 characters';
    } else if (!USERNAME_REGEX.test(username)) {
      errors.username = 'Use only lowercase letters, numbers, and underscores';
    }

    if (form.displayName.trim().length > 60) {
      errors.displayName = 'Display name cannot exceed 60 characters';
    }

    if (!email) {
      errors.email = 'Email is required';
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!form.password) {
      errors.password = 'Password is required';
    } else if (form.password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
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
    setServerError('');
    setSuccessMessage('');

    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const payload = {
        username: form.username.trim().toLowerCase(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      };
      if (form.displayName.trim()) {
        payload.displayName = form.displayName.trim();
      }

      await register(payload);
      setSuccessMessage('Account created! Redirecting to your dashboard...');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const parsed = parseApiError(err, 'Unable to create your account. Please try again.');
      if (Object.keys(parsed.fieldErrors).length > 0) {
        setFieldErrors(parsed.fieldErrors);
      }
      setServerError(parsed.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-b from-violet-50/60 to-slate-50 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-sm shadow-violet-600/30">
            <Link2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
            Create your LinkHub
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Claim your unique username and start sharing in seconds.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Alert variant="error">{serverError}</Alert>
          <Alert variant="success">{successMessage}</Alert>

          <Input
            label="Username"
            name="username"
            autoComplete="username"
            prefix="linkhub/"
            placeholder="yourname"
            value={form.username}
            onChange={handleChange}
            error={fieldErrors.username}
            helperText="3–30 chars: letters, numbers, and underscores."
          />

          <Input
            label="Display name (optional)"
            name="displayName"
            placeholder="Alex Morgan"
            value={form.displayName}
            onChange={handleChange}
            error={fieldErrors.displayName}
          />

          <Input
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            error={fieldErrors.email}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={form.password}
            onChange={handleChange}
            error={fieldErrors.password}
          />

          <Button type="submit" fullWidth size="lg" loading={submitting}>
            {submitting ? 'Creating account...' : 'Create free account'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-violet-600 hover:text-violet-700 hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
