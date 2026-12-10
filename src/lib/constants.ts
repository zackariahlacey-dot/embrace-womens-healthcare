/**
 * Athena self-scheduling: new and established patients booking directly
 * with Bethany Cook, NP.
 */
export const BOOK_NEW_PATIENT_URL =
  "https://consumer.scheduling.athena.io/?locationId=36255-1&practitionerId=36255-1";

/**
 * Athena Patient Portal: established-patient sign-in, specific to this
 * practice's athenahealth account.
 */
export const PATIENT_PORTAL_URL = "https://36255-1.portal.athenahealth.com";

/**
 * athenaPatient mobile app: same portal account, for patients who prefer
 * the app over the browser.
 */
export const PATIENT_APP_IOS_URL = "https://apps.apple.com/us/app/athenapatient/id1644169294";
export const PATIENT_APP_ANDROID_URL =
  "https://play.google.com/store/apps/details?id=com.athenahealth.athenapatient";

/**
 * JotForm HIPAA form ID for the patient contact / appointment request form.
 * Embed handler auto-resizes the iframe based on postMessage from JotForm.
 */
export const JOTFORM_ID = "262056886342059";

/**
 * Colchester clinic. In-person visits are held here on Thursdays,
 * starting January 7.
 */
export const CLINIC_STREET = "302 Mountain View Drive, Suite 102B";
export const CLINIC_CITY = "Colchester, VT 05446";
export const CLINIC_ADDRESS = `${CLINIC_STREET}, ${CLINIC_CITY}`;
export const CLINIC_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=302+Mountain+View+Drive+Suite+102B+Colchester+VT+05446";
export const IN_PERSON_START = "January 7";

export const SITE_URL = "https://www.embracewomenshealthcare.com";
export const BUSINESS_NAME = "Embrace Women's Healthcare";
export const BUSINESS_PHONE = "+1-802-735-9779";

/**
 * Office hours. Shown in the footer and on the Contact page.
 */
export interface OfficeHoursRow {
  day: string;
  hours: string;
  mode: string;
}

export const OFFICE_HOURS: OfficeHoursRow[] = [
  { day: "Tuesday", hours: "8:00 AM - 7:00 PM", mode: "Telehealth only" },
  { day: "Thursday", hours: "8:00 AM - 5:00 PM", mode: "In-person clinic visits" },
  { day: "Friday", hours: "8:00 AM - 7:00 PM", mode: "Telehealth only" },
  { day: "Saturday", hours: "8:00 AM - 12:00 PM", mode: "Telehealth only" },
];
