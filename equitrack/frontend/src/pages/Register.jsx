import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/layout/Layouts.jsx';
import { TextInput, PasswordInput, Select } from '../components/ui/Form.jsx';
import { Alert } from '../components/ui/Feedback.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { validateRegister } from '../lib/validators.js';
import { homePathFor } from '../lib/constants.js';
import { ApiError } from '../lib/api.js';
import { IconCheck, IconClipboard, IconWrench } from '../components/ui/Icons.jsx';
import { RECOVERY_QUESTIONS } from '../lib/securityQuestions.js';

export default function Register() {
  const { user, ready, register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [values, setValues] = useState({ first_name: '', last_name: '', email: '', question_id: '', answer: '', password: '', confirm_password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  if (ready && user) return <Navigate to={homePathFor(user)} replace />;

  const set = (k) => (e) => { setValues((v) => ({ ...v, [k]: e.target.value })); setErrors((x) => ({ ...x, [k]: undefined })); };

  const submit = async (e) => {
    e.preventDefault();
    setFormError('');
    const found = validateRegister(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      const u = await register({ ...values, email: values.email.trim(), first_name: values.first_name.trim(), last_name: values.last_name.trim() });
      toast.success('Account created. Welcome to EquiTrack!');
      navigate(homePathFor(u), { replace: true });
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) { setErrors(err.errors); setFormError(err.message); }
      else setFormError(err.message);
    } finally { setBusy(false); }
  };

  return (
    <AuthShell image={false}>
      <main className="grid min-h-[calc(100vh-5rem)] w-full max-w-7xl items-center gap-10 py-4 lg:grid-cols-[1fr_0.85fr] lg:gap-16 xl:gap-24">
        <section className="flex h-full flex-col justify-center" aria-labelledby="register-heading">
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
          <h1 id="register-heading" className="max-w-2xl text-[2.5rem] font-bold leading-[1.08] text-white sm:text-[3.5rem]">
            A better way to care for campus equipment.
          </h1>
          <p className="mt-5 max-w-xl text-h3 font-normal leading-relaxed text-neutral-300">
            Create an account to report issues, follow repairs, and find equipment across campus.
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

        <section className="w-full rounded-card border border-surface-line bg-surface-sunken p-6 shadow-card sm:p-9 lg:p-10" aria-labelledby="create-account-heading">
          <header className="mb-7">
            <p className="mb-2 font-display text-small font-semibold uppercase tracking-[0.16em] text-primary-light">
              Get started
            </p>
            <h2 id="create-account-heading" className="text-[2rem] font-bold leading-tight text-white">
              Create account
            </h2>
            <p className="mt-2 text-neutral-300">Set up your EquiTrack account.</p>
          </header>

          <form onSubmit={submit} noValidate className="space-y-4" aria-label="Create account">
            {formError && <Alert type="error">{formError}</Alert>}
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="First name" autoComplete="given-name" placeholder="Juan" value={values.first_name} onChange={set('first_name')} error={errors.first_name} required />
              <TextInput label="Last name" autoComplete="family-name" placeholder="Dela Cruz" value={values.last_name} onChange={set('last_name')} error={errors.last_name} required />
            </div>
            <TextInput label="Email" type="email" autoComplete="email" placeholder="juandelacruz@usc.edu.ph" value={values.email} onChange={set('email')} error={errors.email} required />
            <Select label="Password recovery question" options={RECOVERY_QUESTIONS} placeholder="Choose a personal question"
              value={values.question_id} onChange={set('question_id')} error={errors.question_id} required />
            <PasswordInput label="Answer" autoComplete="off" maxLength={72} value={values.answer} onChange={set('answer')} error={errors.answer} required />
            <p className="text-small text-muted">You will need this answer to verify your identity if you forget your password.</p>
            <PasswordInput label="Password" autoComplete="new-password" placeholder="At least 8 characters, letters and numbers" value={values.password} onChange={set('password')} error={errors.password} required />
            <PasswordInput label="Confirm password" autoComplete="new-password" placeholder="Type it again" value={values.confirm_password} onChange={set('confirm_password')} error={errors.confirm_password} required />
            <Button type="submit" size="lg" loading={busy} className="w-full">
              Create account
            </Button>
          </form>

          <p className="mt-6 border-t border-surface-line pt-5 text-center text-small text-neutral-300">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-primary-light underline underline-offset-4 hover:text-accent"
            >
              Sign in
            </Link>
          </p>
        </section>
      </main>
    </AuthShell>
  );
}
