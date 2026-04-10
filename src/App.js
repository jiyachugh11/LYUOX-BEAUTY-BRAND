import { useState } from "react";
import products from "./data/products";
import ProductCard from "./components/ProductCard";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import "./App.css";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {

  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("shop");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    
    <div>
      <div className="header">
  <img src="/images/logo.png" className="logo" />

  <div>
    <button onClick={() => setPage("login")}>Login</button>

    <button className="cart-btn" onClick={() => setPage("cart")}>
      Cart ({cart.length})
    </button>
  </div>
</div>

<h1 className="main-title">LYOUX</h1>
<p className="tagline">
  Beauty that listens, not just shines ✨
</p>




      {page === "shop" && (
        <>
       

          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              addToCart={addToCart}
            />
          ))}
        </>
      )}

      {page === "cart" && (
        <Cart 
          cart={cart}
          goToCheckout={() => setPage("checkout")}
        />
      )}

      {page === "checkout" && (
        <Checkout cart={cart} />
      )}
      {page === "login" && <Login />}
      {page === "signup" && <Signup />}


    </div>
  );
}

export default App;
