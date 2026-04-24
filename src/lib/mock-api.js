import listings from "@/data/listings.json";
import users from "@/data/users.json";
import roommateProfiles from "@/data/roommate-profiles.json";
import conversations from "@/data/conversations.json";

export function simulateDelay() {
  return new Promise((resolve) => setTimeout(resolve, 300));
}

export async function getListings(filters = {}) {
  await simulateDelay();
  let results = [...listings];

  if (filters.neighborhood) {
    results = results.filter((l) => l.neighborhood === filters.neighborhood);
  }
  if (filters.minPrice != null) {
    results = results.filter((l) => l.price >= filters.minPrice);
  }
  if (filters.maxPrice != null) {
    results = results.filter((l) => l.price <= filters.maxPrice);
  }
  if (filters.bedrooms != null) {
    results = results.filter((l) => l.bedrooms === filters.bedrooms);
  }

  return results;
}

export async function getListingById(id) {
  await simulateDelay();
  return listings.find((l) => l.id === id) ?? null;
}

export async function getUsers() {
  await simulateDelay();
  return [...users];
}

export async function getUserById(id) {
  await simulateDelay();
  return users.find((u) => u.id === id) ?? null;
}

export async function getRoommateProfiles() {
  await simulateDelay();
  return [...roommateProfiles];
}

export async function getRoommateProfileByUserId(userId) {
  await simulateDelay();
  return roommateProfiles.find((p) => p.user_id === userId) ?? null;
}

export async function getCompatibilityScore(userA_id, userB_id) {
  await simulateDelay();

  const profileA = roommateProfiles.find((p) => p.user_id === userA_id);
  const profileB = roommateProfiles.find((p) => p.user_id === userB_id);

  if (!profileA || !profileB) return 0;

  let score = 0;

  if (profileA.sleep_schedule === profileB.sleep_schedule) score += 25;
  if (profileA.cleanliness === profileB.cleanliness) score += 25;
  if (profileA.social_level === profileB.social_level) score += 25;
  if (profileA.guests === profileB.guests) score += 25;

  return score;
}

export async function getConversations(userId) {
  await simulateDelay();
  return conversations.filter((c) => c.participant_ids.includes(userId));
}

export async function getConversationById(id) {
  await simulateDelay();
  return conversations.find((c) => c.id === id) ?? null;
}
