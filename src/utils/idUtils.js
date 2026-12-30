// Return a stable identifier for an entity returned by the API.
// The backend uses `id` in most endpoints but some (meals) use `_id`.
export const getId = (item) => item?.id ?? item?._id ?? null;
