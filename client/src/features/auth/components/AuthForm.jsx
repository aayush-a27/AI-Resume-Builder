import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button, Input } from '@/components/ui';
import { useAuth } from '../hooks/useAuth';

export function AuthForm({ mode='login' }) {
  const {register,handleSubmit,formState:{errors}}=useForm();
  const auth=useAuth();
  const isLogin=mode==='login';
  return <form onSubmit={handleSubmit(isLogin?auth.login:auth.register)} className="space-y-4">{!isLogin&&<Input label="Full name" error={errors.name?.message} {...register('name',{required:'Name is required'})}/>}<Input label="Email" type="email" error={errors.email?.message} {...register('email',{required:'Email is required'})}/><Input label="Password" type="password" error={errors.password?.message} {...register('password',{required:'Password is required',minLength:{value:8,message:'Use at least 8 characters'}})}/><Button type="submit" loading={auth.loading} className="w-full">{isLogin?'Sign in':'Create account'}</Button><p className="text-center text-xs text-slate-500">{isLogin?'New here? ':'Already have an account? '}<Link to={isLogin?'/register':'/login'} className="font-semibold text-violet-600">{isLogin?'Create an account':'Sign in'}</Link></p></form>;
}
