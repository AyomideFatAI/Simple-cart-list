import React from "react";

import "./ProductCards.css";
import Cart from "../assets/icon-add-to-cart.svg";
import Plus from "../assets/icon-increment-quantity.svg";
import Minus from "../assets/icon-decrement-quantity.svg";

const ProductCards = ({ imageDesktop, imageMobile, category, name, price, onAdd, onRemove , cartItems}) => {
  
  const handleClick = () => {
    
    onAdd()
  };

    const currentItem = cartItems.find(item => item.name === name);
    const count = currentItem ? currentItem.quantity : 0;
    const clicked = count > 0;

  const increment = (e) => {
    e.stopPropagation()
      onAdd()
  };

  const decrement = (e) => {
    e.stopPropagation()
    onRemove()
    }
  
  
  return (
    <div>
      <div className="productCard">
        <img className="productImage" src={imageDesktop} alt="" />
        <img className="mobileImage" src={imageMobile} alt="" />
        <button
          onClick={handleClick}
          className={clicked ? "clickedButton" : "add-to-cart-btn"}
        >
          <div className={clicked ? "showQuantity" : ""}>
            <span className="minus" onClick={decrement}><img  src={Minus} alt="-" /></span>
            <p>{count}</p>
            <span className="plus" onClick={increment}><img  src={Plus} alt="+" /></span>
          </div>

          <img className={clicked ? "hidden" : ""} src={Cart} alt="cart" />
          <p className={clicked ? "hidden" : ""}>Add to Cart</p>
        </button>
        <div className="productDetail">
          <p className="category">{category}</p>
          <p className="name">{name}</p>
          <p className="price">${price.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductCards;
