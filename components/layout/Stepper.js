import { workflowSteps } from '@/lib/data';

/** currentStep 為 1–4：之前為 done、等於為 current、之後為 todo */
export default function Stepper({ currentStep }) {
  return (
    <ol className="grid grid-cols-4 gap-2 sm:max-w-[420px] lg:flex lg:max-w-none lg:gap-[116px] lg:pr-[6px] lg:pt-12">
      {workflowSteps.map((label, i) => {
        const n = i + 1;
        const state = n < currentStep ? 'done' : n === currentStep ? 'current' : 'todo';
        const circle = {
          done: 'bg-line text-success-text',
          current: 'bg-brand text-ink-onbrand',
          todo: 'bg-line text-ink-muted',
        }[state];
        const text = {
          done: 'text-success-text',
          current: 'font-bold text-brand',
          todo: 'text-ink-muted',
        }[state];
        return (
          <li key={label} className="flex flex-col items-center lg:w-8">
            <span className={`flex size-8 items-center justify-center rounded-full text-body font-bold ${circle}`}>{n}</span>
            <span className={`mt-[11px] whitespace-nowrap text-caption ${text}`}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
