// TODO: Validation functions
// This file will contain:
// - Email validation
// - Password validation
// - Phone validation
// - URL validation
// - Custom validators

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  // Minimum 6 characters
  return password.length >= 6;
};

export const validatePasswordStrength = (password: string): 'weak' | 'medium' | 'strong' => {
  if (password.length < 8) return 'weak';
  
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*]/.test(password);
  
  if (hasUppercase && hasNumber && hasSpecialChar) {
    return 'strong';
  }
  if (hasUppercase || hasNumber) {
    return 'medium';
  }
  return 'weak';
};

export const validatePanoramaTitle = (title: string): boolean => {
  return title.trim().length > 0 && title.length <= 100;
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};
