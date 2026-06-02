import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertTriangle, Phone, Mail, Shield, Eye, MessageSquare } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { TextareaField } from '../components/ui/FormFields';
import { Button } from '../components/ui/Button';
import { CsrfField, HoneypotField } from '../components/ui/FormSecurity';
import { fraudReportSchema } from '../utils/validators';
import { useToast } from '../hooks/useToast';
import { PublicFooter } from '../components/layout/Footer';

const scamTypes = [
  { icon: Mail, title: 'Phishing', description: 'Fraudulent emails mimicking Sagicor Bank, containing links to fake websites designed to steal your credentials.' },
  { icon: Phone, title: 'Vishing', description: 'Phone calls from scammers posing as bank representatives, requesting sensitive account information or PINs.' },
  { icon: MessageSquare, title: 'Smishing', description: 'Text messages with urgent requests to click links or call numbers, often claiming suspicious account activity.' },
];

const steps = [
  'Do not respond to the suspicious communication or click any links.',
  'Contact Sagicor Bank immediately using the number on the back of your card or our official website.',
  'Change your online banking password if you may have shared any information.',
  'Report the incident to the Jamaica Constabulary Force Cybercrime Unit.',
  'Monitor your accounts closely for unauthorized transactions.',
];

export default function FraudEducation() {
  const { addToast } = useToast();
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(fraudReportSchema),
  });

  const onSubmit = () => {
    addToast('Fraud report submitted. Our security team will contact you within 24 hours.', 'success');
    reset();
  };

  return (
    <>
      <div className="bg-amber-500 text-white py-8" role="alert">
        <div className="max-w-4xl mx-auto px-4 flex items-center gap-4">
          <AlertTriangle size={40} aria-hidden="true" />
          <div>
            <h1 className="font-serif text-2xl md:text-3xl">Fraud &amp; Security Education</h1>
            <p className="text-amber-100 mt-1">Stay informed. Stay protected.</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        <section aria-labelledby="contact-heading">
          <div className="flex items-start gap-4">
            <Shield className="text-primary flex-shrink-0 mt-1" size={28} aria-hidden="true" />
            <div>
              <h2 id="contact-heading" className="font-serif text-xl mb-3">How We Contact You</h2>
              <ul className="space-y-2 text-gray-700">
                <li>We will <strong>never</strong> ask for your password, PIN, or one-time verification codes.</li>
                <li>We will <strong>never</strong> request remote access to your computer or mobile device.</li>
                <li>Official communications come from @sagicorjamaica.com email addresses only.</li>
                <li>We may call to verify suspicious transactions, but will never ask for full card numbers.</li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="scams-heading">
          <h2 id="scams-heading" className="font-serif text-xl mb-6">Common Scam Types</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {scamTypes.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card">
                <Icon size={28} className="text-primary mb-3" aria-hidden="true" />
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="targeted-heading">
          <h2 id="targeted-heading" className="font-serif text-xl mb-4">What To Do If You&apos;re Targeted</h2>
          <ol className="space-y-3">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">{i + 1}</span>
                <span className="text-gray-700 pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="report-heading" className="card">
          <h2 id="report-heading" className="font-serif text-xl mb-4">Report Fraud</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 relative max-w-lg">
            <CsrfField />
            <HoneypotField />
            <Input label="Full Name" error={errors.name?.message} {...register('name')} />
            <Input label="Account Number (masked)" placeholder="****1234" error={errors.accountNumber?.message} {...register('accountNumber')} />
            <TextareaField label="Incident Description" error={errors.description?.message} {...register('description')} />
            <Button type="submit" variant="teal">Submit Report</Button>
          </form>
        </section>

        <div className="text-center">
          <a href="#" className="inline-flex items-center gap-2 text-primary font-medium hover:underline min-h-[44px]">
            <Eye size={18} aria-hidden="true" />
            Download Our Fraud Prevention Guide (PDF)
          </a>
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
