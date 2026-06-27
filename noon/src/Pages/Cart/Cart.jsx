import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import { FaTrash } from "react-icons/fa";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useOutletContext();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 mx-4">
        <p className="text-2xl font-semibold text-stone-600">Your cart is empty</p>
        <Link
          to="/"
          className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded font-semibold transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-stone-700">Shopping Cart</h1>

      <div className="flex flex-col gap-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row gap-4 border rounded-lg p-4 shadow-sm bg-white"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full sm:w-32 h-32 object-contain"
            />

            <div className="flex-1">
              <h2 className="font-semibold text-lg">{item.name}</h2>
              <p className="text-gray-500">{item.brand}</p>
              <p className="font-bold mt-2 text-stone-800">
                EGP {item.price.toLocaleString()}
              </p>
            </div>

            <div className="flex flex-col sm:items-end justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 mr-1">Qty:</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100 font-bold"
                >
                  −
                </button>
                <span className="w-10 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded border border-gray-300 hover:bg-gray-100 font-bold"
                >
                  +
                </button>
              </div>

              <p className="font-bold text-stone-800">
                EGP {(item.price * item.quantity).toLocaleString()}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium"
              >
                <FaTrash />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xl font-bold">
          Total: EGP {totalPrice.toLocaleString()}
        </p>
        <button className="bg-yellow-400 hover:bg-yellow-500 px-8 py-3 rounded font-semibold transition-colors">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
