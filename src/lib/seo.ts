import { BUSINESS_NAME, BUSINESS_PHONE, CLINIC_STREET, SITE_URL } from "@/lib/constants";
import { towns } from "@/lib/towns";

/** Reusable reference to the practice for schema.org markup. */
export const practiceRef = {
  "@type": "MedicalBusiness",
  "@id": `${SITE_URL}/#practice`,
  name: BUSINESS_NAME,
  url: SITE_URL,
};

/** Full practice description, used once site-wide in the root layout. */
export function practiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "LocalBusiness"],
    "@id": `${SITE_URL}/#practice`,
    name: BUSINESS_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/embrace-womens-healthcare-vermont-logo.png`,
    image: `${SITE_URL}/bethany-cook-nurse-practitioner-vermont.jpg`,
    telephone: BUSINESS_PHONE,
    description:
      "Women's health nurse practitioner practice in Colchester, VT offering gynecology care, annual exams and breast exams, menopause and hormone therapy, sexual and vaginal health, medical weight loss, and migraine treatment with trigger point injections and nerve blocks. In-person on Thursdays and telehealth across Vermont.",
    medicalSpecialty: ["Gynecologic", "PrimaryCare"],
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_STREET,
      addressLocality: "Colchester",
      addressRegion: "VT",
      postalCode: "05446",
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Thursday",
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: [
      { "@type": "State", name: "Vermont" },
      ...towns.map((town) => ({ "@type": "City", name: `${town.name}, VT` })),
    ],
    availableService: [
      { "@type": "MedicalProcedure", name: "Trigger point injections" },
      { "@type": "MedicalProcedure", name: "Occipital nerve block" },
      { "@type": "MedicalProcedure", name: "Clinical breast exam" },
      { "@type": "MedicalProcedure", name: "Cervical cancer screening (Pap smear and HPV testing)" },
      { "@type": "MedicalTherapy", name: "Menopause hormone replacement therapy" },
      { "@type": "MedicalTherapy", name: "Medical weight loss management" },
    ],
    employee: {
      "@type": "Person",
      name: "Bethany Cook",
      jobTitle: "Women's Health Nurse Practitioner and Certified Nurse Midwife",
      honorificSuffix: "WHNP-BC, CNM",
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
