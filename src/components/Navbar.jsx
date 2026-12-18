
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-[#f7f5f0] border-b border-gray-200 px-6 md:px-12 py-5">
      <div className="w-full flex items-center justify-between">

        {/* LEFT LOGO */}
        <Link to="/" className="text-2xl font-bold text-[#191919]">
          DevPath Academy
        </Link>

          
        <div className="flex items-center gap-8 text-sm font-medium text-gray-700">

          <Link to="/courses" className="hover:text-orange-600">
            Courses
          </Link>

          <Link to="/webinars" className="hover:text-orange-600">
            Webinars
          </Link>

          <Link to="/about" className="hover:text-orange-600">
            About
          </Link>

          <Link to="/contact" className="hover:text-orange-600">
            Contact
          </Link>

          <a
            href="#community"
            className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-3 rounded-full font-semibold"
          >
            Join the community →
          </a>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
