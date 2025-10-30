"use client";
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="w-full bg-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">

        <div className="flex items-center space-x-2">
          <Image
            src="/images/jeet-sarthi-logo-web.svg" 
            alt="Jeet Sarthi Logo"
            width={70}
            height={50}
            priority
          />
        </div>

        <div className="flex items-center space-x-4 flex-col">
          <span className="text-gray-700 font-medium">Powered By</span>
          <Image
            src="/images/5-1024x303.png"
            alt="Shiksha Nation Logo"
            width={150}
            height={40}
            priority
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

