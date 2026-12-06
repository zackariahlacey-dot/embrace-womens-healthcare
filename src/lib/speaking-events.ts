export const SPEAKING_EVENTS_PATH = "/patient-info/speaking-events-and-media";

export const speakingVenue = {
  name: "Colchester Recreation Center",
  address: "80 Dick Mazza Drive, Colchester, VT 05446",
  registrationPhone: "802-264-5640",
  registrationTel: "8022645640",
  fee: "$22/person",
};

export interface SpeakingSession {
  name: string;
  talks: { date: string; topic: string }[];
}

export const speakingSessions: SpeakingSession[] = [
  {
    name: "Session A",
    talks: [
      { date: "February 11", topic: "Understanding Hormones Across the Lifetime" },
      { date: "February 18", topic: "Strong Bones, Strong Muscles, Steady on your Feet" },
    ],
  },
  {
    name: "Session B",
    talks: [
      { date: "March 11", topic: "Understanding Hormones Across the Lifetime" },
      { date: "March 18", topic: "Strong Bones, Strong Muscles, Steady on your Feet" },
    ],
  },
];
