import { Link } from "react-router"


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 md:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-base md:text-lg font-bold mb-4">KD Fish</h3>
            <p className="text-xs sm:text-sm">Premium quality fish and seafood delivered to your doorstep.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm md:text-base">Quick Links</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><Link to="/" className="hover:text-white transition-colors duration-200">Home</Link></li>
              <li><Link to="/product" className="hover:text-white transition-colors duration-200">Products</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors duration-200">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors duration-200">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm md:text-base">Contact Us</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>📧 <a href="mailto:kdfishfarming13@gmail.com">kdfishfarming13@gmail.com</a></li>
              <li>📞 <a href="tel:+917862045218">+91 7862 045 218</a></li>
              <li>📍 123 Fish Market St, City</li>
              <li>GST no :- 24DQHPS9180PIZU</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-700 mb-6" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center text-xs sm:text-sm gap-4 sm:gap-0">
          <p>&copy; 2024 KD Fish. All rights reserved.</p>
          <div className="space-x-2 sm:space-x-4 text-center sm:text-right">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer