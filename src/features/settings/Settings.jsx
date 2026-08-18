import useAuth from '../auth/hooks/useAuth.js';

function Settings() {
  
  const { logout } = useAuth();
  
  return(
    <>
      <p>Settings</p>
      
      <button onClick={logout}>Logout</button>
      
    </>
  );
}

export default Settings;