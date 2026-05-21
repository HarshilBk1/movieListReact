import { useState } from "react";
import { useDispatch } from "react-redux";
import { signup } from "../redux/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {

  const [formData, setFormData] = useState({
    name: "",
    email:"",
    password:"",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(signup(formData));

    navigate("/home");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">

      <div className="card shadow p-4 w-50">

        <h2 className="text-center mb-4">SignIn</h2>

        <form onSubmit={handleSubmit}>

          <input type="text" name="name" placeholder="Enter Name" className="form-control mb-3" onChange={handleChange}
          />

          <input type="email" name="email" placeholder="Enter Email" className="form-control mb-3" onChange={handleChange}/>

          <input type="password" name="password" placeholder="Enter Password" className="form-control mb-3" onChange={handleChange}/>

          <button className="btn btn-dark w-100">
            Signup
          </button>

        </form>

        <p className="mt-3 text-center">
          Already have account ?
          <Link to="/"> Login </Link>
        </p>

      </div>

    </div>
  );
};

export default Signup;