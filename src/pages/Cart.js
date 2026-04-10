function Cart({ cart, goToCheckout }) {

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Your Cart</h2>

      {cart.map((item, index) => (
        <p key={index}>
          {item.name} - ₹{item.price}
        </p>
      ))}

      <h3>Total: ₹{total}</h3>

      <button onClick={goToCheckout}>
        Proceed to Checkout
      </button>
    </div>
  );
}

export default Cart;
