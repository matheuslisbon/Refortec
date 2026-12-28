export const businessSearch = {
  name: "REFORTEC — Ar, Elétrica e Solar",
  url: "https://refortec-reach-out.lovable.app",
  email: "refortecarcondicionado@gmail.com",
  telephone: "+5511984006497",
  alternativeTelephone: "+5511953297921",
  description:
    "A REFORTEC oferece instalação, manutenção, higienização e reparo de ar-condicionado; instalações, manutenção preventiva, reformas e projetos elétricos; projetos personalizados, instalação e manutenção de energia solar. Solicite um orçamento pelo WhatsApp (11) 98400-6497.",
} as const;

export function businessStructuredData(logo: string) {
  const organizationId = `${businessSearch.url}/#organization`;
  const websiteId = `${businessSearch.url}/#website`;
  const pageId = `${businessSearch.url}/#webpage`;
  const serviceDefinitions = [
    {
      id: "ar-condicionado",
      name: "Ar-condicionado",
      description: "Instalação, manutenção, higienização e reparo de ar-condicionado.",
    },
    {
      id: "eletrica",
      name: "Serviços elétricos",
      description: "Instalações, manutenção preventiva, reformas e projetos elétricos.",
    },
    {
      id: "energia-solar",
      name: "Energia solar",
      description: "Projetos personalizados, instalação e manutenção de sistemas de energia solar.",
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: businessSearch.name,
        url: `${businessSearch.url}/`,
        logo,
        description: businessSearch.description,
        email: businessSearch.email,
        telephone: businessSearch.telephone,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: businessSearch.telephone,
            contactType: "Atendimento e orçamento",
            availableLanguage: "pt-BR",
            url: "https://wa.me/5511984006497",
          },
          {
            "@type": "ContactPoint",
            telephone: businessSearch.alternativeTelephone,
            contactType: "Telefone alternativo",
            availableLanguage: "pt-BR",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: businessSearch.name,
        url: `${businessSearch.url}/`,
        publisher: { "@id": organizationId },
        inLanguage: "pt-BR",
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        name: "REFORTEC | Ar-condicionado, Elétrica e Energia Solar",
        url: `${businessSearch.url}/`,
        description: businessSearch.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        inLanguage: "pt-BR",
        mainEntity: serviceDefinitions.map((service) => ({
          "@id": `${businessSearch.url}/#${service.id}`,
        })),
      },
      ...serviceDefinitions.map((service) => ({
        "@type": "Service",
        "@id": `${businessSearch.url}/#${service.id}`,
        url: `${businessSearch.url}/#${service.id}`,
        name: service.name,
        serviceType: service.name,
        description: service.description,
        provider: { "@id": organizationId },
      })),
    ],
  };
}