import { useState } from 'react';
import { PasswordInput, Select } from '../../components/ui/Form.jsx';
import { Modal } from '../../components/ui/Modal.jsx';
import Button from '../../components/ui/Button.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { api, ApiError } from '../../lib/api.js';
import { validatePasswordChange } from '../../lib/validators.js';
import { RECOVERY_QUESTIONS } from '../../lib/securityQuestions.js';

const EMPTY_PW = { current_password: '', new_password: '', confirm_password: '' };
const EMPTY_RECOVERY = { question_id: '', answer: '', current_password: '' };

export default function AccountSecurity() {
  const toast = useToast();

  const [modal, setModal] = useState(null);
  const [pw, setPw] = useState(EMPTY_PW);
  const [recovery, setRecovery] = useState(EMPTY_RECOVERY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const close = () => { setModal(null); setPw(EMPTY_PW); setRecovery(EMPTY_RECOVERY); setErrors({}); };

  const changePassword = async () => {
    const found = validatePasswordChange(pw);
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try { await api.patch('/profile/password', pw); toast.success('Password changed.'); close(); }
    catch (e) { if (e instanceof ApiError && e.status === 422) setErrors(e.errors); else toast.error(e.message); }
    finally { setBusy(false); }
  };
  const saveRecoveryQuestion = async () => {
    const found = {};
    if (!recovery.question_id) found.question_id = 'Choose a recovery question.';
    if (recovery.answer.trim().length < 3) found.answer = 'Enter an answer with at least 3 characters.';
    if (!recovery.current_password) found.current_password = 'Enter your current password.';
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await api.put('/profile/recovery-question', {
        question_id: Number(recovery.question_id),
        answer: recovery.answer,
        current_password: recovery.current_password,
      });
      toast.success('Recovery question saved.');
      close();
    } catch (e) {
      if (e instanceof ApiError && e.status === 422) setErrors(e.errors);
      else toast.error(e.message);
    } finally { setBusy(false); }
  };
  const Row = ({ title, text, button }) => (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-surface-line py-5">
      <div><p className="text-h3 font-normal">{title}</p>{text && <p className="text-small text-muted">{text}</p>}</div>
      {button}
    </div>
  );

  return (
    <div>
      <p className="font-display text-h2 font-semibold text-secondary-300">Account</p>
      <hr className="mb-8 mt-3 border-surface-line" />
      <h1>Password &amp; security</h1>
      <div className="mt-6 max-w-3xl">
        <Row title="Password" text="Use at least 8 characters with letters and numbers." button={<Button onClick={() => setModal('password')}>Edit</Button>} />
        <Row title="Password recovery question" text="Set up or update the question used to verify your identity if you forget your password." button={<Button onClick={() => setModal('recovery')}>Set question</Button>} />
      </div>

      <Modal open={modal === 'password'} onClose={close} title="Change password"
        footer={<><Button variant="outline" onClick={close} disabled={busy}>Cancel</Button><Button onClick={changePassword} loading={busy}>Save password</Button></>}>
        <form onSubmit={(e) => { e.preventDefault(); changePassword(); }} noValidate className="space-y-4">
          <PasswordInput label="Current password" autoComplete="current-password" value={pw.current_password} error={errors.current_password} onChange={(e) => setPw({ ...pw, current_password: e.target.value })} />
          <PasswordInput label="New password" autoComplete="new-password" value={pw.new_password} error={errors.new_password} onChange={(e) => setPw({ ...pw, new_password: e.target.value })} />
          <PasswordInput label="Confirm new password" autoComplete="new-password" value={pw.confirm_password} error={errors.confirm_password} onChange={(e) => setPw({ ...pw, confirm_password: e.target.value })} />
        </form>
      </Modal>

      <Modal open={modal === 'recovery'} onClose={close} title="Set a recovery question"
        footer={<><Button variant="outline" onClick={close} disabled={busy}>Cancel</Button><Button onClick={saveRecoveryQuestion} loading={busy}>Save question</Button></>}>
        <form onSubmit={(e) => { e.preventDefault(); saveRecoveryQuestion(); }} noValidate className="space-y-4">
          <Select label="Personal question" options={RECOVERY_QUESTIONS} placeholder="Choose a question"
            value={recovery.question_id} error={errors.question_id}
            onChange={(e) => { setRecovery({ ...recovery, question_id: e.target.value }); setErrors({ ...errors, question_id: undefined }); }} required />
          <PasswordInput label="Answer" autoComplete="off" maxLength={72} value={recovery.answer} error={errors.answer}
            onChange={(e) => { setRecovery({ ...recovery, answer: e.target.value }); setErrors({ ...errors, answer: undefined }); }} required />
          <PasswordInput label="Current password" autoComplete="current-password" value={recovery.current_password} error={errors.current_password}
            onChange={(e) => { setRecovery({ ...recovery, current_password: e.target.value }); setErrors({ ...errors, current_password: undefined }); }} required />
          <p className="text-small text-muted">Your answer is stored as a hash and cannot be viewed later. Choose an answer you can reproduce exactly apart from capitalization or extra spaces.</p>
        </form>
      </Modal>
    </div>
  );
}
