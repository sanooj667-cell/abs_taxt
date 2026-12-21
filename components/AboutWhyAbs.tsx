import { Check } from "lucide-react";
import { whyAbsBenefits } from "@/lib/about";

export default function AboutWhyAbs() {
  return (
    <section
      id="why-abs"
      aria-labelledby="about-why-title"
      className="inner-section about-why"
    >
      <div className="inner-container about-why-layout" data-about-section>
        <h2 id="about-why-title" className="inner-section-heading" data-about-stagger>
          Why ABS?
        </h2>

        <ul className="about-why-list">
          {whyAbsBenefits.map((benefit) => (
            <li key={benefit} data-about-stagger>
              <Check aria-hidden="true" strokeWidth={2.5} />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
