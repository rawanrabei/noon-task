import products from "../../Data/product";
import ProductSection from "../../Components/ProductSection/ProductSection";
import { useOutletContext } from "react-router-dom";
import React from "react";

const Home = () => {
  const { mobiles, laptops, tvs } = products;
  const { addToCart } = useOutletContext();

  return (
    <>
      <ProductSection title="Best Selling Mobiles" products={mobiles} addToCart={addToCart} />

      <ProductSection title="Best Selling Laptops" products={laptops} addToCart={addToCart} />

      <ProductSection title="Best Selling TVs" products={tvs} addToCart={addToCart} />
    </>
  );
};

export default Home;
