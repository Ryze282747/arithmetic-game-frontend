import LoginForm from '../components/LoginForm.jsx';
import SignupForm from '../components/SignupForm.jsx';

export const LOGIN_CARDS = {
  student: {
    logo: "ri-graduation-cap-line",
    subtitle: "Login and play to keep building your math skills.",
    title: "Student Login",
    FormComponent: LoginForm
  },
  admin: {
    logo: "ri-briefcase-line",
    subtitle: "Login to manage the system and monitor student progress",
    title: "Admin Login",
    FormComponent: LoginForm
  }
}

export const SIGNUP_CARD = {
  logo: "ri-graduation-cap-line",
  subtitle: "Create an account to start your arithmetic adventure.",
  title: "Student Signup",
  FormComponent: SignupForm
}