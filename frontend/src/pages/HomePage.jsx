import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  Globe,
  Layers,
  Link2,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const features = [
  {
    icon: Zap,
    title: 'Instant Setup',
    description:
      'Claim your unique @username URL in seconds and share it across every bio, post, and portfolio.',
  },
  {
    icon: Layers,
    title: 'Effortless Organization',
    description:
      'Add, edit, reorder, or temporarily pause links anytime without breaking your public profile.',
  },
  {
    icon: ShieldCheck,
    title: 'Private & Secure',
    description:
      'Built with HttpOnly JWT authentication and strict ownership controls so only you manage your hub.',
  },
];

const previewLinks = [
  { title: 'Portfolio Website', subtitle: 'Design & engineering case studies' },
  { title: 'GitHub', subtitle: 'Open-source projects & tools' },
  { title: 'Read My Blog', subtitle: 'Notes on building modern web apps' },
  { title: 'Book a Call', subtitle: 'Available for freelance projects' },
];

const HomePage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-violet-50/80 via-white to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-violet-200/35 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-violet-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Your personal link hub, simplified
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              One clean link for{' '}
              <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                everything you share
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Bring your website, socials, projects, and contact links together
              on a single fast, mobile-ready page — with full control over what
              visitors see.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to={isAuthenticated ? '/dashboard' : '/register'}>
                <Button size="lg" className="w-full sm:w-auto">
                  {isAuthenticated ? 'Go to Dashboard' : 'Claim your LinkHub'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              {!isAuthenticated && (
                <Link to="/login">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    Log in to your account
                  </Button>
                </Link>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-violet-500" aria-hidden="true" />
                Free custom URL
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-violet-500" aria-hidden="true" />
                Secure cookie auth
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-violet-500" aria-hidden="true" />
                Mobile-first design
              </span>
            </div>
          </div>

          {/* Preview Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-violet-950/5">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-xl font-bold text-white shadow-md shadow-violet-600/25">
                  AM
                </div>
                <h2 className="mt-3 text-lg font-bold text-slate-900">
                  Alex Morgan
                </h2>
                <p className="text-sm font-medium text-violet-600">
                  linkhub.app/alexmorgan
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  Product designer & full-stack developer sharing tools, guides,
                  and experiments.
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                {previewLinks.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 transition-colors hover:border-violet-300 hover:bg-violet-50/50"
                  >
                    <div className="text-left">
                      <p className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500">{item.subtitle}</p>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-slate-400">
                <Link2 className="h-3 w-3 text-violet-500" aria-hidden="true" />
                Powered by LinkHub
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Focused, fast, and built to showcase your most important links
            clearly on any screen.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-violet-600 px-6 py-10 text-center text-white shadow-lg shadow-violet-600/20 sm:px-10 md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Ready to create your LinkHub?
            </h2>
            <p className="mt-1.5 text-sm text-violet-100 sm:text-base">
              Pick your username and launch your personal link page in under a
              minute.
            </p>
          </div>
          <Link to={isAuthenticated ? '/dashboard' : '/register'}>
            <Button
              variant="secondary"
              size="lg"
              className="border-transparent bg-white text-violet-700 hover:bg-violet-50"
            >
              {isAuthenticated ? 'Open Dashboard' : 'Create Free Account'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} LinkHub. Built with the MERN stack.
      </footer>
    </div>
  );
};

export default HomePage;
