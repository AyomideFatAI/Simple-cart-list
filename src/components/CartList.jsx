import React from "react";
import EmptyCart from "../assets/illustration-empty-cart.svg";
import "./CartList.css";
import CloseButton from "../assets/icon-remove-item.svg";
import Button from "./Button";
import Carbon from "../assets/icon-carbon-neutral.svg"
const CartList = ({ cartItems, onRemove, confirmOrder }) => {
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
   console.log(cartItems)
  return (
    <div className="cartList">
      <h3>Your cart({totalQuantity})</h3>

      {cartItems.length === 0 ? (
        <div className="emptyCart">
          <img src={EmptyCart} alt="" />
          <p>Your added items will appear here</p>
        </div>
      ) : (
        <>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id} className="cartItem">
                <div>
                  <p>{item.name}</p>
                  <div className="cartInfo">
                    <div>
                        <p className="itemQuantity"> {item.quantity}x</p>
                        <p> @${item.price.toFixed(2)}</p>
                        <p>${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    
                    <div className="closeButton"><img onClick={() => onRemove(item)} src={CloseButton} alt="x" /></div>
                  </div>

                </div>
                
                <hr />
              </li>
            ))}
          </ul>
            <p className="totalPrice"><p className="orderTotal">Order Total</p>  ${totalPrice.toFixed(2)}</p>
            <div className="carbon">
                <img src={Carbon} alt="tree" />
                <div> This is a <span className="carbonNeutral">carbon-neutral</span> delivery </div>
            </div>
          <div onClick={confirmOrder}>
            <Button text="Confirm Order" />
          </div>  
          
        </>
      )}
    </div>
  );
};

export default CartList;
