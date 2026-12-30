// Normalize a Saudi phone number to the +9665xxxxxxxx format.
// Accepts inputs like "05xxxxxxxx", "5xxxxxxxx", "+9665xxxxxxxx", "9665xxxxxxxx",
// with spaces or dashes. Returns the original trimmed value if it can't be parsed
// so we never send an empty/garbled phone by accident.
export const formatSaudiPhone = (phone) => {
  if (!phone) return "";
  const raw = String(phone).trim();
  const digits = raw.replace(/[\s-]/g, "").replace(/^\+/, "");
  // 966 5xxxxxxxx (12 digits with country code)
  if (/^9665\d{8}$/.test(digits)) return `+${digits}`;
  // 05xxxxxxxx (10 digits with leading zero)
  if (/^05\d{8}$/.test(digits)) return `+966${digits.substring(1)}`;
  // 5xxxxxxxxx (9 digits without leading zero)
  if (/^5\d{8}$/.test(digits)) return `+966${digits}`;
  // Unknown format – return as the user typed it (trimmed)
  return raw;
};

// Display a Saudi number locally (05xxxxxxxx) when possible.
export const displaySaudiPhone = (phone) => {
  if (!phone) return "";
  const digits = String(phone).replace(/[\s-]/g, "").replace(/^\+/, "");
  if (/^9665\d{8}$/.test(digits)) return `0${digits.substring(3)}`;
  return String(phone);
};
