/**
 * Town pages (/locations/<slug>). In-person care is only at the Colchester
 * clinic; every other town is served by telehealth plus the Colchester clinic.
 *
 * driveMinutes are rough estimates from the Colchester clinic and should be
 * double-checked in a maps app before launch.
 */
export interface Town {
  slug: string;
  name: string;
  area: "Chittenden County" | "Franklin County" | "Grand Isle County";
  driveMinutes: number;
  /** Unique intro paragraph for this town */
  blurb: string;
  /** Slugs of nearby towns to cross-link */
  nearby: string[];
}

export const towns: Town[] = [
  {
    slug: "colchester",
    name: "Colchester",
    area: "Chittenden County",
    driveMinutes: 0,
    blurb:
      "Our clinic is right here in Colchester at 302 Mountain View Drive, Suite 102B. If you live or work in Colchester, you can see Bethany in person on Thursdays without leaving town, and book telehealth on Tuesdays, Fridays, and Saturdays when a video visit fits your day better.",
    nearby: ["winooski", "essex-junction", "milton", "south-burlington"],
  },
  {
    slug: "burlington",
    name: "Burlington",
    area: "Chittenden County",
    driveMinutes: 15,
    blurb:
      "From the Old North End to the South End, Burlington patients are a short drive from our Colchester clinic for Thursday in-person visits, including annual exams and migraine injections. For everything that does not need a hands-on exam, telehealth means no parking and no commute.",
    nearby: ["south-burlington", "winooski", "shelburne", "colchester"],
  },
  {
    slug: "south-burlington",
    name: "South Burlington",
    area: "Chittenden County",
    driveMinutes: 15,
    blurb:
      "South Burlington is a quick trip up to our Colchester clinic, which makes Thursday in-person visits easy to fit around work and family schedules. Evening telehealth until 7:00 PM on Tuesdays and Fridays is popular with South Burlington patients who cannot get away during the day.",
    nearby: ["burlington", "williston", "shelburne", "winooski"],
  },
  {
    slug: "winooski",
    name: "Winooski",
    area: "Chittenden County",
    driveMinutes: 10,
    blurb:
      "Winooski is one of our closest neighbors, only minutes from the Colchester clinic. Patients here can choose a Thursday in-person visit for exams and procedures, or a telehealth visit from home for follow-ups, prescriptions, and questions.",
    nearby: ["colchester", "burlington", "essex-junction", "south-burlington"],
  },
  {
    slug: "essex-junction",
    name: "Essex Junction",
    area: "Chittenden County",
    driveMinutes: 15,
    blurb:
      "Essex and Essex Junction patients can reach our Colchester clinic quickly for annual wellness exams and in-office procedures on Thursdays. Telehealth covers the rest, with extended evening hours for busy households.",
    nearby: ["williston", "colchester", "winooski", "milton"],
  },
  {
    slug: "williston",
    name: "Williston",
    area: "Chittenden County",
    driveMinutes: 25,
    blurb:
      "Williston patients can combine a single Thursday trip to Colchester for hands-on care with telehealth for follow-up, so you only drive when you need to. Many of our Williston patients book their menopause and hormone therapy check-ins by video.",
    nearby: ["essex-junction", "south-burlington", "shelburne", "burlington"],
  },
  {
    slug: "milton",
    name: "Milton",
    area: "Chittenden County",
    driveMinutes: 15,
    blurb:
      "Milton sits just north of our Colchester clinic, so in-person Thursday visits are an easy drive. When the weather turns, telehealth lets you see Bethany from home without a winter drive.",
    nearby: ["colchester", "georgia", "south-hero", "essex-junction"],
  },
  {
    slug: "shelburne",
    name: "Shelburne",
    area: "Chittenden County",
    driveMinutes: 30,
    blurb:
      "Shelburne patients often choose telehealth for most visits and make one planned trip to Colchester on a Thursday for an annual exam, breast exam, or trigger point and nerve block treatment.",
    nearby: ["south-burlington", "williston", "burlington", "colchester"],
  },
  {
    slug: "st-albans",
    name: "St. Albans",
    area: "Franklin County",
    driveMinutes: 35,
    blurb:
      "Living miles from the nearest women's health clinic should not mean going without care. St. Albans and Franklin County patients can see Bethany by telehealth from home, and drive to Colchester only for Thursday visits that need an in-person exam.",
    nearby: ["georgia", "swanton", "milton", "colchester"],
  },
  {
    slug: "georgia",
    name: "Georgia",
    area: "Franklin County",
    driveMinutes: 25,
    blurb:
      "Georgia is about halfway between St. Albans and our Colchester clinic. Patients here use telehealth for menopause care, hormone therapy, acute infections, and contraception, and come in on Thursdays when an in-person exam is needed.",
    nearby: ["milton", "st-albans", "colchester", "swanton"],
  },
  {
    slug: "swanton",
    name: "Swanton",
    area: "Franklin County",
    driveMinutes: 45,
    blurb:
      "For Swanton patients, telehealth is the simplest way to get thoughtful, unhurried women's healthcare without a long drive. A Thursday visit at our Colchester clinic is there when you need an exam or procedure.",
    nearby: ["st-albans", "georgia", "milton", "colchester"],
  },
  {
    slug: "south-hero",
    name: "South Hero",
    area: "Grand Isle County",
    driveMinutes: 25,
    blurb:
      "Island living can make a quick appointment feel complicated. South Hero patients can see Bethany by telehealth from home, and plan a single Thursday trip to Colchester for in-person care.",
    nearby: ["grand-isle", "milton", "colchester", "burlington"],
  },
  {
    slug: "grand-isle",
    name: "Grand Isle",
    area: "Grand Isle County",
    driveMinutes: 30,
    blurb:
      "Grand Isle patients can avoid the trip entirely for many visits. Telehealth covers menopause and hormone care, sexual and vaginal health, contraception, and acute infections, with in-person visits available in Colchester on Thursdays.",
    nearby: ["south-hero", "milton", "colchester", "burlington"],
  },
];

export function getTown(slug: string) {
  return towns.find((town) => town.slug === slug);
}
