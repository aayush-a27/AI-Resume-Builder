import { forwardRef } from 'react';
import { useResume } from '@/context/ResumeContext';
import { ModernTemplate } from './ModernTemplate';
import { ClassicTemplate } from './ClassicTemplate';
import { MinimalTemplate } from './MinimalTemplate';

const templates={modern:ModernTemplate,classic:ClassicTemplate,minimal:MinimalTemplate};
export const ResumePreview=forwardRef(function ResumePreview({ data },ref){const context=useResume();const resume=data||context.resume;const Template=templates[resume.template]||ModernTemplate;return <div ref={ref} id="resume-preview" className="mx-auto w-[210mm] origin-top overflow-hidden bg-white shadow-2xl"><Template resume={resume}/></div>});
