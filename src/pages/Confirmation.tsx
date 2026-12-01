
import { useNavigate } from "react-router-dom";
import { CheckCircle2, MapPin, CalendarDays, Users } from "lucide-react";

type Booking = {
  bookingId: string;
  hotels: {
    hotel: {
      id: number;
      name: string;
      city: string;
      location: string;
      price: number;
      image: string;
    };
    nights: number;
  }[];
  travellers: {
    fullName: string;
    email: string;
    phone: string;
    passportNumber: string;
  }[];
  totalPrice: number;
  paymentMethod: string;
  bookingDate: string;
  status: string;
};

function Confirmation() {
  const navigate = useNavigate();

  const savedBooking = sessionStorage.getItem("lumora-booking");

  if (!savedBooking) {
    return (
      <main className="details-not-found">
        <h1>No booking found</h1>
        <p>Please complete a booking before viewing confirmation.</p>
        <button onClick={() => navigate("/")}>Return Home</button>
      </main>
    );
  }

  const booking: Booking = JSON.parse(savedBooking);

  return (
    <main className="confirmation-page">
      <header className="cart-navbar">
        <span className="details-brand">LUMORA</span>
      </header>

      <section className="confirmation-container">
        <div className="confirmation-success">
          <CheckCircle2 size={64} />
          <span>BOOKING CONFIRMED</span>
          <h1>Your journey begins <em>here.</em></h1>
          <p>
            Thank you for choosing LUMORA. Your demo booking has been
            successfully confirmed.
          </p>
        </div>

        <div className="confirmation-card">
          <div className="confirmation-booking-id">
            <div>
              <span>BOOKING REFERENCE</span>
              <h2>{booking.bookingId}</h2>
            </div>
            <span className="confirmed-badge">
              {booking.status}
            </span>
          </div>

          <div className="details-divider" />

          <div className="confirmation-info">
            <div>
              <CalendarDays size={18} />
              <span>
                Booking date:{" "}
                {new Date(booking.bookingDate).toLocaleDateString("en-IN")}
              </span>
            </div>

            <div>
              <Users size={18} />
              <span>
                {booking.travellers.length} traveller(s)
              </span>
            </div>
          </div>

          <div className="details-divider" />

          <h2 className="confirmation-section-title">
            Your selected stays
          </h2>

          {booking.hotels.map((item) => (
            <div className="confirmation-hotel" key={item.hotel.id}>
              <img src={item.hotel.image} alt={item.hotel.name} />

              <div>
                <h3>{item.hotel.name}</h3>
                <p>
                  <MapPin size={14} />
                  {item.hotel.location}, {item.hotel.city}
                </p>
                <span>{item.nights} night(s)</span>
              </div>

              <strong>
                ₹{(item.hotel.price * item.nights).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}

          <div className="details-divider" />

          <h2 className="confirmation-section-title">
            Traveller details
          </h2>

          {booking.travellers.map((traveller, index) => (
            <div className="confirmation-traveller" key={index}>
              <strong>Traveller {index + 1}: {traveller.fullName}</strong>
              <p>{traveller.email}</p>
              <p>{traveller.phone}</p>
            </div>
          ))}

          <div className="details-divider" />

          <div className="confirmation-total">
            <div>
              <span>Payment method</span>
              <strong>
                {booking.paymentMethod === "card"
                  ? "Credit / Debit Card"
                  : "UPI Payment"}
              </strong>
            </div>

            <div>
              <span>Total booking amount</span>
              <strong>
                ₹{booking.totalPrice.toLocaleString("en-IN")}
              </strong>
            </div>
          </div>

          <p className="confirmation-demo-note">
            This is a demonstration booking. No real payment was processed.
          </p>
        </div>

        <button
          className="confirmation-home-button"
          onClick={() => navigate("/")}
        >
          Back to Homepage
        </button>
      </section>
    </main>
  );
}

export default Confirmation;
