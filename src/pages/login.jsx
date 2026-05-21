import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { login } from "../redux/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      user?.email === email &&
      user?.password === password
    ) {
      dispatch(login(user));
      navigate("/home");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">

      <div className="card shadow p-4 w-50">

        <h2 className="text-center mb-4">Login</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="email" placeholder="Enter Email" className="form-control mb-3" onChange={(e) => setEmail(e.target.value)}/>

          <input type="password" placeholder="Enter Password" className="form-control mb-3" onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-primary w-100">
            Login
          </button>

        </form>

        <p className="mt-3 text-center">
          Create New Account ?
          <Link to="/signup"> Signup </Link>
        </p>

      </div>

    </div>
  );
};

export default Login;