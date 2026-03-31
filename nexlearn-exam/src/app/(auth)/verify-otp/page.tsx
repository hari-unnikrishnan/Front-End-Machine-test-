"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { authAPI } from '@/lib/api';
import { VerifyOtpPayload } from '@/types';

interface FormData {
  otp: string;
}

export default function VerifyOtpPage() {
  const router = useRouter();
  const authStore = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setMessage('');
    const payload: VerifyOtpPayload = {
      mobile: authStore.mobile,
      otp: data.otp,
    };
    try {
      const res = await authAPI.verifyOtp(payload);
      if (res.data.success) {
        if (res.data.login) {
          authStore.login(res.data.access_token!, res.data.refresh_token!, authStore.user);
          router.push('/exam');
        } else {
          router.push('/create-profile');
        }
      } else {
        setMessage(res.data.message || 'Invalid OTP');
        reset();
      }
    } catch (error) {
      setMessage('Error verifying OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Verify OTP
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Enter OTP sent to {authStore.mobile}
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <Label htmlFor="otp">OTP (6 digits)</Label>
            <Input
              id="otp"
              type="text"
              maxLength={6}
              className="mt-1 text-center tracking-widest text-lg font-mono"
              {...register('otp', { 
                required: 'OTP is required',
                pattern: {
                  value: /^\\d{6}$/,
                  message: '6 digit OTP required'
                }
              })}
              autoComplete="one-time-code"
            />
            {errors.otp && <p className="text-red-500 text-sm mt-1">{errors.otp.message}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Verify OTP
          </Button>
          {message && <p className="text-center text-sm text-red-600">{message}</p>}
        </form>
        <div className="text-center">
          <button
            onClick={() => router.push('/send-otp')}
            className="text-sm text-blue-600 hover:text-blue-500"
          >
            Change Mobile Number
          </button>
        </div>
      </div>
    
  );
}

