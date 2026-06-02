import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocation, useNavigate, Routes, Route } from 'react-router-dom';
import { Pencil, Trash2, Eye } from 'lucide-react';
import { Sidebar } from '../components/layout/Sidebar';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { SelectField } from '../components/ui/FormFields';
import { CsrfField, HoneypotField } from '../components/ui/FormSecurity';
import { transferSchema, payeeSchema } from '../utils/validators';
import { mockAccounts } from '../data/mockAccounts';
import { mockPayees as initialPayees } from '../data/mockPayees';
import { formatJMD } from '../utils/formatCurrency';
import { useToast } from '../hooks/useToast';

const mockPayees = initialPayees;

function MakeTransfer() {
  const { addToast } = useToast();
  const [step, setStep] = useState('form');
  const [formData, setFormData] = useState(null);

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(transferSchema),
    defaultValues: { transferDate: new Date().toISOString().split('T')[0] },
  });

  const fromAccount = watch('fromAccount');
  const selectedAccount = mockAccounts.find((a) => a.id === fromAccount);

  const onReview = (data) => {
    if (selectedAccount && data.amount > selectedAccount.balance) {
      addToast('Amount exceeds available balance.', 'error');
      return;
    }
    setFormData(data);
    setStep('review');
  };

  const onConfirm = () => {
    addToast('Transfer completed successfully!', 'success');
    setStep('form');
    setFormData(null);
  };

  if (step === 'review' && formData) {
    const from = mockAccounts.find((a) => a.id === formData.fromAccount);
    const to = mockPayees.find((p) => p.id === formData.toAccount) || { name: formData.toAccount };
    return (
      <Card>
        <CardHeader><CardTitle>Review Transfer</CardTitle></CardHeader>
        <dl className="space-y-3 text-sm mb-6">
          <div className="flex justify-between"><dt className="text-gray-500">From</dt><dd className="font-medium">{from?.name}</dd></div>
          <div className="flex justify-between"><dt className="text-gray-500">To</dt><dd className="font-medium">{to.name}</dd></div>
          <div className="flex justify-between"><dt className="text-gray-500">Amount</dt><dd className="font-medium text-primary">{formatJMD(formData.amount)}</dd></div>
          <div className="flex justify-between"><dt className="text-gray-500">Date</dt><dd>{formData.transferDate}</dd></div>
          {formData.description && (
            <div className="flex justify-between"><dt className="text-gray-500">Reference</dt><dd>{formData.description}</dd></div>
          )}
        </dl>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setStep('form')}>Back</Button>
          <Button variant="teal" onClick={onConfirm}>Confirm</Button>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader><CardTitle>Make a Transfer</CardTitle></CardHeader>
      <form onSubmit={handleSubmit(onReview)} className="space-y-4 relative max-w-lg">
        <CsrfField />
        <HoneypotField />
        <SelectField label="From Account" error={errors.fromAccount?.message} {...register('fromAccount')}>
          <option value="">Select account</option>
          {mockAccounts.filter((a) => a.balance > 0).map((a) => (
            <option key={a.id} value={a.id}>{a.name} — {formatJMD(a.balance)}</option>
          ))}
        </SelectField>
        <SelectField label="To Account / Payee" error={errors.toAccount?.message} {...register('toAccount')}>
          <option value="">Select payee</option>
          {mockPayees.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
          <option value="new">+ Add New Payee</option>
        </SelectField>
        <Input label="Amount (JMD)" type="number" step="0.01" error={errors.amount?.message} {...register('amount')} />
        <Input label="Transfer Date" type="date" error={errors.transferDate?.message} {...register('transferDate')} />
        <Input label="Description / Reference" {...register('description')} />
        <Button type="submit" variant="teal">Review Transfer</Button>
      </form>
    </Card>
  );
}

