import { Suspense } from 'react';
import Shell from '@/components/flow/Shell';
import RequirementsForm from '@/components/flow/RequirementsForm';

export default function RequirementsPage() {
  return (
    <Shell breadcrumb="首頁  /  填寫需求" title="告訴我們你的需求" subtitle="依用途與預算，為你篩選相容的零組件組合。" step={1}>
      <Suspense fallback={null}>
        <RequirementsForm />
      </Suspense>
    </Shell>
  );
}
