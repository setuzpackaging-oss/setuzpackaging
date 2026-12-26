import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../data/packagingData';

interface QuoteFormProps {
  selectedProduct: string;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  quantity: string;
  details: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function QuoteForm({ selectedProduct }: QuoteFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: selectedProduct || PRODUCTS[0].title,
    quantity: '',
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedProduct) {
      setForm((prev) => ({ ...prev, product: selectedProduct }));
      setSubmittedRef(null);
    }
  }, [selectedProduct]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.company.trim()) next.company = 'Please enter your company or brand name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid work email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.quantity.trim()) next.quantity = 'Estimated order quantity is required.';
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    const refNumber = `SP-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    const message = [
      'New Packaging Quote Request - SetuzPackaging',
      `Reference: ${refNumber}`,
      '',
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Packaging Category: ${form.product}`,
      `Estimated Quantity: ${form.quantity}`,
      form.details.trim() ? `Details: ${form.details}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/918956002727?text=${encodeURIComponent(message)}`,
      '_blank'
    );

    setSubmittedRef(refNumber);
  };

  if (submittedRef) {
    return (
      <div className="rounded-xl border border-[#D1E0E4] bg-white p-8 sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EDF5F7] text-[#003E53]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-[#0D2B36]">
          Quote request ready on WhatsApp
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[#4B6470]">
          Thank you, <span className="font-semibold text-[#0D2B36]">{form.name}</span>. WhatsApp
          has opened with your requirement for{' '}
          <span className="font-semibold text-[#0D2B36]">{form.product}</span> ({form.quantity}).
          Please press send in WhatsApp to share it with our team.
        </p>

        <div className="mt-6 border-y border-[#D1E0E4] py-4 text-sm text-[#4B6470]">
          <div className="flex items-center justify-between gap-4">
            <span>Inquiry reference</span>
            <span className="font-semibold text-[#003E53] tabular-nums">{submittedRef}</span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-4">
            <span>Company</span>
            <span className="font-medium text-[#0D2B36]">{form.company}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setForm((prev) => ({
              ...prev,
              quantity: '',
              details: '',
            }));
          }}
          className="mt-6 inline-flex items-center justify-center rounded-md border border-[#003E53] px-5 py-2.5 text-sm font-semibold text-[#003E53] transition-colors hover:bg-[#003E53] hover:text-white"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#D1E0E4] bg-white p-5 sm:p-8 lg:p-10"
    >
      <div className="mb-6">
        <h3 className="font-display text-xl font-bold text-[#0D2B36]">
          Request a manufacturing quote
        </h3>
        <p className="mt-1 text-sm text-[#4B6470]">
          Tell us about your packaging format, quantity, and target timeline.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="block text-sm font-medium text-[#0D2B36]">
            Full name
          </label>
          <input
            id="quote-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="e.g. Rohan Deshmukh"
            className={`mt-1.5 w-full rounded-md border bg-[#F4F8F9] px-3.5 py-2.5 text-base sm:text-sm text-[#0D2B36] placeholder:text-[#6B7C96] transition-colors focus:border-[#003E53] focus:bg-white focus:outline-none ${
              errors.name ? 'border-[#9F2B2B]' : 'border-[#D1E0E4]'
            }`}
          />
          {errors.name && <p className="mt-1 text-xs text-[#9F2B2B]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="quote-company" className="block text-sm font-medium text-[#0D2B36]">
            Company name
          </label>
          <input
            id="quote-company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(e) => handleChange('company', e.target.value)}
            placeholder="e.g. Deccan Foods Pvt. Ltd."
            className={`mt-1.5 w-full rounded-md border bg-[#F4F8F9] px-3.5 py-2.5 text-base sm:text-sm text-[#0D2B36] placeholder:text-[#6B7C96] transition-colors focus:border-[#003E53] focus:bg-white focus:outline-none ${
              errors.company ? 'border-[#9F2B2B]' : 'border-[#D1E0E4]'
            }`}
          />
          {errors.company && <p className="mt-1 text-xs text-[#9F2B2B]">{errors.company}</p>}
        </div>

        <div>
          <label htmlFor="quote-email" className="block text-sm font-medium text-[#0D2B36]">
            Work email
          </label>
          <input
            id="quote-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="procurement@company.com"
            className={`mt-1.5 w-full rounded-md border bg-[#F4F8F9] px-3.5 py-2.5 text-base sm:text-sm text-[#0D2B36] placeholder:text-[#6B7C96] transition-colors focus:border-[#003E53] focus:bg-white focus:outline-none ${
              errors.email ? 'border-[#9F2B2B]' : 'border-[#D1E0E4]'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-[#9F2B2B]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-sm font-medium text-[#0D2B36]">
            Phone number
          </label>
          <input
            id="quote-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={`mt-1.5 w-full rounded-md border bg-[#F4F8F9] px-3.5 py-2.5 text-base sm:text-sm text-[#0D2B36] placeholder:text-[#6B7C96] transition-colors focus:border-[#003E53] focus:bg-white focus:outline-none ${
              errors.phone ? 'border-[#9F2B2B]' : 'border-[#D1E0E4]'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-[#9F2B2B]">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="quote-product" className="block text-sm font-medium text-[#0D2B36]">
            Packaging category
          </label>
          <select
            id="quote-product"
            value={form.product}
            onChange={(e) => handleChange('product', e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#D1E0E4] bg-[#F4F8F9] px-3.5 py-2.5 text-base sm:text-sm text-[#0D2B36] transition-colors focus:border-[#003E53] focus:bg-white focus:outline-none"
          >
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.title}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quote-qty" className="block text-sm font-medium text-[#0D2B36]">
            Estimated quantity
          </label>
          <input
            id="quote-qty"
            type="text"
            value={form.quantity}
            onChange={(e) => handleChange('quantity', e.target.value)}
            placeholder="e.g. 10,000 units / month"
            className={`mt-1.5 w-full rounded-md border bg-[#F4F8F9] px-3.5 py-2.5 text-base sm:text-sm text-[#0D2B36] placeholder:text-[#6B7C96] transition-colors focus:border-[#003E53] focus:bg-white focus:outline-none ${
              errors.quantity ? 'border-[#9F2B2B]' : 'border-[#D1E0E4]'
            }`}
          />
          {errors.quantity && <p className="mt-1 text-xs text-[#9F2B2B]">{errors.quantity}</p>}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="quote-details" className="block text-sm font-medium text-[#0D2B36]">
          Dimensions, GSM, or special finish notes{' '}
          <span className="font-normal text-[#6B7C96]">(optional)</span>
        </label>
        <textarea
          id="quote-details"
          rows={3}
          value={form.details}
          onChange={(e) => handleChange('details', e.target.value)}
          placeholder="Box size (L × W × H mm), ply/GSM, foil stamping, food-grade requirement, delivery city..."
          className="mt-1.5 w-full resize-y rounded-md border border-[#D1E0E4] bg-[#F4F8F9] px-3.5 py-2.5 text-base sm:text-sm text-[#0D2B36] placeholder:text-[#6B7C96] transition-colors focus:border-[#003E53] focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1DA851] sm:w-auto"
      >
        Send Inquiry on WhatsApp
      </button>
      <p className="mt-3 text-xs text-[#6B7C96]">
        Submit kelyavar WhatsApp open hoil, tithe fakt Send dabaycha aahe.
      </p>
    </form>
  );
}