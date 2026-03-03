import { Outlet } from "react-router";
import { Navbar } from "./components/Navbar";

export function Root() {
  return (
    <div className="min-h-screen font-sans" style={{ background: "linear-gradient(160deg, #fff8f8 0%, #fffbeb 50%, #fff9f0 100%)" }}>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}