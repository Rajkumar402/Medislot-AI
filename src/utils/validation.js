/**
 * Form validation utilities for contact, booking, and newsletter forms.
 */

/** Validate email format */
export function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email.trim());
}

/** Validate phone number (basic international format) */
export function isValidPhone(phone) {
  const cleaned = phone.replace(/[\s\-().]/g, '');
  return /^\+?[0-9]{10,15}$/.test(cleaned);
}

/** Validate required non-empty string */
export function isRequired(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/** Validate minimum length */
export function minLength(value, min) {
  return value.trim().length >= min;
}

/** Validate OTP code (6 digits) */
export function isValidOTP(otp) {
  return /^[0-9]{6}$/.test(otp.trim());
}

/**
 * Validate contact form fields and return errors object.
 * @param {Object} data - Form field values
 * @returns {Object} errors keyed by field name
 */
export function validateContactForm(data) {
  const errors = {};

  if (!isRequired(data.name)) {
    errors.name = 'Full name is required';
  } else if (!minLength(data.name, 2)) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!isRequired(data.email)) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!isRequired(data.phone)) {
    errors.phone = 'Phone number is required';
  } else if (!isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  if (!isRequired(data.subject)) {
    errors.subject = 'Subject is required';
  }

  if (!isRequired(data.message)) {
    errors.message = 'Message is required';
  } else if (!minLength(data.message, 10)) {
    errors.message = 'Message must be at least 10 characters';
  }

  return errors;
}

/**
 * Validate booking form fields.
 * @param {Object} data - Booking form values
 * @returns {Object} errors keyed by field name
 */
export function validateBookingForm(data) {
  const errors = {};

  if (!isRequired(data.fullName)) errors.fullName = 'Full name is required';
  if (!isRequired(data.email)) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email';
  }
  if (!isRequired(data.phone)) {
    errors.phone = 'Phone is required';
  } else if (!isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }
  if (!isRequired(data.department)) errors.department = 'Please select a department';
  if (!isRequired(data.doctor)) errors.doctor = 'Please select a doctor';
  if (!isRequired(data.date)) errors.date = 'Please select a date';
  if (!isRequired(data.timeSlot)) errors.timeSlot = 'Please select a time slot';

  return errors;
}

/**
 * Validate newsletter subscription email.
 * @param {string} email
 * @returns {string|null} error message or null if valid
 */
export function validateNewsletterEmail(email) {
  if (!isRequired(email)) return 'Email is required';
  if (!isValidEmail(email)) return 'Please enter a valid email address';
  return null;
}
