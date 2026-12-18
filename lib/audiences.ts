export const audiences = [
  {
    id: "business-owners",
    icon: "business",
    title: "Business Owners",
    description: "Accounting, taxation, and financial support for growing businesses.",
    image: {
      src: "/images/who-we-help-business.jpg",
      alt: "Business owner and financial advisor reviewing financial statements and a laptop in a sunlit office",
    },
  },
  {
    id: "individuals-and-families",
    icon: "individual",
    title: "Individuals & Families",
    description: "Personal tax planning and financial guidance.",
    image: {
      src: "/images/who-we-help-families.jpg",
      alt: "Couple reviewing personal tax and financial planning documents with a financial advisor",
    },
  },
  {
    id: "startups-and-smes",
    icon: "startup",
    title: "Startups & SMEs",
    description: "Financial planning, business setup, and growth support.",
    image: {
      src: "/images/who-we-help-startups.jpg",
      alt: "Startup founders reviewing financial growth charts on a laptop in a modern workspace",
    },
  },
] as const;
