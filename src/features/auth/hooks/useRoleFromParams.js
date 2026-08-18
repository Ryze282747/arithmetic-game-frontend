import { useParams } from 'react-router-dom';

const VALID_ROLES = ["student", "admin"];

export default function useRoleFromParams() {
  
  const { user } = useParams();
  const role = user?.toLowerCase();
  const isValid = user && VALID_ROLES.includes(role);
  
  return {
    role: isValid ? role : null,
    isValid,
    redirect: !isValid ? "/login/student" : null,
  };
  
}