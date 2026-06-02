import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { loginSchema } from '../utils/validators';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { CsrfField, HoneypotField } from '../components/ui/FormSecurity';
import { FdicBadge, SecureFooter } from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';

function TwoFactorInput({ onComplete }) {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const refs = useRef([]);

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...digits];
    next[index] = value;
    setDigits(next);
    if (value && index < 5) refs.current[index + 1]?.focus();
    if (next.every((d) => d) && next.join('').length === 6) {
      onComplete(next.join(''));
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex gap-2 justify-center" role="group" aria-label="6-digit verification code">
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          className="w-12 h-14 text-center text-xl font-bold input-field"
          aria-label={`Digit ${i + 1} of 6`}
        />
      ))}
    </div>
  );
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [show2FA, setShow2FA] = useState(false);
  const [twoFAError, setTwoFAError] = useState('');
  const [username, setUsername] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const onSubmit = (data) => {
    setUsername(data.username);
    setShow2FA(true);
  };

  const handle2FA = (code) => {
    if (code === '123456') {
      login(username);
      navigate('/dashboard');
    } else {
      setTwoFAError('Invalid verification code. Please try again.');
    }
  };

  return (
    <>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-serif text-2xl font-bold">S</span>
          </div>
          <h1 className="font-serif text-2xl text-neutral-dark">Online Banking Login</h1>
          <p className="text-gray-600 mt-2">Secure access to your accounts</p>
        </div>

        <div className="card">
          <FdicBadge className="mb-6 justify-center" />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 relative" noValidate>
            <CsrfField />
            <HoneypotField />

            <Input
              label="Username"
              id="username"
              autoComplete="username"
              error={errors.username?.message}
              {...register('username')}
            />
            <Input
              label="Password"
              id="password"
              type="password"
              autoComplete="current-password"
              error={errors.password?.message}
              {...register('password')}
            />

            <label className="flex items-center gap-2 text-sm cursor-pointer min-h-[44px]">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" {...register('rememberDevice')} />
              Remember this device
            </label>

            <Button type="submit" variant="teal" className="w-full" disabled={isSubmitting}>
              Login
            </Button>
          </form>

          <p className="text-center mt-4">
            <Link to="/forgot-password" className="text-primary text-sm hover:underline">Forgot Password?</Link>
          </p>

          <div className="flex items-center gap-2 mt-6 pt-6 border-t text-sm text-gray-600">
            <Lock size={16} className="text-primary flex-shrink-0" aria-hidden="true" />
            <span>This connection is protected by 256-bit SSL encryption.</span>
          </div>
        </div>
        </div>
      </div>

      <Modal isOpen={show2FA} onClose={() => setShow2FA(false)} title="Two-Factor Authentication" size="sm">
        <p className="text-gray-600 text-sm mb-6 text-center">
          Enter the 6-digit code sent to your registered mobile number ending in ••••87
        </p>
        <TwoFactorInput onComplete={handle2FA} />
        {twoFAError && (
          <p role="alert" className="text-red-600 text-sm text-center mt-4">{twoFAError}</p>
        )}
        <p className="text-xs text-gray-400 text-center mt-4">Demo code: 123456</p>
      </Modal>

      <SecureFooter />
    </>
  );
}
