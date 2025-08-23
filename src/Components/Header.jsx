import React, { useState } from "react";
import "../Css/Header.css";
import { CiShoppingBasket } from "react-icons/ci";
import { IoSunnyOutline } from "react-icons/io5";
import { IoMoonSharp } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import Badge from "@mui/material/Badge";
import { useDispatch, useSelector } from "react-redux";
import { setDrawer } from "../Redux/Slices/basketSlice";

function Header() {
  // Dark - Light Mode
  const [theme, setTheme] = useState(true);

  const dispatch = useDispatch();

  const navigat = useNavigate();

  const { products } = useSelector((store) => store.basket);

  const changeTheme = () => {
    const root = document.getElementById("root");
    setTheme(!theme);
    if (theme) {
      root.style.backgroundColor = "#222";
      root.style.color = "#fff";
    } else {
      root.style.backgroundColor = "#fff";
      root.style.color = "black";
    }
  };

  return (
    <div className="flex-container">
      <div className="flex-row" onClick={() => navigat("/")}>
        <img className="logo" src="./public/images/logo5.png" alt="" />
        <p className="logo-text">SAHIN BASKIN</p>
      </div>
      <div className="flex-row">
        <input className="search-input" type="text" placeholder="Search.." />

        <div>
          {theme ? (
            <IoMoonSharp className="icon" onClick={changeTheme} />
          ) : (
            <IoSunnyOutline className="icon" onClick={changeTheme} />
          )}
          <Badge
            badgeContent={products.length}
            color="error"
            onClick={() => dispatch(setDrawer())}
          >
            <CiShoppingBasket className="basket-icon" />
          </Badge>
        </div>
      </div>
    </div>
  );
}

export default Header;
