
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    removeFromCart,
    updateNights,
    totalPrice,
  } = useCart();

  return (
    <main className="cart-page">
      {/* Navigation */}
      <header className="cart-navbar">
        <button
          onClick={() => navigate("/")}
          className="back-button"
        >
          <ArrowLeft size={18} />
          Continue exploring
        </button>

        <span className="details-brand">LUMORA</span>
      </header>

      <section className="cart-container">
        {/* Page Heading */}
        <div className="cart-heading">
          <span className="eyebrow dark">
            YOUR JOURNEY BEGINS HERE
          </span>

          <h1>
            Your <em>selected stays.</em>
          </h1>

          <p>
            Review your choices before continuing to checkout.
          </p>
        </div>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <div className="cart-empty">
            <h2>Your cart is waiting for a stay.</h2>

            <p>
              Discover a place that makes your next journey memorable.
            </p>

            <button onClick={() => navigate("/")}>
              Explore stays
            </button>
          </div>
        ) : (
          <div className="cart-layout">

            {/* Cart Items */}
            <div className="cart-items">
              {cart.map((item) => (
                <article
                  className="cart-item"
                  key={item.hotel.id}
                >
                  <img
                    src={item.hotel.image}
                    alt={item.hotel.name}
                    className="cart-item-image"
                  />

                  <div className="cart-item-info">
                    <span className="cart-item-category">
                      {item.hotel.category}
                    </span>

                    <h2>{item.hotel.name}</h2>

                    <p className="cart-item-location">
                      <MapPin size={15} />
                      {item.hotel.location}, {item.hotel.city}
                    </p>

                    <p className="cart-item-price">
                      ₹{item.hotel.price.toLocaleString("en-IN")} / night
                    </p>

                    {/* Night Controls */}
                    <div className="cart-item-actions">
                      <div className="cart-night-control">
                        <button
                          onClick={() =>
                            updateNights(
                              item.hotel.id,
                              item.nights - 1
                            )
                          }
                          disabled={item.nights === 1}
                          aria-label="Decrease nights"
                        >
                          <Minus size={15} />
                        </button>

                        <span>{item.nights} nights</span>

                        <button
                          onClick={() =>
                            updateNights(
                              item.hotel.id,
                              item.nights + 1
                            )
                          }
                          aria-label="Increase nights"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      {/* Remove Hotel */}
                      <button
                        className="cart-remove-button"
                        onClick={() =>
                          removeFromCart(item.hotel.id)
                        }
                      >
                        <Trash2 size={15} />
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Individual Total */}
                  <strong className="cart-item-total">
                    ₹{(
                      item.hotel.price * item.nights
                    ).toLocaleString("en-IN")}
                  </strong>
                </article>
              ))}
            </div>

            {/* Booking Summary */}
            <aside className="cart-summary">
              <h2>Booking summary</h2>

              <div className="summary-row">
                <span>Selected stays</span>
                <span>{cart.length}</span>
              </div>

              <div className="summary-row">
                <span>Total nights</span>

                <span>
                  {cart.reduce(
                    (sum, item) => sum + item.nights,
                    0
                  )}
                </span>
              </div>

              <div className="details-divider" />

              <div className="summary-total">
                <span>Total amount</span>

                <strong>
                  ₹{totalPrice.toLocaleString("en-IN")}
                </strong>
              </div>

              {/* Checkout */}
              <button
                className="cart-checkout-button"
                onClick={() =>
                  navigate("/checkout/travellers")
                }
              >
                Continue to checkout
              </button>

              <p className="booking-note">
                Your selected stays are saved in this browser.
              </p>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

export default Cart;
