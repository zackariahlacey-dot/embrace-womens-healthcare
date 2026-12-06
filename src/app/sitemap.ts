import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/constants";
import { SPEAKING_EVENTS_PATH } from "@/lib/speaking-events";
import { specialtyServices } from "@/lib/specialty-services";
import { towns } from "@/lib/towns";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });

  return [
    page("/", 1),
    page("/about", 0.8),
    page("/services", 0.9),
    page("/services/clinical-focus-areas", 0.7),
    ...specialtyServices.map((service) => page(`/services/${service.slug}`, 0.9)),
    page("/locations", 0.8),
    ...towns.map((town) => page(`/locations/${town.slug}`, 0.8)),
    page("/self-pay-rates", 0.8),
    page("/your-care-experience", 0.6),
    page("/new-patients", 0.7),
    page("/contact", 0.7),
    page("/patient-info", 0.5),
    page("/patient-info/patient-resources", 0.5),
    page("/patient-info/patient-resources/how-to-submit-a-superbill", 0.5),
    page("/patient-info/newsletters", 0.4),
    page(SPEAKING_EVENTS_PATH, 0.5),
  ];
}
