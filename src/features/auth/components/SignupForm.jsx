import useForm from '../hooks/useForm.js';
import useAsync from '../hooks/useAsync.js';
import useAuth from '../hooks/useAuth.js';

import styles from './SignupForm.module.css';

import { useState } from 'react';

function SignupForm() {
  
  const { signup } = useAuth();
  
  const { formData, handleChange, resetForm } = useForm({
    username: "",
    password: "",
    confirmPassword: ""
  });
  
  const { 
    loading,
    error,
    execute: submitSignup
  } = useAsync(signup);
  
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false
  });
  const [successMsg, setSuccessMsg] = useState(null);
  
  const submit = async (e) => {
    e.preventDefault();
    
    setSuccessMsg(null);
    
    try {
      const res = await submitSignup(formData);
      setSuccessMsg(res.data?.msg);
      console.log(res.data);
      resetForm();
    } catch (e) {
      console.error(e.response?.data?.msg);
    }
    
  }
  
  const toggleEye = (field) => {
    
    setShowPassword(prev => ({
      ...prev,
      [field]:!prev[field],
    }));
    
  }
  
  return(
    
    <form onSubmit={submit} className={styles.form}>
      
      <div className={styles.emailGroup}>
        <i className="ri-mail-line"></i>
        <input type="text" name="username" placeholder="Enter a new username" onChange={handleChange} value={formData.username}/>
      </div>
      
      <div className={styles.passwordGroup}>
        <i className="ri-lock-line"></i>
        <input type={showPassword.password ? "text" : "password"} name="password" placeholder="Enter a strong password" onChange={handleChange} value={formData.password}/>
        <i className={showPassword.password ? "ri-eye-off-line" : "ri-eye-line"} onClick={() => toggleEye("password")}></i>
      </div>
      
      <div className={styles.passwordGroup}>
        <i className="ri-lock-line"></i>
        <input type={showPassword.confirmPassword ? "text" : "password"} name="confirmPassword" placeholder="Confirm your password" onChange={handleChange} value={formData.confirmPassword}/>
        <i className={showPassword.confirmPassword ? "ri-eye-off-line" : "ri-eye-line"} onClick={() => toggleEye("confirmPassword")}></i>
      </div>
      
      {error && <p className={styles.error}>{error}</p>}
      
      {successMsg && <p className={styles.success}>{successMsg}</p>}
      
      <button type="submit" disabled={loading}>
        {loading ? "Creating your account..." : "Signup"}
      </button>
      
    </form>
    
  );
  
}

export default SignupForm;