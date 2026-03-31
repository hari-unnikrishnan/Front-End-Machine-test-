"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/store/useAuthStore';
import { authAPI } from '@/lib/api';
import { SendOtpPayload } from '@/types';
import { Loader2 } from 'lucide-react';

export default function SendOtpPage() {
  const router = useRouter();
  const { setMobile } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<SendOtpPayload>();

  const onSubmit = async (data: SendOtpPayload) => {
    setLoading(true);
    setMessage('');
    setMobile(data.mobile);
    try {
      const res = await authAPI.sendOtp(data);
      if (res.data.success) {
        setMessage('OTP sent successfully!');
        router.push('/verify-otp');
      } else {
        setMessage(res.data.message || 'Error sending OTP');
      }
    } catch (error) {
      setMessage('Error sending OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Welcome to Nexlearn Exam
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Enter your mobile to receive OTP
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <Label htmlFor="mobile">Mobile Number</Label>
            <Input
              id="mobile"
              type="tel"
              placeholder="10 digit mobile"
              className="mt-1"
              {...register('mobile', { 
                required: 'Mobile is required',
                pattern: {
                  value: /^[6-9]\\d{9}$/,
                  message: 'Invalid Indian mobile number'
                }
              })}
            />
            {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile.message}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Send OTP
          </Button>
          {message && (
            <p className={`text-center text-sm ${message.includes('success') || message.includes('Error') ? 'text-green-600' : 'text-red-600'}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

