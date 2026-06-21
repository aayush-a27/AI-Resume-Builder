import { Download } from 'lucide-react';
import { Button } from '@/components/ui';
import { downloadResumePdf } from '@/utils/downloadPdf';
import { useState } from 'react';
import toast from 'react-hot-toast';

export function ExportPdfButton({ previewRef, className }) {
  const [loading,setLoading]=useState(false);
  const download=async()=>{setLoading(true);try{await downloadResumePdf(previewRef.current,'resumind-resume.pdf');toast.success('Your resume is ready');}catch(error){toast.error(error.message||'Could not export PDF');}finally{setLoading(false);}};
  return <Button onClick={download} loading={loading} className={className}><Download size={16}/> Download PDF</Button>;
}
