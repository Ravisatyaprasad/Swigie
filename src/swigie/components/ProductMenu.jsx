import React, { useState, useEffect } from "react";
import { API_URL } from "../api";
import { useParams } from "react-router-dom";
import Topbar from "./TopBar";

const ProductMenu = () => {
  const { firmId, firmName } = useParams();
  const [product, setproducts] = useState([]);

  const productHandler = async () => {
    try {
      const response = await fetch(`${API_URL}/product/${firmId}/products`);
      const newProductsData = await response.json();
      setproducts(newProductsData.products);
    } catch (error) {
      console.error("Failed to fetch data");
    }
  };

  useEffect(() => {
    productHandler();
  }, [firmId]);

  return (
    <>
      <Topbar />
      <section className="productsSection">
        <h3>{firmName}</h3>
        {product.map((item) => {
          return (
            <div className="productBox">
              <div>
                <div>
                  <strong>{item.productName}</strong>
                </div>
                <div>₹-{item.price}</div>
                <div>{item.description}</div>
              </div>
              <div className="productGroup">
                <img src={`${API_URL}/uploads/${item.image}`} alt="" />
                <button className="addButton">ADD</button>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
};

export default ProductMenu;
