// All the repeating data lives here as arrays of objects
export const categories = ["All", "Tech", "Academics", "Others"];

export const availableItems = [
  { id: 1, name: "Laptop Lenovo", icon: "bi-laptop", description: "Help for editing. Lightly used.", category: "Tech", date: "2026-09-26", time: "09:45 - 17:00", location: "Cafeteria" },
  { id: 2, name: "Compact Umbrella", icon: "bi-umbrella-fill", description: "Available for pickup during rain.", category: "Others", date: "2026-09-06", time: "08:00 - 18:00", location: "Main Library Lobby" },
  { id: 3, name: "HDMI Cable", icon: "bi-plug-fill", description: "6ft HDMI cable for presentations.", category: "Tech", date: "2026-09-10", time: "10:00 - 15:00", location: "Engineering Bldg" },
  { id: 4, name: "Scientific Calculator", icon: "bi-calculator-fill", description: "TI-84 / Casio FX series. Great condition.", category: "Academics", date: "2026-09-06", time: "10:00 - 16:00", location: "Math Building" },
  { id: 5, name: "Basketball", icon: "bi-trophy-fill", description: "Spalding official size.", category: "Others", date: "2026-09-06", time: "15:00 - 20:00", location: "Gym Entrance" },
  { id: 6, name: "Tripod Stand", icon: "bi-camera-fill", description: "Adjustable tripod for cameras.", category: "Tech", date: "2026-09-08", time: "11:00 - 19:00", location: "Multimedia Lab" },
];

export const communityRequests = [
  { id: 101, name: "MacBook Charger", icon: "bi-battery-charging", description: "USB-C Power Adapter. Needed ASAP!", category: "Tech", date: "2026-09-06", time: "14:00 - 17:00", location: "Library Lobby" },
  { id: 102, name: "Scientific Calculator", icon: "bi-calculator-fill", description: "TI-84 for Physics midterms.", category: "Academics", date: "2026-09-07", time: "09:00 - 12:00", location: "Room 203" },
  { id: 103, name: "Extension Cord", icon: "bi-plug-fill", description: "Need a 10ft extension cord.", category: "Others", date: "2026-09-06", time: "12:00 - 18:00", location: "Auditorium" },
  { id: 104, name: "Textbook: Calculus", icon: "bi-book-fill", description: "Stewart Calculus 8th edition.", category: "Academics", date: "2026-09-11", time: "09:00 - 13:00", location: "Library" },
];

// Sample community members (change the names to anything you like)
export const peers = [
  { id: 1, name: "Maria Santos", email: "maria.santos@example.com", major: "Information Technology" },
  { id: 2, name: "Josh Reyes", email: "josh.reyes@example.com", major: "Computer Science" },
  { id: 3, name: "Ana Cruz", email: "ana.cruz@example.com", major: "Engineering" },
  { id: 4, name: "Paolo Lim", email: "paolo.lim@example.com", major: "Business" },
  { id: 5, name: "Bea Garcia", email: "bea.garcia@example.com", major: "Information Technology" },
];

// Replies the peers send back automatically
export const autoReplies = [
  "Sure, that works for me!",
  "Thanks for reaching out. Let me check and get back to you.",
  "Okay, see you at the pickup spot.",
  "Is tomorrow afternoon okay?",
];

// "Maria Santos" -> "MS" (for the avatar circles)
export const initials = (name) =>
  name.split(" ").map((word) => word[0]).join("");