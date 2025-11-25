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
    if (!values.code?.trim()) {
        errors.code = 'Code is required';
    } 
    return errors;
}
function validateResetPassword(values) {
  const errors = {};

  if (!values.password?.trim()) {
    errors.password = 'Password is required';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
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

// src/utils/validate.js

// src/utils/validators.js

export function validateCurrentPassword(values, checkpassword) {
  const errors = {};

  if (!values.password?.trim()) {
    errors.password = 'Password is required';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  } else if (values.password !== checkpassword) {
    errors.password = 'Password does not match';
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
  validateContactUs ,
  validateProfile,
  validateResetPassword,
};