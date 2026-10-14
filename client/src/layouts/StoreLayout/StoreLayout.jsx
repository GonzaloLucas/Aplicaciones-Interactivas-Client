import { Outlet } from "react-router-dom";
import { Navbar } from "../../components/store/Navbar/Navbar";
import { Footer } from "../../components/Footer";

export default function StoreLayout({ user, onLogout }) {
  return (
    <>
      <Navbar user={user} onLogout={onLogout} />
      <Outlet />
      <Footer />
    </>
  );
}
