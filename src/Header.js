import React from "react";
import "./Header.css";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import StorefrontIcon from "@mui/icons-material/Storefront";
import SearchIcon from "@mui/icons-material/Search";
import { Link } from "react-router-dom";
import { useStateValue } from "./StateProvider";

function Header() {
  const [{ basket }] = useStateValue();
  return (
    <div className="header">
      <Link to="/" style={{ textDecoration: "none" }}>
        <div className="header_logo">
          <StorefrontIcon className="header-logoImage" fontSize="large" />
          <h2 className="headerLogo-title">Shopy</h2>
        </div>
      </Link>

      <div className="header_searchbar">
        <input type="text" className="header_searchInput" />
        <SearchIcon className="header-searchIcon" />
      </div>
      <div className="header_nav">
        <Link to="/login" style={{ textDecoration: "none" }}>
          <div className="nav_item">
            <span className="nav_itemLine1">Hello Guest</span>
            <span className="nav_itemLine2">Sign In</span>
          </div>
        </Link>
        <div className="nav_item">
          <span className="nav_itemLine1">Your</span>
          <span className="nav_itemLine2">Shop</span>
        </div>
        <Link to="/checkout" style={{ textDecoration: "none" }}>
          <div className="basket_icon">
            <ShoppingBasketIcon />
            <span className="nav_itemLine2 basket_count">{basket.length}</span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Header;
