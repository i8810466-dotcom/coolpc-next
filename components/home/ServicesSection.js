import { services } from '@/lib/data';

export default function ServicesSection() {
  return (
    <section id="services" className="bg-surface">
      <div className="mx-auto max-w-page page-x pb-12 pt-12 lg:min-h-[350px]">
        <h2 className="text-h2 font-bold text-ink">不只是配零件，是幫你配得更安心</h2>
        <ul className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-[42px] lg:grid-cols-4 lg:gap-6">
          {services.map((s) => (
            <li key={s.tag}>
              <p className="text-caption font-bold text-brand">{s.tag}</p>
              <h3 className="mt-[19px] text-h3 font-bold text-ink">{s.title}</h3>
              <p className="mt-[13px] text-body text-ink-muted">{s.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
