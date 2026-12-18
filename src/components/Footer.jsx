
function Footer() {
  return (
    <footer className="bg-[#f8f6f0] border-t border-gray-200 px-6 md:px-16 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">

        <p className="text-sm text-gray-600">
          © 2026 DevPath Academy · All rights reserved
        </p>

        <div className="flex gap-6 text-sm text-gray-600">
          <a href="#" className="hover:text-orange-600">YouTube</a>
          <a href="#" className="hover:text-orange-600">Instagram</a>
          <a href="#" className="hover:text-orange-600">LinkedIn</a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
