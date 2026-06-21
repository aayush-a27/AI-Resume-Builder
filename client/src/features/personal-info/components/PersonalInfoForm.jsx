import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ImagePlus, Mail, MapPin, Phone, UserRound, X } from 'lucide-react';
import { Input } from '@/components/ui';
import { useResume } from '@/context/ResumeContext';

export function PersonalInfoForm() {
  const { resume, updateSection } = useResume();
  const { register, watch, setValue, formState: { errors } } = useForm({ defaultValues: resume.personal, mode: 'onBlur' });
  const values = watch();
  useEffect(() => {
    const subscription = watch((value) => updateSection('personal', value));
    return () => subscription.unsubscribe();
  }, [watch, updateSection]);

  const uploadImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setValue('image', reader.result, { shouldDirty: true });
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <div className="mb-7"><h2 className="font-display text-2xl font-extrabold">Let’s start with you</h2><p className="mt-2 text-sm leading-6 text-slate-500">Use the details you want recruiters to see. You can change everything later.</p></div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="First name" placeholder="Jordan" error={errors.firstName?.message} {...register('firstName', { required: 'First name is required' })} />
        <Input label="Last name" placeholder="Lee" error={errors.lastName?.message} {...register('lastName', { required: 'Last name is required' })} />
        <Input label="Professional title" placeholder="Senior Product Designer" className="sm:col-span-2" {...register('role')} />
        <Input label="Email" type="email" icon={Mail} placeholder="you@example.com" error={errors.email?.message} {...register('email', { pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
        <Input label="Phone" icon={Phone} placeholder="+1 555 123 4567" {...register('phone')} />
        <Input label="Location" icon={MapPin} placeholder="City, State" {...register('location')} />
        <Input label="Portfolio / LinkedIn" placeholder="yourwebsite.com" {...register('website')} />
      </div>
    </div>
  );
}
