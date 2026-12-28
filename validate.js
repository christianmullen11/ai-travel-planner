// Returns an error message, or null if the trip details are fine
export function validateTrip({ destination, days, budget, interests = '' }) {
  // must be text, not just spaces, and not too long
  if (typeof destination !== 'string' || !destination.trim() || destination.length > 100) {
    return 'Enter a destination.';
  }
  // must be a whole number from 1 to 14
  if (!Number.isInteger(Number(days)) || days < 1 || days > 14) {
    return 'Days must be 1 to 14.';
  }
  // must exist and be zero or more
  if (!budget || !(Number(budget) >= 0)) {
    return 'Enter a valid budget.';
  }
  // optional, but limited in length
  if (typeof interests !== 'string' || interests.length > 200) {
    return 'Interests are too long.';
  }
  return null;   // no problems
}