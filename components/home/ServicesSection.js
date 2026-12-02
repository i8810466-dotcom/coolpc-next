import { services } from '@/lib/data';

export default function ServicesSection() {
  return (
    <section id="services" className="bg-surface">
      <div className="mx-auto max-w-page page-x pb-12 pt-12 lg:min-h-[350px]">
        <h2 className="text-h2 font-bold text-ink">不只是配零件，是幫你配得更安心</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:mt-[42px] lg:grid-cols-4 lg:gap-6">
          {services.map((s) => (
            <li key={s.tag}>
              <p className="text-caption font-bold text-brand">{s.tag}</p>
              <h3 className="mt-[19px] text-body font-bold text-ink md:text-h3">{s.title}</h3>
              <p className="mt-2 text-caption text-ink-muted md:mt-[13px] md:text-body">{s.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
