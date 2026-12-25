export const siteConfig = {
  name: "INNOVEX DIGITAL",
  shortName: "ID",
  tagline: "Digital growth, thoughtfully built.",
  description:
    "A digital growth and technology partner for ambitious businesses in Digha and beyond.",
  location: "Digha, West Bengal, India",
  phone: "9583347630",
  email: "jbiplab80@gmail.com",
  whatsappNumbers: ["8249083563", "9583347630"],
  address: "Digha, West Bengal, India",
  businessHours: "Business hours to be confirmed",
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
  },
};

export const contactHref = `mailto:${siteConfig.email}`;
export const phoneHref = `tel:+91${siteConfig.phone}`;
export const whatsappLinks = siteConfig.whatsappNumbers.map((number) => ({
  number,
  href: `https://wa.me/91${number}`,
}));
export const whatsappHref = whatsappLinks[0]?.href ?? "/contact#contact-form";
