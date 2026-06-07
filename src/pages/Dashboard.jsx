import { signOut } from "firebase/auth";
import { auth } from "./firebase/firebase";
import { useNavigate } from "react-router-dom";

function Dashboard() {

    
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <p>Welcome to Todo App</p>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;