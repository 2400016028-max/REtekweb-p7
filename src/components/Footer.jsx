export default function Footer() {
    return (
      <footer className="bg-gray-100 py-6 mt-10 border-t">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
  
          {/* Left */}
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Ruang Ekspresi — All Rights Reserved.
          </p>
  
          {/* Right */}
          <div className="flex gap-6 text-gray-600 text-sm">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#project" className="hover:text-blue-600">Projects</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>
        </div>
      </footer>
    );
  }
  
