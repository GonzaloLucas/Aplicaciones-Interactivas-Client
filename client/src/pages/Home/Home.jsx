import "./Home.css";
import { Navbar } from "../../components/store/Navbar/Navbar";

export default function Home({ user, onLogout }) {
  return (
    <div className="home">
      <Navbar user={user} onLogout={onLogout} />
    </div>
  );
}
