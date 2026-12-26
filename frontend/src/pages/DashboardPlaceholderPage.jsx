import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DashboardPlaceholderPage = () => {
  const { user } = useAuth();

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          Authenticated session active
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Welcome, {user?.displayName || user?.username}
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          You are signed in as{' '}
          <span className="font-semibold text-violet-600">@{user?.username}</span>{' '}
          ({user?.email}).
        </p>

        <div className="mt-6 rounded-2xl border border-dashed border-violet-200 bg-violet-50/50 p-6 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">
            Dashboard &amp; link management coming in Module 5
          </p>
          <p className="mt-1">
            This protected route confirms HttpOnly cookie authentication,
            session persistence on refresh, and login/logout redirects are
            working end-to-end.
          </p>
        </div>
      </div>
    </main>
  );
};

export default DashboardPlaceholderPage;
