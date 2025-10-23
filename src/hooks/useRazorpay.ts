'use client';
import { useCallback } from 'react';

interface PaymentOptions {
  amount: number;
  name: string;
  description: string;
  prefill: {
    name: string;
    email: string;
  };
  onSuccess: (response: any) => void;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  handler: (response: any) => void;
  prefill: { name?: string; email?: string; };
  theme: { color: string; };
}

declare const window: Window & typeof globalThis & { Razorpay: new (options: RazorpayOptions) => any };

export const useRazorpay = () => {
  const processPayment = useCallback((paymentOptions: PaymentOptions) => {
    if (typeof window.Razorpay === 'undefined') {
      alert("Razorpay SDK could not be loaded. Are you online?");
      return;
    }
    const razorpayKeyId = "rzp_test_RWp5nKsWz38vBy";
    if (!razorpayKeyId) {
      alert("Payment gateway is not configured correctly.");
      return;
    }

    const options: RazorpayOptions = {
      key: razorpayKeyId,
      amount: paymentOptions.amount * 100, // Amount in paise
      currency: "INR",
      name: paymentOptions.name,
      description: paymentOptions.description,
      handler: paymentOptions.onSuccess,
      prefill: paymentOptions.prefill,
      theme: { color: "#6366F1" },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  }, []);

  return { processPayment };
};