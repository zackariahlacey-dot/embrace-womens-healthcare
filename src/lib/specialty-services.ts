/**
 * Specialty services with their own "Learn more" detail page at
 * /services/<slug>. Shown first in the homepage "Our Specialties" grid.
 */
export interface SpecialtyService {
  slug: string;
  /** Homepage card */
  title: string;
  teaser: string;
  image: string;
  imageAlt: string;
  /** Tailwind object-position classes, tuned per crop */
  cardImageClass: string;
  bannerImageClass: string;
  /** Detail page */
  headline: string;
  metaDescription: string;
  intro: string;
  listTitle: string;
  items: { label: string; text: string }[];
  noteLabel: string;
  note: string;
  /** Adds a link to the Self-Pay Rates page after the note */
  noteLinksToRates?: boolean;
}

export const specialtyServices: SpecialtyService[] = [
  {
    slug: "annual-exams",
    title: "Annual Exams & Screenings",
    teaser: "Proactive, preventative care and routine cancer screenings.",
    image: "/annual-wellness-exam-womens-health-vermont.jpg",
    imageAlt:
      "Woman sitting on a bench beside a stone wall with her golden retriever, surrounded by Vermont fall foliage",
    cardImageClass: "object-[58%_center]",
    bannerImageClass: "object-[55%_center]",
    headline: "Annual Wellness Exams & Preventative Screenings",
    metaDescription:
      "Annual wellness exams and preventative screenings in Colchester, VT, including cervical cancer screening, clinical breast exams, lab work, and personalized wellness planning.",
    intro:
      "Your annual exam is the foundation of proactive, long-term health. Rather than waiting for symptoms to appear, these dedicated visits focus on prevention, early detection, and building a clear picture of your overall well-being. Together, we review your health history, discuss any new questions or changes in your body, and create a personalized wellness plan for the year ahead.",
    listTitle: "What to Expect at Your Visit",
    items: [
      {
        label: "Age-Appropriate Cancer Screenings",
        text: "Routine cervical cancer screenings (Pap smears and HPV testing) and clinical breast exams, along with referrals and guidance for mammograms or colonoscopies based on your age and family history.",
      },
      {
        label: "Comprehensive Health Check-Up",
        text: "A physical exam, vital signs assessment, and pelvic exam (when clinically indicated) to evaluate your reproductive and overall health.",
      },
      {
        label: "Lab Work & Medication Review",
        text: "A thorough review of your current medications, supplements, and routine or targeted lab panels (such as thyroid function, hormone levels, metabolic health, and nutrient status).",
      },
      {
        label: "Preventative Health & Lifestyle Guidance",
        text: "Personalized conversations around cycle health, family planning or perimenopause/menopause transitions, bone health, cardiovascular risk, and immunizations.",
      },
      {
        label: "Mental & Emotional Well-Being",
        text: "A supportive check-in on stress, sleep, mood, and energy levels, recognizing how closely they connect to your physical health.",
      },
    ],
    noteLabel: "Hybrid Note",
    note: "Because annual exams include hands-on physical assessments and screenings, they are scheduled in person at our clinic on Thursdays, with follow-up lab reviews available via telehealth.",
  },
  {
    slug: "migraine-treatments",
    title: "Migraine Treatments",
    teaser: "Targeted relief with trigger point injections and nerve blocks.",
    image: "/migraine-headache-treatment-vermont.jpg",
    imageAlt:
      "Woman resting in an armchair by a snowy window, eyes closed, pressing her fingers to her temple",
    cardImageClass: "object-[60%_30%]",
    bannerImageClass: "object-[center_32%]",
    headline: "Targeted Migraine & Headache Relief",
    metaDescription:
      "In-office migraine and headache relief in Colchester, VT, including occipital and peripheral nerve blocks, trigger point injections, and comprehensive migraine evaluation.",
    intro:
      "Living with chronic migraines or debilitating tension headaches can disrupt every part of your life. Hormonal shifts often make them even harder to manage. Rather than relying solely on daily oral medications, we offer targeted, in-office procedures designed to calm overactive pain pathways, release deep muscle tension, and provide lasting relief. Together, we evaluate your headache patterns, triggers, and medical history to create a personalized relief plan.",
    listTitle: "In-Clinic Treatment Options",
    items: [
      {
        label: "Occipital & Peripheral Nerve Blocks",
        text: "A quick, targeted injection of local anesthetic around specific nerves in the head or neck to interrupt pain signals and break the cycle of acute or chronic migraines.",
      },
      {
        label: "Trigger Point Injections",
        text: "Precise treatment aimed at tight, knotted bands of muscle in the neck, shoulders, and upper back that frequently trigger or worsen tension headaches and migraines.",
      },
      {
        label: "Comprehensive Migraine Evaluation",
        text: "A thorough review of hormonal influences, lifestyle triggers, and preventative or acute treatment strategies tailored to your body.",
      },
    ],
    noteLabel: "Note",
    note: "Trigger point injections and nerve blocks are performed in person at our clinic on Thursdays. Initial consultations and follow-up care can be scheduled either in clinic or via telehealth.",
    noteLinksToRates: true,
  },
];

export function getSpecialtyService(slug: string) {
  return specialtyServices.find((service) => service.slug === slug);
}
