import styles from './LoginForm.module.css';
import useForm from '../hooks/useForm.js';
import useAsync from '../hooks/useAsync.js';
import useAuth from '../hooks/useAuth.js';

import { useState } from 'react';
import { useParams } from 'react-router-dom';

function LoginForm() {
  
  const [showPassword, setShowPassword] = useState(false);
  
  const { user } = useParams();
  const { login } = useAuth();
  
  const { formData, handleChange, resetForm } = useForm({
    username: "",
    password: "",
    role: user
  });
  
  const { 
    loading,
    error,
    execute: submitLogin
  } = useAsync(login);
  
  const submit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await submitLogin(formData);
      console.log(res);
      resetForm();
    } catch (e) {
      console.error(e);
    }
  }
  
  const toggleEye = () => {
    setShowPassword(prev => !prev);
  }
  
  return(
    
    <form onSubmit={submit} className={styles.form}>
      
      <div className={styles.emailGroup}>
        <i className="ri-mail-line"></i>
        <input type="text" name="username" placeholder="Enter your username" onChange={handleChange} value={formData.username}/>
      </div>
      
      <div className={styles.passwordGroup}>
        <i className="ri-lock-line"></i>
        <input type={showPassword ? "text" : "password"} name="password" placeholder="Enter your password" onChange={handleChange} value={formData.password}/>
        <i className={showPassword ? "ri-eye-off-line" : "ri-eye-line"} onClick={toggleEye}></i>
      </div>
      
      {error && <p className={styles.error}>{error}</p>}
      
      <button type="submit" disabled={loading}>
        {loading ? "Loading..." : "Login" }
      </button>
      
    </form>
    
  );
  
}

export default LoginForm;