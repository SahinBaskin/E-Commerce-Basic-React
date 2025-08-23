import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { setSelectedProduct } from "../Redux/Slices/productSlice";
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { addToBasket, calculateBasket } from "../Redux/Slices/basketSlice";

function ProductDetails() {
  const { id } = useParams();
  const { products, selectedProduct } = useSelector((store) => store.product);
  const { price, image, title, description } = selectedProduct;
  const [count, setCount] = useState(0);

  const dispatch = useDispatch();

  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    setCount(count - 1);
  };

  const addBasket = () => {
    const payload = {
      id,
      price,
      image,
      title,
      description,
      count,
    };
    dispatch(addToBasket(payload));
    dispatch(calculateBasket());
  };

  useEffect(() => {
    getProductById();
  }, []);

  const getProductById = () => {
    products &&
      products.map((product) => {
        if (product.id == id) {
          dispatch(setSelectedProduct(product));
        }
      });
  };
  return (
    <div className="details-desc">
      <div style={{ marginRight: "20px" }}>
        <img src={image} className="details-img" />
      </div>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
        <h1>{price} ₺</h1>
        <div className="amount">
          <CiCircleMinus className="plus-minus" onClick={decrement} />
          <span>{count}</span>
          <CiCirclePlus className="plus-minus" onClick={increment} />
        </div>
        <div>
          <button className="button-basket" onClick={addBasket}>
            Add To Basket
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
