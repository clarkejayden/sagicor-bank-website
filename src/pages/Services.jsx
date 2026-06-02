import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  UserPlus, FileText, Bell, MessageSquare, Ban, FileCheck, BarChart3,
  PiggyBank, BookOpen,
} from 'lucide-react';
import { Sidebar } from '../components/layout/Sidebar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { TextareaField } from '../components/ui/FormFields';
import { CsrfField, HoneypotField } from '../components/ui/FormSecurity';
import { serviceFormSchema } from '../utils/validators';
import { useToast } from '../hooks/useToast';
import { PublicFooter } from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';

const services = [
  { icon: UserPlus, title: 'Open New Account', description: 'Start your banking journey with a new personal or business account.', slug: 'open-account' },
  { icon: PiggyBank, title: 'Open New Certificate of Deposit', description: 'Lock in competitive rates with a fixed-term deposit account.' },
  { icon: BookOpen, title: 'Cheque Book Order', description: 'Request a new cheque book for your current account.' },
  { icon: FileText, title: 'E-Statement', description: 'Enroll in paperless statements for easy online access.' },
  { icon: Bell, title: 'Create Alerts', description: 'Set up balance and transaction alerts for your accounts.' },
  { icon: MessageSquare, title: 'SMS Banking Configuration', description: 'Configure SMS notifications for account activity.' },
  { icon: Ban, title: 'Stop Cheque Payment', description: 'Request to stop payment on an issued cheque.' },
  { icon: FileCheck, title: "Request Manager's Cheque", description: 'Order a manager\'s cheque for secure large payments.' },
  { icon: BarChart3, title: 'Personal Financial Summary', description: 'Generate a comprehensive overview of your finances.' },
];

function ServiceFormModal({ isOpen, onClose, title }) {
  const { addToast } = useToast();
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(serviceFormSchema),
  });

  const onSubmit = () => {
    addToast(`${title} request submitted successfully.`, 'success');
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 relative">
        <CsrfField />
        <HoneypotField />
        <Input label="Full Name" error={errors.name?.message} {...register('name')} />
        <Input label="Account Number" error={errors.accountNumber?.message} {...register('accountNumber')} />
        <TextareaField label="Notes (optional)" error={errors.notes?.message} {...register('notes')} />
        <Button type="submit" variant="teal" className="w-full">Submit Request</Button>
      </form>
    </Modal>
  );
}

export default function Services() {
  const { isAuthenticated } = useAuth();
  const [modal, setModal] = useState(null);

  const content = (
    <div className={isAuthenticated ? 'flex-1 p-4 md:p-6 lg:p-8' : 'max-w-7xl mx-auto px-4 py-12'}>
      <h1 className="font-serif text-2xl md:text-3xl mb-2">Services</h1>
      <p className="text-gray-600 mb-8">Manage your banking services online</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(({ icon: Icon, title, description }) => (
          <Card key={title} className="flex flex-col hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Icon size={24} className="text-primary" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-lg mb-2">{title}</h3>
            <p className="text-sm text-gray-600 flex-1 mb-4">{description}</p>
            <Button variant="teal" onClick={() => setModal(title)}>Get Started</Button>
          </Card>
        ))}
      </div>

      <ServiceFormModal isOpen={!!modal} onClose={() => setModal(null)} title={modal || ''} />
    </div>
  );

  if (isAuthenticated) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)]">
        <Sidebar />
        {content}
      </div>
    );
  }

  return (
    <>
      {content}
      <PublicFooter />
    </>
  );
}
