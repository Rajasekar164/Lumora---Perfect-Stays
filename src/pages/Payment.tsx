
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, Smartphone, ArrowLeft, ShieldCheck } from "lucide-react";
import { useCart } from "../context/CartContext";

type PaymentMethod = "card" | "upi";

function Payment() {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();

  const [method, setMethod] = useState<PaymentMethod>("card");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [error, setError] = useState("");

  const handlePayment = () => {
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (method === "card") {
      if (
        !cardName.trim() ||
        !/^\d{16}$/.test(cardNumber.replace(/\s/g, "")) ||
        !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) ||
        !/^\d{3,4}$/.test(cvv)
      ) {
        setError("Please enter valid card details.");
        return;
      }
    }

    if (method === "upi") {
      if (!/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
        setError("Please enter a valid UPI ID.");
        return;
      }
    }

    const travellers = sessionStorage.getItem("lumora-travellers");

    if (!travellers) {
      navigate("/checkout/travellers");
      return;
    }

    const booking = {
      bookingId: `LUM${Date.now().toString().slice(-8)}`,
      hotels: cart,
      travellers: JSON.parse(travellers),
      totalPrice,
      paymentMethod: method,
      bookingDate: new Date().toISOString(),
      status: "Confirmed",
    };

    sessionStorage.setItem("lumora-booking", JSON.stringify(booking));

    clearCart();
    sessionStorage.removeItem("lumora-travellers");

    navigate("/confirmation");
  };

  return (
    <main className="payment-page">
      <header className="cart-navbar">
        <button
          className="back-button"
          onClick={() => navigate("/checkout/travellers")}
        >
          <ArrowLeft size={18} /> Back to travellers
        </button>
        <span className="details-brand">LUMORA</span>
      </header>

      <section className="payment-container">
        <div className="payment-heading">
          <span className="eyebrow dark">FINAL STEP</span>
          <h1>Complete your <em>booking.</em></h1>
          <p>Choose a payment method to confirm your stay.</p>
        </div>

        <div className="payment-layout">
          <div className="payment-method-section">
            <h2>Payment method</h2>

            <div className="payment-options">
              <button
                type="button"
                className={method === "card" ? "payment-option selected" : "payment-option"}
                onClick={() => setMethod("card")}
              >
                <CreditCard />
                <span>Credit / Debit Card</span>
              </button>

              <button
                type="button"
                className={method === "upi" ? "payment-option selected" : "payment-option"}
                onClick={() => setMethod("upi")}
              >
                <Smartphone />
                <span>UPI Payment</span>
              </button>
            </div>

            {method === "card" ? (
              <div className="payment-fields">
                <label htmlFor="cardName">Cardholder name</label>
                <input
                  id="cardName"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="Name on card"
                />

                <label htmlFor="cardNumber">Card number</label>
                <input
                  id="cardNumber"
                  value={cardNumber}
                  maxLength={19}
                  onChange={(e) =>
                    setCardNumber(
                      e.target.value.replace(/\D/g, "").slice(0, 16)
                    )
                  }
                  placeholder="16-digit card number"
                  inputMode="numeric"
                />

                <div className="payment-card-row">
                  <div>
                    <label htmlFor="expiry">Expiry date</label>
                    <input
                      id="expiry"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>

                  <div>
                    <label htmlFor="cvv">CVV</label>
                    <input
                      id="cvv"
                      type="password"
                      value={cvv}
                      onChange={(e) =>
                        setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
                      }
                      placeholder="CVV"
                      maxLength={4}
                      inputMode="numeric"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="payment-fields">
                <label htmlFor="upiId">UPI ID</label>
                <input
                  id="upiId"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="example@upi"
                />
              </div>
            )}

            {error && <p className="field-error">{error}</p>}

            <button
              className="payment-submit-button"
              onClick={handlePayment}
            >
              Pay ₹{totalPrice.toLocaleString("en-IN")} & Confirm
            </button>

            <p className="payment-security">
              <ShieldCheck size={16} />
              Secure demo checkout · No real payment is processed
            </p>
          </div>

          <aside className="payment-summary">
            <h2>Booking summary</h2>

            {cart.map((item) => (
              <div className="payment-summary-item" key={item.hotel.id}>
                <img src={item.hotel.image} alt={item.hotel.name} />
                <div>
                  <strong>{item.hotel.name}</strong>
                  <p>{item.nights} night(s)</p>
                  <span>
                    ₹{(item.hotel.price * item.nights).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            ))}

            <div className="details-divider" />

            <div className="summary-total">
              <span>Total payable</span>
              <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default Payment;
