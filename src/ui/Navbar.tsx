import { FaFacebook, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { IoSearchSharp } from "react-icons/io5";
import { PiUserCircle } from "react-icons/pi";
import Logo from "../../public/Logo1.png";

export default function Navbar() {
  return (
    <div className="flex flex-col justify-center text-black">
      
      {/* Header */}
      <div className="bg-black text-white text-[10px]">
        <div className="max-w-[1280px] mx-auto flex justify-between items-center px-6 lg:px-12 py-2">
          <p>Sun - Thu: 9AM - 5PM</p>

          <p>
            Visit our showroom in 1234 Street Adress City Address, 1234{" "}
            <span className="font-bold text-[#4fcac8]">Contact Us</span>
          </p>

          <div className="flex items-center gap-4">
            <p>Call Us: (00) 1234 5678</p>

            <div className="flex items-center gap-2">
              <FaFacebook />
              <FaInstagram />
              <FaLinkedinIn />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="border-b border-[#CACDD8]">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between px-6 lg:px-12 py-4 text-[12px]">
          
          {/* Logo */}
          <div className="flex items-center">
            <img
              src={Logo}
              alt="Logo"
              className="h-8 lg:h-10 w-auto object-contain"
            />
          </div>

          {/* Links */}
          <div className="flex items-center font-medium">
            <a href="#" className="hover:text-[#4fcac8]">Laptops</a>
            <a href="#" className="hover:text-[#4fcac8] ml-4">Desktops</a>
            <a href="#" className="hover:text-[#4fcac8] ml-4">Networking Devices</a>
            <a href="#" className="hover:text-[#4fcac8] ml-4">Printers & Scanners</a>
            <a href="#" className="hover:text-[#4fcac8] ml-4">PC Parts</a>
            <a href="#" className="hover:text-[#4fcac8] ml-4">All Other Products</a>
            <a
              href="#"
              className="hover:text-[#4fcac8] ml-4 px-6 py-1 border rounded-3xl border-[#4fcac8] text-[#4fcac8]"
            >
              Our Deals
            </a>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 text-[16px]">
            <IoSearchSharp />
            <FiShoppingCart />
            <PiUserCircle />
          </div>
        </div>
      </div>
    </div>
  );
}