function ManagePayees() {
  const { addToast } = useToast();
  const [payees, setPayees] = useState(initialPayees);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm({
    resolver: zodResolver(payeeSchema),
  });

  const openAdd = () => { setEditId(null); reset(); setShowModal(true); };
  const openEdit = (payee) => {
    setEditId(payee.id);
    setValue('name', payee.name);
    setValue('email', payee.email);
    setValue('phone', payee.phone);
    setValue('accountNumber', payee.accountNumber);
    setShowModal(true);
  };

  const onSubmit = (data) => {
    if (editId) {
      setPayees((prev) => prev.map((p) => (p.id === editId ? { ...p, ...data } : p)));
      addToast('Payee updated successfully.', 'success');
    } else {
      setPayees((prev) => [...prev, { id: `payee-${Date.now()}`, ...data, active: true }]);
      addToast('Payee added successfully.', 'success');
    }
    setShowModal(false);
    reset();
  };

  const toggleActive = (id) => {
    setPayees((prev) => prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)));
  };

  const deletePayee = (id) => {
    setPayees((prev) => prev.filter((p) => p.id !== id));
    addToast('Payee deleted.', 'warning');
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Manage Payees</CardTitle>
          <Button variant="teal" onClick={openAdd}>Add New Payee</Button>
        </div>
      </CardHeader>
      <div className="table-scroll">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-gray-500 bg-gray-50">
              <th className="py-3 px-3 font-medium">Payee Name</th>
              <th className="py-3 px-3 font-medium">Email</th>
              <th className="py-3 px-3 font-medium">Phone</th>
              <th className="py-3 px-3 font-medium">Active</th>
              <th className="py-3 px-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {payees.map((payee) => (
              <tr key={payee.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-3 sticky left-0 bg-white font-medium">{payee.name}</td>
                <td className="py-3 px-3">{payee.email}</td>
                <td className="py-3 px-3">{payee.phone}</td>
                <td className="py-3 px-3">
                  <input
                    type="checkbox"
                    checked={payee.active}
                    onChange={() => toggleActive(payee.id)}
                    className="w-5 h-5 rounded text-primary focus:ring-primary"
                    aria-label={`${payee.name} active status`}
                  />
                </td>
                <td className="py-3 px-3">
                  <div className="flex gap-1">
                    <button type="button" onClick={() => openEdit(payee)} className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded hover:bg-gray-100" aria-label={`Edit ${payee.name}`}>
                      <Pencil size={18} className="text-primary" />
                    </button>
                    <button type="button" onClick={() => openEdit(payee)} className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded hover:bg-gray-100" aria-label={`View ${payee.name}`}>
                      <Eye size={18} className="text-gray-500" />
                    </button>
                    <button type="button" onClick={() => deletePayee(payee.id)} className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded hover:bg-red-50" aria-label={`Delete ${payee.name}`}>
                      <Trash2 size={18} className="text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editId ? 'Edit Payee' : 'Add New Payee'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 relative">
          <CsrfField />
          <HoneypotField />
          <Input label="Payee Name" error={errors.name?.message} {...register('name')} />
          <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
          <Input label="Phone" error={errors.phone?.message} {...register('phone')} />
          <Input label="Account Number" error={errors.accountNumber?.message} {...register('accountNumber')} />
          <Button type="submit" variant="teal" className="w-full">{editId ? 'Update Payee' : 'Add Payee'}</Button>
        </form>
      </Modal>
    </Card>
  );
}

function TransfersContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const isPayees = location.pathname.includes('/payees');

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <h1 className="font-serif text-2xl md:text-3xl mb-6">Transfers &amp; Payees</h1>

      <div className="flex gap-2 mb-6" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={!isPayees}
          onClick={() => navigate('/transfers')}
          className={`px-4 py-2.5 rounded-lg text-sm font-medium min-h-[44px] ${!isPayees ? 'bg-primary text-white' : 'bg-white border hover:bg-gray-50'}`}
        >
          Make a Transfer
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isPayees}
          onClick={() => navigate('/transfers/payees')}
          className={`px-4 py-2.5 rounded-lg text-sm font-medium min-h-[44px] ${isPayees ? 'bg-primary text-white' : 'bg-white border hover:bg-gray-50'}`}
        >
          Manage Payees
        </button>
      </div>

      <Routes>
        <Route index element={<MakeTransfer />} />
        <Route path="payees" element={<ManagePayees />} />
      </Routes>
    </div>
  );
}

export default function Transfers() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <TransfersContent />
    </div>
  );
}
