import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';
import Payload from '../payload';
import { applyResumeView, parseResumeViewQuery } from '../payload/views';
import { isBlindQuery } from '../site/lib/format';
import { ResumeDocument } from '../site/resume/ResumeDocument';

export default function ResumePage() {
  const router = useRouter();
  const [isPreparingPdf, setIsPreparingPdf] = useState(false);
  const [pdfError, setPdfError] = useState('');
  const resume = applyResumeView(Payload, parseResumeViewQuery(router.query));
  const isBlind = isBlindQuery(router.query.blind);
  const title = `${resume.profile.name.title}_이력서${isBlind ? '_학교명비공개' : ''}`;
  const savePdf = async () => {
    if (isPreparingPdf) return;
    setIsPreparingPdf(true);
    setPdfError('');
    try {
      const documentElement = document.getElementById('resume-document');
      if (!documentElement) throw new Error('Resume document is unavailable');
      const snapshot = documentElement.cloneNode(true) as HTMLElement;
      const { downloadResumePdf } = await import('../site/resume/downloadResumePdf');
      await downloadResumePdf(snapshot, title, router.basePath);
    } catch {
      setPdfError('PDF를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsPreparingPdf(false);
    }
  };
  return (
    <div className="resume-shell">
      <Head>
        <title>{title}</title>
        <meta name="robots" content="noindex,follow" />
      </Head>
      <div className="resume-toolbar">
        {pdfError ? <p role="alert">{pdfError}</p> : null}
        <button type="button" onClick={savePdf} disabled={isPreparingPdf}>
          {isPreparingPdf ? '저장 준비 중…' : 'PDF로 저장'}
        </button>
      </div>
      <ResumeDocument resume={resume} isBlind={isBlind} detailed={false} />
    </div>
  );
}
