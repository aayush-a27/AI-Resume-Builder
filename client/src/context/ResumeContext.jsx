import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const initialResume = {
  _id: null,
  title: 'Untitled resume',
  personal: {
    firstName: 'Jordan',
    lastName: 'Lee',
    role: 'Senior Product Designer',
    email: 'jordan@example.com',
    phone: '+1 415 555 0128',
    location: 'San Francisco, CA',
    website: 'jordanlee.design',
    image: '',
  },
  summary: 'Product designer with 7+ years of experience turning complex problems into simple, thoughtful digital experiences.',
  experience: [
    {
      id: 'exp-1',
      role: 'Senior Product Designer',
      company: 'Northstar Labs',
      location: 'San Francisco, CA',
      startDate: '2022-03',
      endDate: '',
      current: true,
      description: 'Led end-to-end design for a B2B analytics platform, improving activation by 32% and reducing time-to-insight.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'BFA, Interaction Design',
      school: 'California College of the Arts',
      location: 'San Francisco, CA',
      startDate: '2013',
      endDate: '2017',
    },
  ],
  projects: [],
  skills: ['Product strategy', 'UX research', 'Prototyping', 'Design systems', 'Figma'],
  template: 'modern',
  accent: '#6757ed',
  updatedAt: new Date().toISOString(),
};

export const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [resume, setResume] = useLocalStorage('resumind_resume', initialResume);

  const updateSection = useCallback((section, value) => {
    setResume((current) => ({
      ...current,
      [section]: typeof value === 'function' ? value(current[section]) : value,
      updatedAt: new Date().toISOString(),
    }));
  }, [setResume]);

  const resetResume = useCallback(() => setResume(initialResume), [setResume]);
  const value = useMemo(() => ({ resume, setResume, updateSection, resetResume }), [resume, setResume, updateSection, resetResume]);

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export const useResume = () => useContext(ResumeContext);
