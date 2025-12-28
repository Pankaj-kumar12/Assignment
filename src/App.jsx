import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Footer from "./components/Footer";

const pages = ["/", "/login", "/signup", "/profile"];

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const index = pages.indexOf(location.pathname);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-[360px] h-[640px] bg-white shadow-xl flex flex-col relative">
        <div className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
        <Footer
          index={index}
          onPrev={() => index > 0 && navigate(pages[index - 1])}
          onNext={() => index < 3 && navigate(pages[index + 1])}
          onHome={() => navigate("/")}
        />
      </div>
    </div>
  );
}