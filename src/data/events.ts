export type WeddingEvent = {
  id: "wedding";
  dateLabel: string;
  title: string;
  time: string;
  secondaryTime?: string;

  eyebrow: string;
  particle: "leaf" | "marigold" | "rose";
};

export const events: WeddingEvent[] = [
  {
    id: "wedding",
    dateLabel: "Monday · 18 January 2027",
    title: "Wedding",
    time: "Reception of Baraat · 4:00 PM",
    secondaryTime: "Wedding Ceremony · 6:00 PM",
    eyebrow: "The beginning of forever",
    particle: "rose",
  },
];

export const venueDetails = {
  name: "UDMAN HOTELS & RESORTS",
  address: "Plot No. R-1, Builders Area, Near P3 Circle, Greater Noida – 201310",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=UDMAN+HOTELS+%26+RESORTS%2C+Plot+No.+R-1%2C+Builders+Area%2C+Near+P3+Circle%2C+Greater+Noida+201310",
};

export const rsvpContacts = [
  { name: "Anurag Tiwari", phone: "9811029985" },
  { name: "Kavish Mishra", phone: "9711354653"  },
  { name: "Shivangi Tiwari Mishra", phone: "9899568180" },
];
