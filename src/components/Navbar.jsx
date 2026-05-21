import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/auth/authSlice";

const Navbar = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {

    dispatch(logout());

    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

      <div className="container-fluid">

        <Link className="navbar-brand fw-bold fs-4" to="/home">
          Movie Library
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link" to="/home">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/movies">
                Popular Movies
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/search">
                Search Movies
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/favorites">
                Favorites
              </Link>
            </li>

            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">

              <button
                className="btn btn-warning"
                onClick={handleLogout}
              >
                Logout
              </button>

            </li>

          </ul>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;