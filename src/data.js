// No sample data anymore. Everything comes from the people using the app
export const categories = ["All", "Tech", "Academics", "Others"];

// "Maria Santos" -> "Maria Santos"
export const fullName = (user) => `${user.firstName} ${user.lastName}`.trim();

// "Maria Santos" -> "MS" (for the avatar circles)
export const initials = (name) =>
  name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();

// The same key for both people in a chat, no matter who is first
export const chatKey = (a, b) => [a, b].sort().join("|");