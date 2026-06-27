import React from "react";
import ProductGrid from "../ProductGrid/ProductGrid";
import products from "../../Data/product";

const ProductSection = ({ title, products, addToCart }) => {
  return (
    <section className="my-10 mx-3">
      <h1 className="text-3xl font-bold mb-6 mx-4 text-stone-700 ">{title}</h1>
      <ProductGrid products={products} addToCart={addToCart} />
    </section>
  );
};

export default ProductSection;
