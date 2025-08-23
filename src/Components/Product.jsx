import React from "react";
import "../Css/Product.css";
import { useNavigate } from "react-router-dom";

function Product({ product }) {
  const { id, price, image, title, description } = product;

  const navigate = useNavigate();

  return (
    <div className="card">
      <img className="image" src={image} alt="" />
      <div>
        <p className="title-text">{title}</p>
        <h3 className="title-price">{price} ₺</h3>
      </div>
      <div>
        <button
          className="details-button"
          onClick={() => navigate("/product-details/" + id)}
        >
          Details
        </button>
      </div>
    </div>
  );
}
export default Product;
