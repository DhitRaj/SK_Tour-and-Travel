/**
 * Normalize and validate an Indian 10-digit mobile number.
 * Accepts optional +91 / 91 / 0 prefix and spaces/dashes.
 * Returns the clean 10-digit string, or '' if invalid.
 */
export function normalizeIndianPhone(raw) {
  let digits = String(raw || '').replace(/\D/g, '')
  if (digits.startsWith('91') && digits.length === 12) digits = digits.slice(2)
  if (digits.startsWith('0') && digits.length === 11) digits = digits.slice(1)
  return /^[6-9]\d{9}$/.test(digits) ? digits : ''
}
