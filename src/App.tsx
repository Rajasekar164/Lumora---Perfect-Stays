
import { useMemo, useState } from "react";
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
} from "lucide-react";

import { hotels } from "./data/hotels";
import "./App.css";

const categories = [
  "All stays",
  "Luxury",
  "Resort",
  "Beach",
  "Boutique",
  "Budget",
];

function App() {
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("All stays");
  const [maxPrice, setMaxPrice] = useState(12000);
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Filter hotels by destination, category and price
  const filteredHotels = useMemo(() => {
    return hotels.filter((hotel) => {
      const matchesDestination = `${hotel.city} ${hotel.name} ${hotel.location}`
        .toLowerCase()
        .includes(destination.toLowerCase());

      const matchesCategory =
        category === "All stays" || hotel.category === category;

      const matchesPrice = hotel.price <= maxPrice;

      return matchesDestination && matchesCategory && matchesPrice;
    });
  }, [destination, category, maxPrice]);

  // Toggle favourite hotels
  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  // Clear all filters
  const clearFilters = () => {
    setDestination("");
    setCategory("All stays");
    setMaxPrice(12000);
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
          <a className="active" href="#home" onClick={() => setMobileMenu(false)}>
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
            className="favorites-link"
            onClick={() => {
              setDestination("");
              setCategory("All stays");
              scrollToHotels();
            }}
          >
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
        {/* Hero Section */}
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

        {/* Search Section */}
        <section className="search-section">
          <div className="search-card">
            <div className="search-field destination-field">
              <MapPin size={19} />

              <div>
                <label htmlFor="destination">DESTINATION</label>

                <input
                  id="destination"
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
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

          {/* Price Filter */}
          {showFilters && (
            <div className="filter-panel">
              <label htmlFor="price">
                Maximum price per night: ₹
                {maxPrice.toLocaleString("en-IN")}
              </label>

              <input
                id="price"
                type="range"
                min="1500"
                max="12000"
                step="500"
                value={maxPrice}
                onChange={(event) =>
                  setMaxPrice(Number(event.target.value))
                }
              />
            </div>
          )}

          {/* Category Filters */}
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

            <span className="result-count">
              {filteredHotels.length} stays found
            </span>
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
                      onClick={() =>
                        alert(
                          `${hotel.name} selected! Hotel details will be available soon.`
                        )
                      }
                      className="view-button"
                    >
                      View stay <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {filteredHotels.length === 0 && (
            <div className="empty-state">
              <Search size={28} />

              <h3>No stays found</h3>

              <p>
                Try another destination or adjust your filters.
              </p>

              <button onClick={clearFilters}>
                Clear filters
              </button>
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

        <span>
          © 2026 LUMORA. Discover somewhere wonderful.
        </span>
      </footer>
    </div>
  );
}

export default App;
