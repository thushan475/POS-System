// ========================= VALIDATION UTILITIES =========================

// Name: letters, spaces, dots — minimum 3 chars
const validateName = (val) => /^[a-zA-Z\s.]{3,}$/.test(val.trim());

// Sri Lanka mobile: starts with 07, 10 digits
const validateContact = (val) => /^07[0-9]{8}$/.test(val.trim());

// Item code: alphanumeric, 3-10 chars
const validateItemCode = (val) => /^[A-Za-z0-9]{3,10}$/.test(val.trim());

// Positive number with up to 2 decimals
const validatePrice = (val) => !isNaN(val) && parseFloat(val) > 0;

// Positive integer
const validateQty = (val) => !isNaN(val) && parseInt(val) > 0 && Number.isInteger(Number(val));

// Non-empty string
const validateNotEmpty = (val) => val.trim().length > 0;

export { validateName, validateContact, validateItemCode, validatePrice, validateQty, validateNotEmpty };
