import { Navigate } from 'react-router-dom';
import { Logo } from '@/components/layout';
import { Card, Loader } from '@/components/ui';
import { AuthForm } from '../components/AuthForm';
import { useAuthContext } from '@/context/AuthContext';

export function AuthPage({mode}) {
  const { user, loading } = useAuthContext();
  
  if (loading) return <div className="grid min-h-screen place-items-center bg-[#f5f4fa] dark:bg-[#0d0d16]"><Loader size="lg" /></div>;
  if (user) return <Navigate to="/dashboard" replace/>;

  const login=mode==='login';
  return (
    <main className="grid min-h-screen place-items-center bg-[#f5f4fa] p-5 dark:bg-[#0d0d16]">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center"><Logo/></div>
        <Card className="p-6 sm:p-8">
          <h1 className="font-display text-2xl font-extrabold">{login?'Welcome back':'Make your next move'}</h1>
          <p className="mb-7 mt-2 text-sm text-slate-500">{login?'Sign in to access your resumes.':'Create an account to sync your work across devices.'}</p>
          <AuthForm mode={mode}/>
        </Card>
        <p className="mt-5 text-center text-[11px] leading-5 text-slate-400">By continuing, you agree to our Terms and Privacy Policy.</p>
      </div>
    </main>
  );
}
