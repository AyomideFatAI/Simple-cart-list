import { useState } from "react";
import "./App.css";
import CartList from "./components/CartList";
import ProductCards from "./components/ProductCards";
import { dessertList } from "./data";
import Order from "./components/Order";

function App() {
  const [cartItem, setCartItem] = useState([]);
  const [showOrder , setShowOrder] = useState(false);

  const handleConfirmOrder = () =>{
    setShowOrder(true)
  }

  const handleStartNewOrder = () =>{
    setShowOrder(false)
    setCartItem([])
  }

  const handleAddToCart = (product) => {
    setCartItem((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (product) => {
    setCartItem((prev) => {
      const exists = prev.find((item) => item.name === product.name);

      if (!exists) return prev;

      if (exists.quantity === 1) {
        return prev.filter((item) => item.name !== product.name);
      } else {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
    });
  };

  return (
    <>
      <main>
        <div>
          <header>
            <h2>Desserts</h2>
          </header>

          <div className="productDisplay">
            {dessertList.map((item, index) => (
              <ProductCards
                key={index}
                imageDesktop={item.image.desktop}
                category={item.category}
                name={item.name}
                price={item.price}
                onAdd={() => handleAddToCart(item)}
                onRemove={() => handleRemoveFromCart(item)}
                cartItems={cartItem}
                
              />
            ))}
          </div>
        </div>
        <section>
          <CartList
            cartItems={cartItem}
            onAdd={handleAddToCart}
            onRemove={handleRemoveFromCart}
            confirmOrder={handleConfirmOrder}
          />
        </section>
        
      </main>
      {showOrder ? 
            <div className="orderComponent">
              <Order
                newOrder={handleStartNewOrder}
               cartItems={cartItem}/>
            </div> :
            ""
      }

      
    </>
  );
}

export default App;
