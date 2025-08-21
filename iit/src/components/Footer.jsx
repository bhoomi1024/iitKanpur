import { 
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn 
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white px-6 md:px-12 py-12 mt-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Quick Links + Address */}
        <div>
          <h3 className="font-bold mb-3 text-lg">Quick Links</h3>
          <ul className="flex flex-wrap gap-4 mb-6">
            <li className="hover:text-orange-400 cursor-pointer">Who we are</li>
            <li className="hover:text-orange-400 cursor-pointer">Board of Directors</li>
            <li className="hover:text-orange-400 cursor-pointer">Our Team</li>
          </ul>

          <div>
            <p className="flex items-start gap-2 mb-3 text-sm max-w-full sm:max-w-xs">
              <FaMapMarkerAlt className="mt-1 text-orange-400" />
              Indian Institute of Technology Kanpur, Kalyanpur, Kanpur Nagar,
              Uttar Pradesh-208016, India
            </p>
            <p className="flex items-center gap-2 text-sm">
              <FaEnvelope className="text-orange-400" /> siic@iitk.ac.in
            </p>
          </div>
        </div>

        {/* Newsletter Signup - Fully Centered */}
        <div className="flex flex-col items-center text-center">
          <h3 className="font-bold mb-3 text-lg">Sign Up for Newsletter</h3>
          <input
            type="text"
            placeholder="Name"
            className="w-full sm:w-3/4 mb-2 px-3 py-2 rounded bg-black text-white placeholder-white border border-gray-700"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full sm:w-3/4 mb-2 px-3 py-2 rounded bg-black text-white placeholder-white border border-gray-700"
          />
          <button className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600 transition w-full sm:w-3/4">
            Subscribe
          </button>
        </div>

        {/* Empty div for spacing */}
        <div className="hidden lg:block"></div>

        {/* Social Links - Right aligned & vertical on large screens */}
        <div className="flex justify-center lg:justify-end">
          <div className="flex gap-4 lg:flex-col">
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-orange-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-orange-500 transition">
              <FaTwitter />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-orange-500 transition">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-orange-500 transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
