import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./page/LandingPage";
import SignIn from "./acountManage/Signin";
import SignUp from "./acountManage/Signup";
import ForgetPassword from "./acountManage/forgetPassword";
import Home from "./page/Home";
import Profile from "./page/Profile";
import Discover from "./page/Discover";
import Journey from "./page/Journey";
import ActivityDetailCard from "./page/ActivityDetailCard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgetPassword" element={<ForgetPassword />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Journey" element={<Journey />} />
        <Route path="/Discover" element={<Discover />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/activity/:id" element={<ActivityDetailCard/>} />
      </Routes>
    </BrowserRouter>
  );
}