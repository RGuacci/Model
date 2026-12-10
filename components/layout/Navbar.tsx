import DesktopNavbar from "./navbar/DesktopNavbar";
import MobileNavbar from "./navbar/MobileNavbar";



export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-ivory px-6 py-6 text-espresso">
      <DesktopNavbar />
      <MobileNavbar />
    </header>
  );
}