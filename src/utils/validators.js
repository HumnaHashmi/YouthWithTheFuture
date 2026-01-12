// src/utils/validate.js

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

function validatePassword(password) {
  if (!password) return 'Password is required';
  if (password.length < 8) return 'Password must be at least 8 characters long';
  if (!passwordRegex.test(password))
    return 'Password must include uppercase, lowercase, number, and special character';
  return null;
}

function validateLogin(values) {
  const errors = {};
  const emailRegex = /\S+@\S+\.\S+/;

  if (!values.email) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(values.email)) {
    errors.email = 'Invalid email';
  }

  const passwordError = validatePassword(values.password);
  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
}

function validateRegister(values) {
  const errors = {};
  const emailRegex = /\S+@\S+\.\S+/;
  // const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;

  // First Name validation
  if (!values.firstName?.trim()) {
    errors.firstName = 'First name is required';
  }

  // Last Name validation
  if (!values.lastName?.trim()) {
    errors.lastName = 'Last name is required';
  }

  // Email validation
  if (!values.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(values.email)) {
    errors.email = 'Invalid email';
  }

  // Phone validation
  if (!values.phone?.trim()) {
    errors.phone = 'Phone number is required';
  }
  // else if (!phoneRegex.test(values.phone)) {
  //   errors.phone = 'Please enter a valid phone number';
  // }

  const passwordError = validatePassword(values.password);
  if (passwordError) {
    errors.password = passwordError;
  }

  // Confirm Password validation
  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
}

function validateForgotPassword(values) {
  const errors = {};
  const emailRegex = /\S+@\S+\.\S+/;

  if (!values.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(values.email)) {
    errors.email = 'Please enter a valid email address';
  }

  return errors;
}

function validateVerifyCode(values) {
  const errors = {};
  if (!values.code?.trim()) {
    errors.code = 'Code is required';
  }
  return errors;
}
function validateResetPassword(values) {
  const errors = {};

  const passwordError = validatePassword(values.password);
  if (passwordError) {
    errors.password = passwordError;
  }

  if (!values.confirmPassword?.trim()) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
}
function validateContactUs(values) {
  const errors = {};
  const emailRegex = /\S+@\S+\.\S+/;
  const phoneRegex = /^[\+]?[0-9-]{10,16}$/;
  // First Name validation
  if (!values.firstName?.trim()) {
    errors.firstName = 'First name is required';
  }

  // Last Name validation
  if (!values.lastName?.trim()) {
    errors.lastName = 'Last name is required';
  }

  // Email validation
  if (!values.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(values.email)) {
    errors.email = 'Invalid email address';
  }

  // Phone validation
  if (!values.phone?.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!phoneRegex.test(values.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  // Subject validation
  if (!values.subject?.trim()) {
    errors.subject = 'Subject is required';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters';
  } else if (values.subject.trim().length > 100) {
    errors.subject = 'Subject must be less than 100 characters';
  }

  // Message validation
  if (!values.message?.trim()) {
    errors.message = 'Message is required';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters';
  } else if (values.message.trim().length > 1000) {
    errors.message = 'Message must be less than 1000 characters';
  }

  return errors;
}

export function validateCurrentPassword(values) {
  const errors = {};

  const passwordError = validatePassword(values.currentPassword);
  if (passwordError) {
    errors.currentPassword = passwordError;
  }

  return errors;
}

function validateProfile(values) {
  const errors = {};
  const phoneRegex = /^[\+]?[0-9-]{10,16}$/;

  if (!values.firstName?.trim()) {
    errors.firstName = 'First name is required';
  }

  if (!values.lastName?.trim()) {
    errors.lastName = 'Last name is required';
  }

  if (!values.phone?.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!phoneRegex.test(values.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  if (!values.country) {
    errors.country = 'Country is required';
  }

  if (!values.state) {
    errors.state = 'State is required';
  }

  if (!values.city) {
    errors.city = 'City is required';
  }

  return errors;
}

export {
  validateLogin,
  validateRegister,
  validateForgotPassword,
  validateVerifyCode,
  validateContactUs,
  validateProfile,
  validateResetPassword,
};
