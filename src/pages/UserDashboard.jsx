import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home()   { return <div className="box">User Home Content</div>; }
function Upload() { return <div className="box">Upload Image Content</div>; }
function Assets() { return <div className="box">Assets Content</div>; }
function History(){ return <div className="box">History Content</div>; }

export default function UserDashboard() {
  const nav = useNavigate();
  const logout = () => nav("/user-signin");

  return (
    <>
      {/* Your requirement says: left side text should be "Admin Dashboard" even on user dashboard.
          If you want it to say "User Dashboard", just change the title below. */}
      <Navbar title="Admin Dashboard" onLogout={logout} />
      <div className="container">
        <div className="boxGrid">
          <Routes>
            <Route index element={<Home />} />
            <Route path="upload" element={<Upload />} />
            <Route path="assets" element={<Assets />} />
            <Route path="history" element={<History />} />
          </Routes>
        </div>
      </div>
    </>
  );
}
