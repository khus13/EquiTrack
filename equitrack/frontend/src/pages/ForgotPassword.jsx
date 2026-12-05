import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/layout/Layouts.jsx';
import { TextInput, PasswordInput, Select } from '../components/ui/Form.jsx';
import { Alert } from '../components/ui/Feedback.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api, ApiError } from '../lib/api.js';
import { homePathFor } from '../lib/constants.js';
import { passwordProblem } from '../lib/validators.js';
import { RECOVERY_QUESTIONS } from '../lib/securityQuestions.js';

const EMPTY_FIELDS = { email: '', question_id: '', answer: '', password: '', confirm_password: '' };

export default function ForgotPassword() {
  const { user, ready } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState(EMPTY_FIELDS);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [complete, setComplete] = useState(false);
  const [busy, setBusy] = useState(false);

  if (ready && user) return <Navigate to={homePathFor(user)} replace />;

  const submit = async (event) => {
    event.preventDefault();
    setErrors({});
    setFormError('');

    const found = {};
    if (!values.email.trim()) found.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) found.email = 'Enter a valid email address.';
    if (!values.question_id) found.question_id = 'Choose your recovery question.';
    if (values.answer.trim().length < 3) found.answer = 'Enter the answer you saved for your recovery question.';
    const problem = passwordProblem(values.password);
    if (problem) found.password = problem;
    if (values.password !== values.confirm_password) found.confirm_password = 'Passwords do not match.';
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }

    setBusy(true);
    try {
      await api.post('/auth/forgot-password', {
        email: values.email.trim(),
        question_id: Number(values.question_id),
        answer: values.answer,
        password: values.password,
        confirm_password: values.confirm_password,
      });
      setComplete(true);
    } catch (error) {
      if (error instanceof ApiError && error.status === 422 && Object.keys(error.errors).length) setErrors(error.errors);
      else setFormError(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell image={false}>
      <main className="flex min-h-[calc(100vh-5rem)] w-full max-w-xl items-center py-8">
        <section className="w-full rounded-card border border-surface-line bg-surface-sunken p-6 shadow-card sm:p-9" aria-labelledby="forgot-password-heading">
          <Link to="/login" className="mb-8 inline-block rounded-xl">
            <img src="/logo.png" alt="EquiTrack" className="h-14 w-auto" />
          </Link>
          <header className="mb-7">
            <p className="mb-2 font-display text-small font-semibold uppercase tracking-[0.16em] text-primary-light">Account recovery</p>
            <h1 id="forgot-password-heading" className="text-[2rem] font-bold leading-tight text-white">Forgot your password?</h1>
            <p className="mt-2 text-neutral-300">
              Verify your account with the personal question you saved, then choose a new password.
            </p>
          </header>

          {formError && <Alert type="error" className="mb-5">{formError}</Alert>}
          {complete ? (
            <div className="space-y-5">
              <Alert type="success">
                Your password has been updated. You can now sign in with your new password.
              </Alert>
              <Button type="button" className="w-full" onClick={() => navigate('/login', { replace: true })}>Back to sign in</Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-5" aria-label="Reset password">
              <TextInput label="Email" type="email" autoComplete="email" placeholder="name@usc.edu.ph"
                value={values.email} onChange={(event) => { setValues((current) => ({ ...current, email: event.target.value })); setErrors((current) => ({ ...current, email: undefined })); }}
                error={errors.email} required />
              <Select label="Personal question" options={RECOVERY_QUESTIONS} placeholder="Choose your recovery question"
                value={values.question_id} onChange={(event) => { setValues((current) => ({ ...current, question_id: event.target.value })); setErrors((current) => ({ ...current, question_id: undefined })); }}
                error={errors.question_id} required />
              <PasswordInput label="Answer" autoComplete="off" maxLength={72}
                value={values.answer} onChange={(event) => { setValues((current) => ({ ...current, answer: event.target.value })); setErrors((current) => ({ ...current, answer: undefined })); }}
                error={errors.answer} required />
              <PasswordInput label="New password" autoComplete="new-password" placeholder="At least 8 characters, letters and numbers"
                value={values.password} onChange={(event) => { setValues((current) => ({ ...current, password: event.target.value })); setErrors((current) => ({ ...current, password: undefined })); }}
                error={errors.password} required />
              <PasswordInput label="Confirm new password" autoComplete="new-password" value={values.confirm_password}
                onChange={(event) => { setValues((current) => ({ ...current, confirm_password: event.target.value })); setErrors((current) => ({ ...current, confirm_password: undefined })); }}
                error={errors.confirm_password} required />
              <p className="text-small text-muted">If you have not configured a recovery question, contact an administrator for help accessing your account.</p>
              <Button type="submit" size="lg" loading={busy} className="w-full">Verify and reset password</Button>
            </form>
          )}

          {!complete && (
            <p className="mt-6 border-t border-surface-line pt-5 text-center text-small text-neutral-300">
              Remember your password? <Link to="/login" className="font-semibold text-primary-light underline underline-offset-4 hover:text-accent">Sign in</Link>
            </p>
          )}
        </section>
      </main>
    </AuthShell>
  );
}
