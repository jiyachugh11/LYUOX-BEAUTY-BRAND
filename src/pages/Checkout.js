function Checkout({ cart }) {

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const placeCOD = () => {
    alert("Order placed successfully! Cash on Delivery selected.");
  };

  const payOnline = () => {
    alert("Redirecting to payment... (Demo Mode)\nPayment Successful!");
  };

  return (
    <div>
      <h2>Checkout</h2>

      <h3>Total Amount: ₹{total}</h3>

      <button onClick={placeCOD}>
        Cash on Delivery
      </button>

      <br/><br/>

      <button onClick={payOnline}>
        Pay Online
      </button>
    </div>
  );
}

export default Checkout;
