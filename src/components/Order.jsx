import React from 'react'
import Button from './Button'
import Checkbox from "../assets/icon-order-confirmed.svg"
import "./Order.css"

const Order = ({cartItems, newOrder }) => {
  const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  cartItems.map((item) => {
    console.log(item);
  })

  return (
    <div className='orderWrapper'>
      <div>
        <img className='checkBox' src={Checkbox} alt="tick" />
        <h2>Order Confirmed</h2>
        <p className='subText'>We hope you enjoy your food!</p>
        <ul className='order'>
          {cartItems.map((item) =>(
            <li key={item.id} className="orderItem">
                  <div>
                    <div>
                      <img className='thumbnail' src={item.image.thumbnail} alt="" />
                      <div>
                        <p>{item.name}</p>
                        <div className="orderInfo">
                          
                          <div>
                            <p className="orderQuantity"> {item.quantity}x</p>
                            <p className='itemPrice'> @${item.price.toFixed(2)}</p>
                          </div>
                        </div> 
                        
                      </div>
                    </div>
                    <p>${(item.price * item.quantity).toFixed(2)}</p>
                    
                  </div>  
            </li> 
                     
          ))}
          <div className='totalAmount'>
            <p>Order Total</p>
            <p>${totalAmount.toFixed(2)}</p>
          </div>
        </ul>
        
          <div className='newOrderBtn' onClick={newOrder}>
            <Button text="Start new order"/>
          </div>
      </div>
      
      
    </div>
  )
}

export default Order
