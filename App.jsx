import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./page/LandingPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* add /login, /signup, /discover ... as you build them */}
      </Routes>
    </BrowserRouter>
  );
}