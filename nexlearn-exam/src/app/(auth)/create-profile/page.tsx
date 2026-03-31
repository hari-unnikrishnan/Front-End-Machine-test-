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
import { CreateProfilePayload } from '@/types';

interface FormData {
  name: string;
  email: string;
  qualification: string;
  profile_image: FileList;
}

export default function CreateProfilePage() {
  const router = useRouter();
  const { mobile, login } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { register, handleSubmit, formState: { errors }, setValue } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    if (!data.profile_image[0]) {
      setMessage('Profile image required');
      return;
    }

    setLoading(true);
    setMessage('');
    const payload: CreateProfilePayload = {
      mobile,
      name: data.name,
      email: data.email,
      qualification: data.qualification,
      profile_image: data.profile_image[0],
    };
    try {
      const res = await authAPI.createProfile(payload);
      if (res.data.success) {
        login(res.data.access_token, res.data.refresh_token, res.data.user);
        router.push('/exam');
      } else {
        setMessage(res.data.message || 'Error creating profile');
      }
    } catch (error) {
      setMessage('Error creating profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Create Profile
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Complete your profile for {mobile}
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" {...register('name', { required: 'Name required' })} />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register('email', { required: 'Email required' })} />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <Label htmlFor="qualification">Qualification</Label>
            <Input id="qualification" {...register('qualification', { required: 'Qualification required' })} />
            {errors.qualification && <p className="text-red-500 text-sm mt-1">{errors.qualification.message}</p>}
          </div>
          <div>
            <Label htmlFor="profile_image">Profile Image</Label>
            <Input id="profile_image" type="file" accept="image/*" onChange={(e) => setValue('profile_image', e.target.files || [] as FileList)} className="mt-1" />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Profile
          </Button>
          {message && <p className="text-center text-sm text-red-600">{message}</p>}
        </form>
        <div className="text-center">
          <button
            onClick={() => router.back()}
            className="text-sm text-blue-600 hover:text-blue-500"
          >
            Back
          </button>
        </div>
      </div>
    
  );
}

