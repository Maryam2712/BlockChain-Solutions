import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home()   { return <div className="box">Admin Home Content</div>; }
function Upload() { return <div className="box">Upload Image Content</div>; }
function Assets() { return <div className="box">Assets Content</div>; }
function History(){ return <div className="box">History Content</div>; }

export default function AdminDashboard() {
  const nav = useNavigate();
  const logout = () => nav("/admin-signin");

  return (
    <>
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
