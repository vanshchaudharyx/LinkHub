import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Link2,
  RefreshCw,
  UserX,
} from 'lucide-react';
import { getPublicProfile } from '../services/publicService';
import { parseApiError } from '../services/api';
import Avatar from '../components/common/Avatar';
import Button from '../components/common/Button';
import Spinner from '../components/common/Spinner';

const isSafeUrl = (url) => typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());

const PublicProfilePage = () => {
  const { username } = useParams();

  const [profile, setProfile] = useState(null);
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const fetchProfile = useCallback(async () => {
    if (!username) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    setLoading(true);
    setNotFound(false);
    setErrorMessage('');

    try {
      const response = await getPublicProfile(username);
      const nextProfile = response?.data?.profile || null;
      const nextLinks = Array.isArray(response?.data?.links)
        ? response.data.links.filter((item) => item && isSafeUrl(item.url))
        : [];

      if (!nextProfile) {
        setNotFound(true);
        return;
      }

      setProfile(nextProfile);
      setLinks(nextLinks);
    } catch (err) {
      const parsed = parseApiError(err, 'Unable to load this profile right now.');
      if (parsed.status === 404) {
        setNotFound(true);
      } else {
        setErrorMessage(parsed.message);
      }
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    const previousTitle = document.title;
    if (profile) {
      document.title = `${profile.displayName || profile.username} (@${profile.username}) | LinkHub`;
    } else if (notFound) {
      document.title = 'Profile Not Found | LinkHub';
    }
    return () => {
      document.title = previousTitle;
    };
  }, [profile, notFound]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <Spinner label="Loading profile..." />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-violet-50/50 to-slate-50 px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
          <UserX className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Profile not found
        </h1>
        <p className="mt-2 max-w-sm text-sm text-slate-500">
          No LinkHub page exists for{' '}
          <span className="font-semibold text-slate-700">@{username}</span>.
          Double-check the spelling or create your own LinkHub.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link to="/">
            <Button variant="secondary" size="sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Button>
          </Link>
          <Link to="/register">
            <Button size="sm">Claim @{username}</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h1 className="text-lg font-bold text-slate-900">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-slate-500">{errorMessage}</p>
          <Button size="sm" onClick={fetchProfile} className="mt-5">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try again
          </Button>
        </div>
      </div>
    );
  }

  const displayName = profile.displayName || profile.username;

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-violet-50/70 via-slate-50 to-slate-50">
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center px-4 pb-12 pt-14 sm:px-6 sm:pt-20">
        {/* Profile Header */}
        <header className="flex w-full flex-col items-center text-center">
          <Avatar
            src={profile.avatarUrl}
            name={displayName}
            size="xl"
            className="h-24 w-24 text-2xl ring-4 ring-white shadow-md shadow-violet-900/10"
          />

          <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {displayName}
          </h1>

          <p className="mt-1 text-sm font-medium text-violet-600">
            @{profile.username}
          </p>

          {profile.bio && (
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              {profile.bio}
            </p>
          )}
        </header>

        {/* Active Links List */}
        <section
          aria-label="Links"
          className="mt-9 w-full space-y-3.5"
        >
          {links.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/80 px-6 py-10 text-center">
              <p className="text-sm font-medium text-slate-500">
                No links have been added yet.
              </p>
            </div>
          ) : (
            links.map((link, idx) => (
              <a
                key={`${link.url}-${idx}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md hover:shadow-violet-900/5 active:translate-y-0"
              >
                <div className="min-w-0 flex-1 text-left">
                  <p className="truncate text-[15px] font-semibold text-slate-900 transition-colors group-hover:text-violet-700">
                    {link.title}
                  </p>
                  {link.description && (
                    <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-slate-500">
                      {link.description}
                    </p>
                  )}
                </div>
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-violet-600"
                  aria-hidden="true"
                />
              </a>
            ))
          )}
        </section>
      </main>

      {/* Subtle Footer Branding */}
      <footer className="pb-8 pt-4 text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-500 shadow-sm transition-colors hover:border-violet-200 hover:text-violet-700"
        >
          <Link2 className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
          Powered by LinkHub
        </Link>
      </footer>
    </div>
  );
};

export default PublicProfilePage;
