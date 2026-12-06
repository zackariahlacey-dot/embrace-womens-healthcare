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
  /** Search-optimized <title> (falls back to headline) */
  seoTitle?: string;
  /** Show as a card in the homepage grid (default true) */
  showOnHome?: boolean;
  /** Slugs of related services to cross-link */
  related?: string[];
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
    seoTitle: "Annual Wellness Exams & Breast Exams in Colchester, VT | Pap & HPV Screening",
    related: ["gynecology-care", "menopause-hormone-therapy", "weight-management"],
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
    seoTitle: "Migraine Treatment in Colchester, VT | Nerve Blocks & Trigger Point Injections",
    related: ["trigger-point-injections", "occipital-nerve-blocks", "menopause-hormone-therapy"],
  },
  {
    slug: "trigger-point-injections",
    title: "Trigger Point Injections",
    teaser: "In-office relief for tight muscle knots behind tension headaches and migraines.",
    image: "/migraine-headache-treatment-vermont.jpg",
    imageAlt:
      "Woman resting in an armchair by a snowy window, eyes closed, pressing her fingers to her temple",
    cardImageClass: "object-[60%_30%]",
    bannerImageClass: "object-[center_70%]",
    headline: "Trigger Point Injections in Colchester, VT",
    seoTitle: "Trigger Point Injections in Colchester, VT | Neck, Shoulder & Headache Relief",
    metaDescription:
      "Trigger point injections for neck, shoulder, and upper back tension that triggers headaches and migraines. In-person at our Colchester, VT clinic on Thursdays.",
    intro:
      "Tight, knotted bands of muscle in the neck, shoulders, and upper back are a common and often overlooked source of tension headaches and migraines. Trigger point injections treat those knots directly, in the office, so you can get relief at the source instead of relying only on daily medication.",
    listTitle: "What to Know About Trigger Point Injections",
    items: [
      {
        label: "What they treat",
        text: "Precise treatment aimed at tight, knotted bands of muscle in the neck, shoulders, and upper back that frequently trigger or worsen tension headaches and migraines.",
      },
      {
        label: "Who they are for",
        text: "Trigger point injections are offered to established, pre-evaluated patients. If you are new to the practice, start with an evaluation of your headache patterns, triggers, and medical history, in clinic or by telehealth.",
      },
      {
        label: "Where and when",
        text: "Procedures are performed in person at our Colchester clinic on Thursdays. Follow-up care can be scheduled in clinic or via telehealth.",
      },
    ],
    noteLabel: "Note",
    note: "Trigger point injections and nerve blocks are performed in person at our clinic on Thursdays.",
    noteLinksToRates: true,
    showOnHome: false,
    related: ["migraine-treatments", "occipital-nerve-blocks", "gynecology-care"],
  },
  {
    slug: "occipital-nerve-blocks",
    title: "Occipital & Peripheral Nerve Blocks",
    teaser: "Targeted nerve blocks to interrupt pain signals and break the migraine cycle.",
    image: "/migraine-headache-treatment-vermont.jpg",
    imageAlt:
      "Woman resting in an armchair by a snowy window, eyes closed, pressing her fingers to her temple",
    cardImageClass: "object-[60%_30%]",
    bannerImageClass: "object-[center_20%]",
    headline: "Occipital & Peripheral Nerve Blocks for Migraine Relief",
    seoTitle: "Occipital Nerve Blocks in Colchester, VT | Migraine & Headache Relief",
    metaDescription:
      "Occipital and peripheral nerve blocks for migraine and chronic headache relief, performed in person at our Colchester, VT clinic on Thursdays.",
    intro:
      "When migraines keep coming back, a nerve block can help interrupt the pain signals driving them. Occipital and peripheral nerve blocks are quick, targeted, in-office treatments that can calm overactive pain pathways and break the cycle of acute or chronic migraine.",
    listTitle: "What to Know About Nerve Blocks",
    items: [
      {
        label: "How they work",
        text: "A quick, targeted injection of local anesthetic around specific nerves in the head or neck to interrupt pain signals and break the cycle of acute or chronic migraines.",
      },
      {
        label: "Part of a bigger plan",
        text: "Nerve blocks are one piece of a personalized relief plan. We also review hormonal influences, lifestyle triggers, and preventative or acute treatment strategies tailored to your body.",
      },
      {
        label: "Where and when",
        text: "Nerve blocks are performed in person at our Colchester clinic on Thursdays, for established, pre-evaluated patients. Initial consultations and follow-up care can be in clinic or via telehealth.",
      },
    ],
    noteLabel: "Note",
    note: "Trigger point injections and nerve blocks are performed in person at our clinic on Thursdays.",
    noteLinksToRates: true,
    showOnHome: false,
    related: ["migraine-treatments", "trigger-point-injections", "menopause-hormone-therapy"],
  },
  {
    slug: "menopause-hormone-therapy",
    title: "Menopause & Hormone Therapy",
    teaser: "Menopause care and personalized hormone replacement therapy from a certified practitioner.",
    image: "/womens-hormone-therapy-community-support-vermont.jpg",
    imageAlt: "Five women sitting together in a supportive group circle",
    cardImageClass: "",
    bannerImageClass: "object-center",
    headline: "Menopause Specialist & Hormone Replacement Therapy in Vermont",
    seoTitle: "Menopause Specialist in Vermont | Hormone Replacement Therapy (HRT) by Telehealth",
    metaDescription:
      "Menopause and perimenopause care with a Menopause Society Certified Practitioner. Personalized hormone replacement therapy (HRT) by telehealth across Vermont, or in person in Colchester.",
    intro:
      "Hot flashes, night sweats, poor sleep, brain fog, mood changes, and low libido are not something you have to push through. Bethany Cook is a Menopause Society Certified Practitioner who builds a personalized plan around your symptoms, your health history, and what matters to you.",
    listTitle: "What Menopause Care Includes",
    items: [
      {
        label: "Symptom and health review",
        text: "We take the time to listen, review your history, and use routine or targeted lab panels, such as thyroid function, hormone levels, and metabolic health, when they help guide your plan.",
      },
      {
        label: "Personalized hormone replacement therapy",
        text: "Tailored Hormone Replacement Therapy (HRT) protocols that address the root cause of symptoms during perimenopause and menopause, rather than just masking them.",
      },
      {
        label: "Whole-person support",
        text: "Guidance on sleep, stress, physical activity, nutrition, vitamins and supplements, bone health, and cardiovascular risk, because menopause affects the whole body.",
      },
      {
        label: "Convenient follow-up",
        text: "Check-ins and prescription adjustments by telehealth, including evening hours until 7:00 PM, so ongoing care fits your schedule.",
      },
    ],
    noteLabel: "Hybrid Note",
    note: "Menopause visits can be done entirely by telehealth from anywhere in Vermont, or in person at our Colchester clinic on Thursdays.",
    noteLinksToRates: true,
    showOnHome: false,
    related: ["medical-weight-loss", "sexual-and-vaginal-health", "annual-exams"],
  },
  {
    slug: "gynecology-care",
    title: "Gynecology Care & Breast Exams",
    teaser: "Pap and HPV screening, breast exams, contraception, and care for common gynecologic concerns.",
    image: "/womens-wellness-outdoor-yoga-vermont.jpg",
    imageAlt: "Woman relaxing outdoors in a yoga stretch",
    cardImageClass: "",
    bannerImageClass: "object-[center_30%]",
    headline: "Gynecology Care & Breast Exams in Colchester, VT",
    seoTitle: "Gynecology Care & Breast Exams in Colchester, VT | Women's Health Nurse Practitioner",
    metaDescription:
      "Gynecology care from a women's health nurse practitioner in Colchester, VT: Pap and HPV screening, clinical breast exams, contraception, UTI and vaginal infection treatment, and more.",
    intro:
      "Embrace Women's Healthcare provides gynecologic and preventative care with a women's health nurse practitioner and certified nurse midwife who has more than 20 years of experience. Visits are unhurried, judgment-free, and built around your questions.",
    listTitle: "Gynecology Services",
    items: [
      {
        label: "Cervical cancer screening and breast exams",
        text: "Routine Pap smears, HPV testing, and clinical breast exams, with referrals and guidance for mammograms based on your age and family history.",
      },
      {
        label: "Pelvic exams",
        text: "Pelvic exams when clinically indicated, as part of an annual wellness exam in our Colchester clinic.",
      },
      {
        label: "Contraception",
        text: "New starts and refills, available by telehealth so you can handle it quickly and move on with your day.",
      },
      {
        label: "UTIs and vaginal infections",
        text: "Focused telehealth visits for acute urinary and vaginal infections, with prescriptions or lab orders sent to the facility of your choice.",
      },
      {
        label: "Pelvic pain, PMOS, and endometriosis",
        text: "A careful evaluation of chronic pelvic pain and hormonal or inflammatory conditions, with a plan that addresses root causes and coordination with specialists when needed.",
      },
    ],
    noteLabel: "Hybrid Note",
    note: "Hands-on exams and screenings are scheduled in person at our Colchester clinic on Thursdays. Many other gynecology visits can be done by telehealth.",
    noteLinksToRates: true,
    showOnHome: false,
    related: ["annual-exams", "sexual-and-vaginal-health", "menopause-hormone-therapy"],
  },
  {
    slug: "sexual-and-vaginal-health",
    title: "Sexual & Vaginal Health",
    teaser: "Compassionate care for dryness, discomfort, low libido, and intimacy concerns.",
    image: "/womens-healthcare-vermont-transparent-pricing.avif",
    imageAlt: "Woman relaxing with her arm behind her head, eyes closed",
    cardImageClass: "",
    bannerImageClass: "object-[center_35%]",
    headline: "Sexual Health & Vaginal Health Care in Vermont",
    seoTitle: "Sexual Health & Vaginal Health Care in Vermont | Dryness, Painful Sex, Low Libido",
    metaDescription:
      "Judgment-free sexual wellness and vaginal health care in Vermont: vaginal dryness, pain with intimacy, low libido, and menopause-related changes. Telehealth or in person in Colchester.",
    intro:
      "Struggling with discomfort, dryness, or intimacy concerns is common, and it is treatable. We offer compassionate, judgment-free care for your most private health needs, so you can feel comfortable, confident, and empowered in your own body again. Our practice is LGBTQIA+ friendly.",
    listTitle: "What We Help With",
    items: [
      {
        label: "Vaginal dryness and tissue changes",
        text: "Changes in vaginal tissue caused by hormonal shifts, aging, or childbirth can be addressed with localized treatments and targeted therapies that restore tissue health and comfort.",
      },
      {
        label: "Pain with intimacy",
        text: "We take concerns about painful intercourse seriously and look for the underlying cause rather than dismissing it.",
      },
      {
        label: "Libido and sexual wellness",
        text: "Low libido often overlaps with hormones, sleep, stress, and mood. We look at the full picture and build a plan with you.",
      },
      {
        label: "A safe space",
        text: "Care that is respectful, unrushed, and welcoming to everyone, including LGBTQIA+ patients.",
      },
    ],
    noteLabel: "Hybrid Note",
    note: "Many sexual and vaginal health visits can be done privately by telehealth. In-person exams are available at our Colchester clinic on Thursdays.",
    noteLinksToRates: true,
    showOnHome: false,
    related: ["menopause-hormone-therapy", "gynecology-care", "annual-exams"],
  },
  {
    slug: "medical-weight-loss",
    title: "Medical Weight Loss Management",
    teaser: "Provider-supervised weight loss built on your labs, hormones, and health history.",
    image: "/womens-wellness-outdoor-yoga-vermont.jpg",
    imageAlt: "Woman relaxing outdoors in a yoga stretch",
    cardImageClass: "",
    bannerImageClass: "object-[center_30%]",
    headline: "Medical Weight Loss Management in Vermont",
    seoTitle: "Medical Weight Loss in Vermont | Provider-Supervised Weight Loss by Telehealth",
    metaDescription:
      "Medical weight loss management for women in Vermont: provider-supervised plans built on your labs, hormones, and health history. Telehealth across Vermont or in person in Colchester.",
    intro:
      "Losing weight is not just about willpower, especially when hormones, thyroid function, metabolism, sleep, and stress are all in play. Medical weight loss management gives you a nurse practitioner who looks at the whole picture and builds a plan around your body, your health history, and your goals.",
    listTitle: "What Medical Weight Loss Management Includes",
    items: [
      {
        label: "A full health and hormone review",
        text: "We start by listening, then review your history, symptoms, and medications, along with routine or targeted labs such as thyroid function, hormone levels, metabolic health, and nutrient status, when they help guide your plan.",
      },
      {
        label: "A personalized, provider-supervised plan",
        text: "Your plan is built around your biology and goals, with ongoing follow-up and adjustments from your provider, rather than a one-size-fits-all program.",
      },
      {
        label: "Nutrition, lifestyle, and supplement guidance",
        text: "Evidence-based nutrition plans, sleep, stress, and physical activity support, and practical vitamin and supplement recommendations.",
      },
      {
        label: "Support through menopause and midlife changes",
        text: "Weight and energy often shift during perimenopause and menopause. We address hormone changes together with your weight goals.",
      },
    ],
    noteLabel: "Hybrid Note",
    note: "Medical weight loss visits can be done by telehealth anywhere in Vermont, with evening hours until 7:00 PM, or in person at our Colchester clinic on Thursdays.",
    noteLinksToRates: true,
    related: ["weight-management", "menopause-hormone-therapy", "annual-exams"],
  },
  {
    slug: "weight-management",
    title: "Weight Management & Metabolic Health",
    teaser: "Evidence-based nutrition and hormone support for stubborn weight and energy crashes.",
    image: "/womens-nutrition-counseling-vermont.jpg",
    imageAlt: "Colorful plate of healthy foods on a wooden table",
    cardImageClass: "",
    bannerImageClass: "object-center",
    headline: "Weight Management, Menopause Weight Gain & Metabolic Health",
    seoTitle:
      "Weight Management & Menopause Weight Gain Support in Vermont | Nutrition & Metabolic Health",
    metaDescription:
      "Evidence-based weight management and metabolic health support for women in Vermont, including menopause weight gain, hormone balance, and sustainable nutrition plans. Telehealth available.",
    intro:
      "Stubborn weight, low energy, and hormonal crashes are often connected. We replace confusing fad diets with evidence-based, sustainable nutrition guidance tailored to your biology, so you can fuel your body, support your hormones, and feel like yourself at any age.",
    listTitle: "How We Approach Weight and Metabolic Health",
    items: [
      {
        label: "Look at the whole picture",
        text: "We review your symptoms and health history, along with routine or targeted labs such as thyroid function, hormone levels, metabolic health, and nutrient status, when they are helpful.",
      },
      {
        label: "Sustainable nutrition plans",
        text: "Evidence-based plans that give your body the nutrients it needs to regulate hormones naturally, instead of short-term fad diets.",
      },
      {
        label: "Menopause and midlife changes",
        text: "Weight and energy often shift during perimenopause and menopause. We address hormone changes, sleep, stress, and activity together.",
      },
      {
        label: "Vitamin and supplement guidance",
        text: "Practical recommendations on vitamins and supplements that fit your needs and your plan.",
      },
    ],
    noteLabel: "Hybrid Note",
    note: "Weight management and metabolic health visits can be done by telehealth anywhere in Vermont, with evening hours until 7:00 PM.",
    noteLinksToRates: true,
    showOnHome: false,
    related: ["medical-weight-loss", "menopause-hormone-therapy", "annual-exams"],
  },
];

export function getSpecialtyService(slug: string) {
  return specialtyServices.find((service) => service.slug === slug);
}
