import { useState } from 'react';
import { summaryApi } from '../services/summaryApi';
import { useResume } from '@/context/ResumeContext';

const localFallback = (resume) => {
  const role = resume.personal.role || 'professional';
  const strengths = resume.skills.slice(0, 3).join(', ');
  const company = resume.experience[0]?.company;
  return `Thoughtful ${role.toLowerCase()} with experience delivering high-quality work${company ? ` at ${company}` : ''}. Brings strengths in ${strengths || 'collaboration, problem solving, and execution'}, with a clear focus on measurable outcomes and user needs.`;
};

export function useSummaryGenerator() {
  const { resume, updateSection } = useResume();
  const [loading, setLoading] = useState(false);
  const generate = async () => {
    setLoading(true);
    try {
      const response = await summaryApi.generate({ personal: resume.personal, experience: resume.experience, skills: resume.skills });
      updateSection('summary', response.data?.summary || response.summary);
    } catch {
      updateSection('summary', localFallback(resume));
    } finally { setLoading(false); }
  };
  return { generate, loading };
}
