import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/login";
import Signup from "../pages/signup";
import Home from "../pages/home";
import MovieList from "../pages/movieList";


const AppRoutes = () => {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/movies" element={<MovieList />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;