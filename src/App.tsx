import Cart from "./pages/Cart";
import { useMemo, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import TravellerCheckout from "./pages/TravellerCheckout";
import Payment from "./pages/Payment";
import Confirmation from "./pages/Confirmation";
import ProtectedRoute from "./components/ProtectedRoute";
import { useCart } from "./context/CartContext";

import {
  Search,
  MapPin,
  CalendarDays,
  Users,
  Heart,
  Star,
  ArrowRight,
  Menu,
  Sparkles,
  ShieldCheck,
  Headphones,
  SlidersHorizontal,
  ChevronDown,
  X,
  ArrowUpDown,
  ShoppingBag,
} from "lucide-react";

import { hotels } from "./data/hotels";
import HotelDetails from "./pages/HotelDetails";
import NotFound from "./pages/NotFound";
import "./App.css";

const categories = [
  "All stays",
  "Luxury",
  "Resort",
  "Beach",
  "Boutique",
  "Budget",
];

function HomePage() {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("All stays");
  const [minPrice, setMinPrice] = useState(1500);
  const [maxPrice, setMaxPrice] = useState(12000);
  const [sortBy, setSortBy] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Search, filter and sort hotels
  const filteredHotels = useMemo(() => {
    const results = hotels.filter((hotel) => {
      const searchText =
        `${hotel.name} ${hotel.city} ${hotel.location}`.toLowerCase();

      const matchesDestination = searchText.includes(
        destination.trim().toLowerCase()
      );

      const matchesCategory =
        category === "All stays" || hotel.category === category;

      const matchesPrice =
        hotel.price >= minPrice && hotel.price <= maxPrice;

      return matchesDestination && matchesCategory && matchesPrice;
    });

    switch (sortBy) {
      case "price-low":
        results.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        results.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        results.sort(
          (a, b) => (b.rating ?? 0) - (a.rating ?? 0)
        );
        break;

      case "name":
        results.sort((a, b) => a.name.localeCompare(b.name));
        break;

      default:
        results.sort(
          (a, b) =>
            Number(Boolean(b.featured)) -
            Number(Boolean(a.featured))
        );
    }

    return results;
  }, [destination, category, minPrice, maxPrice, sortBy]);

  // Toggle favourite hotels
  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  // Reset all filters
  const clearFilters = () => {
    setDestination("");
    setCategory("All stays");
    setMinPrice(1500);
    setMaxPrice(12000);
    setSortBy("recommended");
  };

  const scrollToHotels = () => {
    document.getElementById("hotels")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="app-shell">
      {/* Navigation */}
      <header className="navbar">
        <a className="brand" href="#home">
          LUMORA<span>.</span>
          <small>PERFECT STAYS</small>
        </a>

        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a
            className="active"
            href="#home"
            onClick={() => setMobileMenu(false)}
          >
            Discover
          </a>

          <a href="#hotels" onClick={() => setMobileMenu(false)}>
            Explore stays
          </a>

          <a href="#why-lumora" onClick={() => setMobileMenu(false)}>
            Why Lumora
          </a>
        </nav>

        <div className="nav-actions">
          <button
            className="cart-link"
            onClick={() => {
              navigate("/cart");
              setMobileMenu(false);
            }}
            aria-label={`Open cart with ${cartCount} items`}
          >
            <ShoppingBag size={18} />
            <span>Cart</span>

            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </button>

          <button className="favorites-link" onClick={scrollToHotels}>
            <Heart size={17} />
            <span>Saved ({favorites.length})</span>
          </button>

          <button className="nav-cta" onClick={scrollToHotels}>
            Find a stay <ArrowRight size={16} />
          </button>

          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenu}
          >
            <Menu />
          </button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero" id="home">
          <div className="hero-image" />

          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={14} />
              A MORE THOUGHTFUL WAY TO TRAVEL
            </div>

            <h1>
              Somewhere
              <br />
              wonderful <em>awaits.</em>
            </h1>

            <p>
              Discover stays that feel like they were chosen just for you.
              Your next memorable journey starts here.
            </p>

            <a className="hero-link" href="#hotels">
              Explore our stays <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-note">
            <span>01 / 03</span>
            <span>Curated places. Meaningful journeys.</span>
          </div>
        </section>

        {/* Search */}
        <section className="search-section">
          <div className="search-card">
            <div className="search-field destination-field">
              <MapPin size={19} />

              <div>
                <label htmlFor="destination">DESTINATION</label>
                <input
                  id="destination"
                  value={destination}
                  onChange={(event) =>
                    setDestination(event.target.value)
                  }
                  placeholder="Where would you like to go?"
                />
              </div>
            </div>

            <div className="search-field">
              <CalendarDays size={19} />

              <div>
                <label>CHECK IN / OUT</label>
                <span>Choose your dates</span>
              </div>
            </div>

            <div className="search-field">
              <Users size={19} />

              <div>
                <label>GUESTS</label>
                <span>2 guests · 1 room</span>
              </div>
            </div>

            <button className="search-button" onClick={scrollToHotels}>
              <Search size={18} />
              Search stays
            </button>
          </div>
        </section>

        {/* Hotel Listings */}
        <section className="hotel-section" id="hotels">
          <div className="section-heading">
            <div>
              <span className="eyebrow dark">A LITTLE INSPIRATION</span>

              <h2>
                Stays worth <em>discovering.</em>
              </h2>

              <p>
                Thoughtfully selected places for every kind of getaway.
              </p>
            </div>

            <button
              className="filter-button"
              onClick={() => setShowFilters(!showFilters)}
              aria-expanded={showFilters}
            >
              <SlidersHorizontal size={17} />
              Filters
              <ChevronDown size={15} />
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="filter-panel advanced-filters">
              <div className="filter-heading">
                <h3>Refine your search</h3>

                <button
                  className="close-filter"
                  onClick={() => setShowFilters(false)}
                  aria-label="Close filters"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="price-filter">
                <label>
                  Minimum price: ₹{minPrice.toLocaleString("en-IN")}
                </label>

                <input
                  type="range"
                  min="1500"
                  max="12000"
                  step="500"
                  value={minPrice}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    setMinPrice(Math.min(value, maxPrice));
                  }}
                />
              </div>

              <div className="price-filter">
                <label>
                  Maximum price: ₹{maxPrice.toLocaleString("en-IN")}
                </label>

                <input
                  type="range"
                  min="1500"
                  max="12000"
                  step="500"
                  value={maxPrice}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    setMaxPrice(Math.max(value, minPrice));
                  }}
                />
              </div>

              <button
                className="clear-filter-button"
                onClick={clearFilters}
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Categories */}
          <div className="category-row">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item ? "category active" : "category"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Sorting */}
          <div className="listing-toolbar">
            <span className="result-count">
              Showing <strong>{filteredHotels.length}</strong> of{" "}
              <strong>{hotels.length}</strong> stays
            </span>

            <div className="sort-control">
              <ArrowUpDown size={16} />
              <label htmlFor="sort-hotels">Sort by</label>

              <select
                id="sort-hotels"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Hotel Name</option>
              </select>
            </div>
          </div>

          {/* Hotel Cards */}
          <div className="hotel-grid">
            {filteredHotels.map((hotel) => (
              <article className="hotel-card" key={hotel.id}>
                <div className="hotel-image-wrap">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="hotel-image"
                    loading="lazy"
                  />

                  {hotel.featured && (
                    <span className="featured-label">
                      GUEST FAVOURITE
                    </span>
                  )}

                  <button
                    className={
                      favorites.includes(hotel.id)
                        ? "heart-button saved"
                        : "heart-button"
                    }
                    onClick={() => toggleFavorite(hotel.id)}
                    aria-label={
                      favorites.includes(hotel.id)
                        ? `Remove ${hotel.name} from favourites`
                        : `Save ${hotel.name} to favourites`
                    }
                  >
                    <Heart
                      size={18}
                      fill={
                        favorites.includes(hotel.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>
                </div>

                <div className="hotel-info">
                  <div className="hotel-meta">
                    <span>{hotel.category.toUpperCase()}</span>

                    {hotel.rating !== undefined && (
                      <span className="rating">
                        <Star size={13} fill="currentColor" />
                        {hotel.rating}
                        <small>({hotel.reviews})</small>
                      </span>
                    )}
                  </div>

                  <h3>{hotel.name}</h3>

                  <p className="hotel-location">
                    <MapPin size={14} />
                    {hotel.location}, {hotel.city}
                  </p>

                  <div className="hotel-bottom">
                    <div>
                      <strong>
                        ₹{hotel.price.toLocaleString("en-IN")}
                      </strong>
                      <span> / night</span>
                    </div>

                    <button
                      onClick={() => navigate(`/hotels/${hotel.id}`)}
                      className="view-button"
                    >
                      View stay <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* No Results */}
          {filteredHotels.length === 0 && (
            <div className="empty-state">
              <Search size={28} />
              <h3>No stays found</h3>
              <p>
                Try another destination or adjust your filters.
              </p>
              <button onClick={clearFilters}>Clear filters</button>
            </div>
          )}
        </section>

        {/* Why Lumora */}
        <section className="why-section" id="why-lumora">
          <div className="why-heading">
            <span className="eyebrow">THE LUMORA DIFFERENCE</span>

            <h2>
              Travel thoughtfully.
              <br />
              <em>Stay beautifully.</em>
            </h2>
          </div>

          <div className="why-grid">
            <div>
              <Sparkles />
              <h3>Thoughtful discovery</h3>
              <p>
                Explore handpicked stays for your next memorable escape.
              </p>
            </div>

            <div>
              <ShieldCheck />
              <h3>Choices with clarity</h3>
              <p>
                Compare prices, locations and guest ratings with confidence.
              </p>
            </div>

            <div>
              <Headphones />
              <h3>Here for your journey</h3>
              <p>
                A smoother experience from the first search to your stay.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          LUMORA<span>.</span>
          <small>PERFECT STAYS</small>
        </a>

        <p>Find a stay worth remembering.</p>

        <span>© 2026 LUMORA. Discover somewhere wonderful.</span>
      </footer>
    </div>
  );
}

// Application routes

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/hotels/:id" element={<HotelDetails />} />

      <Route path="/cart" element={<Cart />} />

      <Route
        path="/checkout/travellers"
        element={
          <ProtectedRoute requireCart>
            <TravellerCheckout />
          </ProtectedRoute>
        }
      />

      <Route
        path="/checkout/payment"
        element={
          <ProtectedRoute requireCart requireTravellers>
            <Payment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/confirmation"
        element={
          <ProtectedRoute requireBooking>
            <Confirmation />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
