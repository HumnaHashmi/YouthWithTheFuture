// src/hooks/useForm.js

import { useState } from 'react';

const useForm = (initialValues, validate, onSubmit) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

const handleChange = (field, value) => {
    setValues({ ...values, [field]: value });
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleSubmit = () => {
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSubmit();
    }
  };

    const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };


  return { values,setValues, handleChange, handleSubmit,resetForm,setErrors, errors };
};

export default useForm;
