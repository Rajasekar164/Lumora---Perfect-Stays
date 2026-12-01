import { useCart } from "../context/CartContext";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Star,
  CheckCircle2,
} from "lucide-react";
import { hotels } from "../data/hotels";

function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const hotel = hotels.find((item) => item.id === Number(id));
  const [nights, setNights] = useState(1);

  if (!hotel) {
    return (
      <main className="details-not-found">
        <h1>Hotel not found</h1>
        <p>We couldn't find the stay you're looking for.</p>
        <button onClick={() => navigate("/")}>
          Back to Hotels
        </button>
      </main>
    );
  }

  return (
    <main className="hotel-details-page">
      <nav className="details-navbar">
        <button className="back-button" onClick={() => navigate("/")}>
          <ArrowLeft size={18} /> Back to Hotels
        </button>
        <span className="details-brand">LUMORA</span>
      </nav>

      <section className="details-container">
        <div className="details-breadcrumb">
          Home / Hotels / {hotel.city} / {hotel.name}
        </div>

        <div className="details-image-wrapper">
          <img src={hotel.image} alt={hotel.name} />
          <span className="details-category">{hotel.category}</span>
        </div>

        <div className="details-content">
          <div className="details-main">
            <p className="details-location">
              <MapPin size={17} /> {hotel.location}, {hotel.city}
            </p>

            <h1>{hotel.name}</h1>

            {hotel.rating ? (
              <div className="details-rating">
                <Star size={17} fill="currentColor" />
                <strong>{hotel.rating}</strong>
                <span>({hotel.reviews} reviews)</span>
              </div>
            ) : (
              <p className="details-no-rating">Not rated yet</p>
            )}

            <div className="details-divider" />

            <h2>About this stay</h2>
            <p className="details-description">{hotel.description}</p>

            <div className="details-divider" />

            <h2>What this stay offers</h2>
            <div className="amenities-grid">
              {hotel.amenities.map((amenity) => (
                <div className="amenity-item" key={amenity}>
                  <CheckCircle2 size={18} />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="booking-card">
            <p className="booking-label">Your stay</p>
            <h2>
              ₹{hotel.price.toLocaleString("en-IN")}
              <span> / night</span>
            </h2>

            <div className="details-divider" />

            <label htmlFor="nights">Number of nights</label>
            <div className="nights-control">
              <button
                onClick={() => setNights((current) => Math.max(1, current - 1))}
                disabled={nights === 1}
              >
                −
              </button>
              <span>{nights}</span>
              <button onClick={() => setNights((current) => current + 1)}>
                +
              </button>
            </div>

            <div className="booking-total">
              <span>Total price</span>
              <strong>
                ₹{(hotel.price * nights).toLocaleString("en-IN")}
              </strong>
            </div>

            <button
                className="reserve-button"
                onClick={() => {
                    addToCart(hotel);
                    navigate("/cart");
                }}
            >
                Reserve this stay
            </button>

            <p className="booking-note">
              You won't be charged yet.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default HotelDetails;
