import { NavLink, Outlet } from "react-router";
import Header from "./Header";
import AboutPanel from "./AboutPanel";

interface LayoutProps {
  totalUnits: number;
}

function Layout({ totalUnits }: LayoutProps) {
  return (
    <div className="app">
      <Header title="Galactic Starship Emporium" totalUnits={totalUnits} />
      <nav className="nav" aria-label="Main navigation">
        <NavLink to="/" end>
          Catalog
        </NavLink>
        <NavLink to="/basket">My Basket ({totalUnits})</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
      <AboutPanel />
    </div>
  );
}

export default Layout;
