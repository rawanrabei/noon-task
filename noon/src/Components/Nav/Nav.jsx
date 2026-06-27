import React from "react";
import { IoSearchSharp } from "react-icons/io5";
import { FaBoxOpen } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const Nav = ({ cart }) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-[#feee00] justify-between items-center p-4 flex flex-wrap gap-3 sticky top-0 z-50 ">
      <Link to="/" className="text-black font-bold text-4xl">
        noon
      </Link>

      <div className="flex items-center gap-2 w-[50%] min-w-[200px] bg-white p-2 rounded-lg">
        <IoSearchSharp className="text-gray-500 text-2xl" />
        <input
          type="text"
          placeholder="What are you looking for?"
          className="bg-transparent outline-none w-full"
        />
      </div>

      <div className="flex gap-5 items-center">
        <div className="flex flex-row gap-2 items-center">
          <FaBoxOpen />
          <p className="hidden sm:block">Orders</p>
        </div>
        <div className="flex flex-row gap-2 items-center">
          <FaRegHeart />
          <p className="hidden sm:block">Wishlist</p>
        </div>
        <Link to="/cart" className="flex flex-row gap-2 items-center">
          <div className="relative">
            <FaShoppingCart className="text-2xl" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1 shadow-sm">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </div>
          <p className="hidden sm:block">Cart</p>
        </Link>
      </div>
    </div>
  );
};

export default Nav;
