export interface F1Car {
  id: string;
  name: string;
  year: string;
  description: string;
  tagline: string;
  topSpeed: number; // in km/h
  acceleration: number; // 0-100 in seconds
  weight: number; // in kg
  horsepower: number; // hp
  engine: string;
  chassis: string;
  driverName: string;
  aeroEfficiency: number; // score percent, e.g. 98
  downforceRating: string; // e.g., "Maximum"
  telemetryPoints: { speed: number; downforce: number; RPM: number; round: number }[];
  sidepodFeature: string;
  coolingTech: string;
  cardImageColor: string; // Tailwind bg color class
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  carChoice: string;
  inquiry: string;
}
