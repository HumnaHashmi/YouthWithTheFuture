// src/utils/validate.js

function validateLogin(values) {
  const errors = {};
  const emailRegex = /\S+@\S+\.\S+/;

  if (!values.email) {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(values.email)) {
    errors.email = 'Invalid email';
  }

  if (!values.password) {
    errors.password = 'Password is required';
  } else if (values.password.length < 6) {
    errors.password = 'Password too short';
  }

  return errors;
}

function validateRegister(values) {
  const errors = {};
  const emailRegex = /\S+@\S+\.\S+/;
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;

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
  } else if (!phoneRegex.test(values.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  // Password validation
  if (!values.password) {
    errors.password = 'Password is required';
  } else if (values.password.length < 6) {
    errors.password = 'Password too short';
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
    const codeRegex = /^[0-9]{6}$/; // Assuming a 6-digit code
    if (!values.code?.trim()) {
        errors.code = 'Code is required';
    } else if (!codeRegex.test(values.code)) {
        errors.code = 'Invalid code format';
    }
    return errors;
}

export { validateLogin, validateRegister, validateForgotPassword, validateVerifyCode };

