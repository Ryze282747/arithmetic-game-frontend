import { useState } from 'react';

export default function useForm(initialVal) {
  const [formData, setFormData] = useState(initialVal);
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }
  
  const resetForm = () => {
    setFormData(initialVal);
  }
  
  return { formData, handleChange, resetForm };
  
}