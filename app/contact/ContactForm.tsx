'use client';

import { useState, FormEvent } from 'react';
import { useRecaptcha } from '@/components/RecaptchaProvider';
import { getStoredParams } from '@/lib/google-ads-tracking';

interface ContactFormProps {
  onSuccess?: () => void;
}

export default function ContactForm({ onSuccess }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const { getToken } = useRecaptcha();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const formData = new FormData(e.currentTarget);
    const recaptchaToken = await getToken('contact');
    const googleAds = getStoredParams();
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: formData.get('address') || '',
      message: formData.get('message') || '',
      recaptchaToken: recaptchaToken || undefined,
      ...(googleAds && { googleAds }),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      let responseData;
      try {
        responseData = await response.json();
      } catch (jsonError) {
        // If response is not JSON, get text instead
        const text = await response.text();
        responseData = { error: `Server error: ${response.status}`, details: text };
      }

      if (response.ok) {
        setSubmitStatus('success');
        setErrorMessage('');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setSubmitStatus('idle'), 5000);
        onSuccess?.();
      } else {
        setSubmitStatus('error');
        const errorMsg = responseData.details || responseData.error || `Server error: ${response.status}`;
        setErrorMessage(errorMsg);
        console.error('Form submission error:', {
          status: response.status,
          statusText: response.statusText,
          data: responseData
        });
      }
    } catch (error: any) {
      setSubmitStatus('error');
      setErrorMessage(error?.message || 'Network error. Please check your connection and try again.');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="text-center py-8">
        <div className="text-[#46EA00] text-5xl mb-4">✓</div>
        <p className="text-gray-900 font-bold text-xl mb-2">Thank You!</p>
        <p className="text-gray-600 text-base">Someone from our team will be reaching out to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        name="name"
        placeholder="Name"
        className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email Address"
        className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
        required
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
        required
      />
      <input
        type="text"
        name="address"
        placeholder="Address"
        className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all text-gray-800 placeholder:text-gray-500"
      />
      <textarea
        name="message"
        placeholder="Your Questions (Optional)"
        rows={4}
        className="w-full px-4 py-3 bg-gray-100 border-0 rounded-[12px] shadow-sm focus:ring-2 focus:ring-[#46EA00] outline-none transition-all resize-none text-gray-800 placeholder:text-gray-500"
      />
      {submitStatus === 'error' && (
        <p className="text-red-600 text-sm text-center">
          {errorMessage || 'Something went wrong. Please try again or call us.'}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#46EA00] hover:bg-[#3BC700] text-white px-8 py-4 rounded-[12px] font-bold text-base uppercase transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'SUBMITTING...' : 'GET MY FREE ESTIMATE'}
      </button>
    </form>
  );
}





