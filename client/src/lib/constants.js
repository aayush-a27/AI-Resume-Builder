export const APP_NAME = 'Resumind';
export const API_URL = import.meta.env.VITE_API_URL || '/api/v1';

export const BUILDER_STEPS = [
  { id: 'personal', label: 'Personal details', shortLabel: 'Personal' },
  { id: 'experience', label: 'Work experience', shortLabel: 'Experience' },
  { id: 'education', label: 'Education', shortLabel: 'Education' },
  { id: 'projects', label: 'Projects', shortLabel: 'Projects' },
  { id: 'skills', label: 'Skills & strengths', shortLabel: 'Skills' },
  { id: 'summary', label: 'Professional summary', shortLabel: 'Summary' },
  { id: 'template', label: 'Choose a template', shortLabel: 'Template' },
];

export const TEMPLATES = [
  { id: 'modern', name: 'Modern', description: 'Bold, clean and confident', accent: '#6757ed' },
  { id: 'classic', name: 'Classic', description: 'Timeless and professional', accent: '#1f2937' },
  { id: 'minimal', name: 'Minimal', description: 'Quiet, focused and elegant', accent: '#0f766e' },
];
