const Footer = () => {
  return (
    <footer className="w-full bg-white border-t-2 border-orange-500 py-8 px-4 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="flex gap-6 mb-6">
          <span className="text-orange-500 hover:text-orange-600 text-2xl cursor-pointer transition">
            <i className="bi bi-facebook"></i>
          </span>
          <span className="text-orange-500 hover:text-orange-600 text-2xl cursor-pointer transition">
            <i className="bi bi-instagram"></i>
          </span>
        </div>

        <p className="font-['Quicksand'] font-medium text-gray-700">
          <span className="font-bold text-orange-600 uppercase tracking-wider">
            Get A Pet
          </span>{" "}
          &copy; 2026
        </p>

        <p className="text-xs sm:text-sm text-gray-400 mt-2 italic">
          Conectando corações e patinhas em todo o Brasil.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
