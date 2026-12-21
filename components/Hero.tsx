import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <video
        className="hero__video"
        data-hero-video
        src="/videos/hero.mp4"
        poster="/images/hero-poster.webp"
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
      />
      <div className="hero__veil" aria-hidden="true" />

      <div className="hero__content">
        <h1 id="hero-title" className="hero__title">
          <span className="hero__line" data-hero-line>
            Expert Accounting &amp;
          </span>{" "}
          <span className="hero__line" data-hero-line>
            Tax <span className="hero__accent">Solutions</span>
          </span>
        </h1>
        <p className="hero__description" data-hero-description>
          Clear tax advice, accounting support, and business advisory for growing
          businesses.
        </p>
        <div className="hero__actions">
          <a className="button button--primary" href="#contact" data-hero-cta>
            Get in Touch
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a className="button button--secondary" href="#our-services" data-hero-cta>
            Our Services
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
