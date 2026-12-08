const SITE_URL = "https://muswellbrookmusic.com";

export const MUSWELLBROOK_MUSIC_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: "Muswellbrook Music",
      url: SITE_URL,
      description:
        "Independent local music tuition in Muswellbrook, NSW, offering beginner-friendly one-on-one piano lessons for children, teens and adults, plus beginner guitar tuition.",
      image: [
        `${SITE_URL}/piano-studio.jpg`,
        `${SITE_URL}/guitar-studio.jpg`,
      ],
      sameAs: ["https://www.facebook.com/muswellbrookmusic/"],
      areaServed: {
        "@type": "Place",
        name: "Muswellbrook, New South Wales, Australia",
      },
      employee: { "@id": `${SITE_URL}/#adam-green` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Music lessons",
        itemListElement: [
          {
            "@type": "OfferCatalog",
            name: "Piano lessons",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: { "@id": `${SITE_URL}/#piano-lessons` },
              },
            ],
          },
          {
            "@type": "OfferCatalog",
            name: "Beginner guitar lessons",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: { "@id": `${SITE_URL}/#beginner-guitar-lessons` },
              },
            ],
          },
        ],
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#adam-green`,
      name: "Adam Green",
      jobTitle: "Music teacher",
      description:
        "Piano and beginner guitar teacher at Muswellbrook Music in Muswellbrook, NSW.",
      image: `${SITE_URL}/adam-portrait.png`,
      worksFor: { "@id": `${SITE_URL}/#organization` },
      knowsAbout: [
        "Piano teaching",
        "Beginner piano lessons",
        "Beginner guitar lessons",
        "Music education",
      ],
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#piano-lessons`,
      name: "Beginner piano lessons",
      serviceType: "One-on-one piano tuition",
      description:
        "In-person, 25-minute weekly piano lessons for children, teens and adults, including complete beginners, at the Muswellbrook teaching studio.",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "Place",
        name: "Muswellbrook, New South Wales, Australia",
      },
      audience: {
        "@type": "Audience",
        audienceType: "Children, teenagers and adults",
      },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#beginner-guitar-lessons`,
      name: "Beginner guitar lessons",
      serviceType: "Beginner guitar tuition",
      description:
        "Beginner guitar tuition for people starting out on the instrument. Muswellbrook Music is currently inviting expressions of interest for planned beginner group guitar sessions in 2027; contact the business to confirm current lesson format and availability.",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "Place",
        name: "Muswellbrook, New South Wales, Australia",
      },
      audience: {
        "@type": "Audience",
        audienceType: "Children, teenagers and adults",
      },
    },
  ],
} as const;
