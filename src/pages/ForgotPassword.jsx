import { Link } from 'react-router-dom';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { CsrfField, HoneypotField } from '../components/ui/FormSecurity';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { forgotPasswordSchema } from '../utils/validators';
import { useToast } from '../hooks/useToast';

export default function ForgotPassword() {
  const { addToast } = useToast();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = () => {
    addToast('Password reset instructions sent to your email.', 'success');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md card">
        <h1 className="font-serif text-2xl mb-2">Forgot Password</h1>
        <p className="text-gray-600 text-sm mb-6">Enter your details to receive reset instructions.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 relative">
          <CsrfField />
          <HoneypotField />
          <Input label="Username" error={errors.username?.message} {...register('username')} />
          <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
          <Button type="submit" variant="teal" className="w-full">Send Reset Link</Button>
        </form>
        <p className="text-center mt-4 text-sm">
          <Link to="/login" className="text-primary hover:underline">Back to Login</Link>
        </p>
      </div>
    </div>
  );
}
