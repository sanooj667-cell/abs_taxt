import { services } from "@/lib/services";

export default function ServiceMarquee() {
  return (
    <section className="service-marquee" aria-label="Our services at a glance">
      <div className="service-marquee__viewport">
        <div className="service-marquee__track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="service-marquee__group" aria-hidden={copy === 1 ? true : undefined}>
              {services.map(({ id, title }) => (
                <li key={id} className="service-marquee__item">
                  <span className="service-marquee__separator" aria-hidden="true" />
                  {title}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
