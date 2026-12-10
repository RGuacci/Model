import DesktopNavbar from "./navbar/DesktopNavbar";
import MobileNavbar from "./navbar/MobileNavbar";



export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 z-50 w-full px-6 py-6 text-espresso">
      <div className="hidden md:block">
        <DesktopNavbar />
      </div>

      <MobileNavbar />
    </header>
  );
}