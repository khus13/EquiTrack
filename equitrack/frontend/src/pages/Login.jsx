import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/layout/Layouts.jsx';
import { TextInput, PasswordInput } from '../components/ui/Form.jsx';
import { Alert } from '../components/ui/Feedback.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { validateLogin } from '../lib/validators.js';
import { hasRole, homePathFor } from '../lib/constants.js';
import { ApiError } from '../lib/api.js';
import { IconCheck, IconClipboard, IconWrench } from '../components/ui/Icons.jsx';

export default function Login() {
  const { user, ready, login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const destinationFor = (account) => hasRole(account, 'admin')
    ? homePathFor(account)
    : location.state?.from || homePathFor(account);
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  // already signed in? go to your home page
  if (ready && user) return <Navigate to={destinationFor(user)} replace />;

  const set = (k) => (e) => { setValues((v) => ({ ...v, [k]: e.target.value })); setErrors((x) => ({ ...x, [k]: undefined })); };

  const submit = async (e) => {
    e.preventDefault();
    setFormError('');
    const found = validateLogin(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      const u = await login(values.email.trim(), values.password);
      toast.success(`Welcome back, ${u.first_name}!`);
      navigate(destinationFor(u), { replace: true });
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) setErrors(err.errors);
      else setFormError(err.message);
    } finally { setBusy(false); }
  };

  return (
    <AuthShell image={false}>
      <main className="grid min-h-[calc(100vh-5rem)] w-full max-w-7xl items-center gap-10 py-4 lg:grid-cols-[1fr_0.85fr] lg:gap-16 xl:gap-24">
        <section className="flex h-full flex-col justify-center" aria-labelledby="login-heading">
          <div className="mb-12 flex items-center justify-between gap-6">
            <Link
              to={user ? homePathFor(user) : '/'}
              aria-label="EquiTrack home"
              className="rounded-xl"
            >
              <img src="/logo.png" alt="EquiTrack" className="h-16 w-auto sm:h-[4.5rem]" />
            </Link>
            <span className="rounded-full border border-surface-line px-3 py-1.5 text-tiny font-medium tracking-wide text-neutral-300">
              CAMPUS EQUIPMENT TRACKING
            </span>
          </div>

          <p className="mb-4 font-display text-small font-semibold uppercase tracking-[0.18em] text-primary-light">
            University of San Carlos
          </p>
          <h1 id="login-heading" className="max-w-2xl text-[2.5rem] font-bold leading-[1.08] text-white sm:text-[3.5rem]">
            Keep campus equipment <span className="text-accent">working.</span>
          </h1>
          <p className="mt-5 max-w-xl text-h3 font-normal leading-relaxed text-neutral-300">
            One place to report issues, follow repairs, and find equipment across campus.
          </p>

          <ol className="mt-10 grid gap-5 border-t border-surface-line pt-6 sm:grid-cols-3 lg:mt-14">
            {[
              { title: 'Report', detail: 'Share an issue', Icon: IconClipboard },
              { title: 'Repair', detail: 'See work progress', Icon: IconWrench },
              { title: 'Track', detail: 'Follow the outcome', Icon: IconCheck },
            ].map(({ title, detail, Icon }, index) => (
              <li key={title} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="h-[1.125rem] w-[1.125rem]" />
                </span>
                <div>
                  <p className="font-display font-semibold text-white">
                    <span className="mr-1.5 text-small text-muted">0{index + 1}</span>
                    {title}
                  </p>
                  <p className="mt-0.5 text-small text-muted">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="w-full rounded-card border border-surface-line bg-surface-sunken p-6 shadow-card sm:p-9 lg:p-10" aria-labelledby="signin-heading">
          <header className="mb-8">
            <p className="mb-2 font-display text-small font-semibold uppercase tracking-[0.16em] text-primary-light">
              Your workspace
            </p>
            <h2 id="signin-heading" className="text-[2rem] font-bold leading-tight text-white">
              Sign in
            </h2>
            <p className="mt-2 text-neutral-300">Access your account and campus reports.</p>
          </header>

          <form onSubmit={submit} noValidate className="space-y-5" aria-label="Log in">
            {formError && <Alert type="error">{formError}</Alert>}
            <TextInput
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="123456789@usc.edu.ph"
              value={values.email}
              onChange={set('email')}
              error={errors.email}
              required
            />
            <PasswordInput
              label="Password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={values.password}
              onChange={set('password')}
              error={errors.password}
              required
            />
            <div className="-mt-2 text-right">
              <Link to="/forgot-password" className="text-small font-semibold text-primary-light underline underline-offset-4 hover:text-accent">
                Forgot password?
              </Link>
            </div>
            <Button type="submit" size="lg" loading={busy} className="mt-2 w-full">
              Sign in
            </Button>
          </form>

          <p className="mt-7 border-t border-surface-line pt-5 text-center text-small text-neutral-300">
            New to EquiTrack?{' '}
            <Link
              to="/register"
              className="font-semibold text-primary-light underline underline-offset-4 hover:text-accent"
            >
              Create an account
            </Link>
          </p>
        </section>
      </main>
    </AuthShell>
  );
}
