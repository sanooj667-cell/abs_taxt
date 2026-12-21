export const audiences = [
  {
    id: "business-owners",
    icon: "business",
    title: "Business Owners",
    description: "Accounting, taxation, and financial support for growing businesses.",
    illustration: "/images/who-we-help-business-illustration.webp",
    image: {
      src: "/images/who-we-help-business.webp",
      alt: "Business owner and financial advisor reviewing financial statements and a laptop in a sunlit office",
    },
  },
  {
    id: "individuals-and-families",
    icon: "individual",
    title: "Individuals & Families",
    description: "Personal tax planning and financial guidance.",
    illustration: "/images/who-we-help-families-illustration.webp",
    image: {
      src: "/images/who-we-help-families.webp",
      alt: "Couple reviewing personal tax and financial planning documents with a financial advisor",
    },
  },
  {
    id: "startups-and-smes",
    icon: "startup",
    title: "Startups & SMEs",
    description: "Financial planning, business setup, and growth support.",
    illustration: "/images/who-we-help-startups-illustration.webp",
    image: {
      src: "/images/who-we-help-startups.webp",
      alt: "Startup founders reviewing financial growth charts on a laptop in a modern workspace",
    },
  },
] as const;
