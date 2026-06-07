import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../firebase/firebase";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "./firebase/firebase";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Registration Successful");
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <h1>Register</h1>

      <form onSubmit={handleRegister}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Register
        </button>

        <p>
            Already have an account?
            <Link to="/"> Login</Link>
        </p>

      </form>
    </div>
  );
}

export default Register;