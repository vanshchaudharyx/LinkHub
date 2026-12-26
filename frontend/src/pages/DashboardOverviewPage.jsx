import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Check,
  Copy,
  ExternalLink,
  Link2,
  Mail,
  Plus,
  UserCog,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getLinks } from '../services/linkService';
import Avatar from '../components/common/Avatar';
import Button from '../components/common/Button';

const DashboardOverviewPage = () => {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState({ total: null, active: null });

  useEffect(() => {
    let cancelled = false;
    getLinks()
      .then((res) => {
        if (cancelled) return;
        const list = res.data?.links || [];
        setStats({
          total: list.length,
          active: list.filter((l) => l.isActive).length,
        });
      })
      .catch(() => {
        if (!cancelled) setStats({ total: null, active: null });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const username = user?.username || '';
  const publicPath = `/${username}`;
  const publicUrl = `${window.location.origin}${publicPath}`;

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '—';

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = publicUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar
              src={user?.avatarUrl}
              name={user?.displayName || username}
              size="lg"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                Dashboard Overview
              </p>
              <h1 className="mt-0.5 truncate text-2xl font-bold tracking-tight text-slate-900">
                Welcome back, {user?.displayName || username}
              </h1>
              <p className="mt-0.5 truncate text-sm text-slate-500">
                Manage your public profile and prepare your LinkHub.
              </p>
            </div>
          </div>

          <Link to="/dashboard/settings" className="shrink-0">
            <Button variant="secondary" size="sm">
              <UserCog className="h-4 w-4" aria-hidden="true" />
              Edit Profile
            </Button>
          </Link>
        </div>
      </section>

      {/* Public Profile URL Card */}
      <section className="rounded-2xl border border-violet-200/80 bg-gradient-to-br from-violet-50 via-white to-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-slate-900">
              Your Public Profile URL
            </h2>
            <p className="mt-1 truncate font-mono text-sm font-medium text-violet-700">
              {publicUrl}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Route path: <span className="font-semibold text-slate-700">{publicPath}</span>
              {' · '}Public profile page rendering is scheduled for the upcoming module.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <Button variant="secondary" size="sm" onClick={handleCopyUrl}>
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy URL
                </>
              )}
            </Button>
            <a
              href={publicPath}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm">
                Open Profile
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Link Statistics Placeholder & Account Info */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Link Stats (real data from GET /api/links) */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Link Statistics
              </h2>
              <p className="text-xs text-slate-500">Live from your account</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <p className="text-xs font-medium text-slate-500">Total Links</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {stats.total ?? '—'}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3.5">
              <p className="text-xs font-medium text-emerald-700">Active Links</p>
              <p className="mt-1 text-2xl font-bold text-emerald-700">
                {stats.active ?? '—'}
              </p>
            </div>
          </div>

          <Link
            to="/dashboard/links"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-700 hover:underline"
          >
            Manage links →
          </Link>
        </section>

        {/* Account Information */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Account Information
              </h2>
              <p className="text-xs text-slate-500">Private to your account</p>
            </div>
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-2.5">
              <dt className="text-slate-500">Email</dt>
              <dd className="truncate font-medium text-slate-900">{user?.email}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-2.5">
              <dt className="text-slate-500">Username</dt>
              <dd className="font-medium text-violet-700">@{username}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-slate-500">Member since</dt>
              <dd className="font-medium text-slate-900">{memberSince}</dd>
            </div>
          </dl>
        </section>
      </div>

      {/* Quick CTA for Link Management */}
      <section className="rounded-2xl border border-dashed border-violet-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
          <Link2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-base font-bold text-slate-900">
          {stats.total === 0 ? 'Add Your First Link' : 'Manage Your Links'}
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
          Add, edit, delete, reorder, and enable or disable links directly from
          your Links page.
        </p>
        <Link to="/dashboard/links" className="mt-5 inline-block">
          <Button size="sm">
            <Plus className="h-4 w-4" aria-hidden="true" />
            {stats.total === 0 ? 'Go to My Links & Add One' : 'Open My Links'}
          </Button>
        </Link>
      </section>
    </div>
  );
};

export default DashboardOverviewPage;
