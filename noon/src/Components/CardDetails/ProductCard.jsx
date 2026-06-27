import React from "react";

const ProductCard = ({ product, addToCart }) => {
  const {
    image,
    name,
    brand,
    price,
    oldPrice,
    discount,
    rating,
    reviews,
    freeDelivery,
  } = product;

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg">
      <img src={image} alt={name} className="w-full h-56 object-contain" />

      <h2 className="font-semibold mt-3">{name}</h2>

      <p className="text-gray-500">{brand}</p>

      <div className="flex gap-2 mt-2">
        <span className="font-bold">EGP {price.toLocaleString()}</span>

        <span className="line-through text-gray-400">
          {oldPrice.toLocaleString()}
        </span>

        <span className="text-green-600">{discount}% OFF</span>
      </div>

      <p>
        ⭐ {rating} ({reviews})
      </p>

      {freeDelivery && <p className="text-blue-600">Free Delivery</p>}

      <button
        onClick={() => addToCart(product)}
        className="bg-yellow-400 w-full mt-4 py-2 rounded"
      >
        Add To Cart
      </button>
    </div>
  );
};

export default ProductCard;
