import React from "react";

const Footer = () => {
  return (
    <div className="bg-gray-200 justify-between items-center p-4 flex flex-wrap gap-3">
      <p className="text-black font-semibold">
        © 2026 noon. All Rights Reserved
      </p>
      <div className="flex gap-5 items-center flex-wrap ">
        <a className="text-black hover:text-yellow-500">About Us</a>
        <a className="text-black hover:text-yellow-500">Policy</a>
        <a className="text-black hover:text-yellow-500">Sell with us</a>
        <a className="text-black hover:text-yellow-500">Terms of Use</a>
        <a className="text-black hover:text-yellow-500">Terms of Sale</a>
        <a className="text-black hover:text-yellow-500">Privacy Policy</a>
      </div>
    </div>
  );
};

export default Footer;
