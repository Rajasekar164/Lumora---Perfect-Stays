
import { useMemo, useState } from "react";
import {
  Search, MapPin, CalendarDays, Users, Heart, Star,
  ArrowRight, Menu, Sparkles, ShieldCheck, Headphones,
  SlidersHorizontal, ChevronDown
} from "lucide-react";
import "./App.css";

type Hotel = {
  id: number;
  name: string;
  city: string;
  location: string;
  price: number;
  rating?: number;
  reviews: number;
  category: string;
  image: string;
  featured?: boolean;
};

const hotels: Hotel[] = [
  {
    id: 1, name: "The Leela Palace", city: "Bengaluru",
    location: "Old Airport Road", price: 9500, rating: 4.9,
    reviews: 1280, category: "Luxury",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900"
  },
  {
    id: 2, name: "Taj Lake Palace", city: "Udaipur",
    location: "Lake Pichola", price: 11500, rating: 4.9,
    reviews: 980, category: "Luxury", featured: true,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900"
  },
  {
    id: 3, name: "Misty Mountain Retreat", city: "Ooty",
    location: "Nilgiri Hills", price: 4200, rating: 4.7,
    reviews: 645, category: "Resort",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=900"
  },
  {
    id: 4, name: "The Grand Horizon", city: "Goa",
    location: "Candolim Beach", price: 6800, rating: 4.8,
    reviews: 832, category: "Beach",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900"
  },
  {
    id: 5, name: "Serenity Suites", city: "Munnar",
    location: "Tea Garden Road", price: 3500, rating: 4.6,
    reviews: 420, category: "Resort",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900"
  },
  {
    id: 6, name: "The Royal Orchid", city: "Jaipur",
    location: "Civil Lines", price: 5800, rating: 4.8,
    reviews: 710, category: "Luxury",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900"
  }
];

const categories = ["All stays", "Luxury", "Resort", "Beach"];

function App() {
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("All stays");
  const [maxPrice, setMaxPrice] = useState(12000);
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredHotels = useMemo(() => hotels.filter((hotel) => {
    const matchesDestination =
      `${hotel.city} ${hotel.name} ${hotel.location}`
        .toLowerCase().includes(destination.toLowerCase());
    const matchesCategory =
      category === "All stays" || hotel.category === category;
    return matchesDestination && matchesCategory && hotel.price <= maxPrice;
  }), [destination, category, maxPrice]);

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <div className="app-shell">
      <header className="navbar">
        <a className="brand" href="#">
          LUMORA<span>.</span>
          <small>PERFECT STAYS</small>
        </a>

        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a className="active" href="#home">Discover</a>
          <a href="#hotels">Explore stays</a>
          <a href="#why-lumora">Why Lumora</a>
        </nav>

        <div className="nav-actions">
          <button className="favorites-link" onClick={() => {
            setDestination("");
            setCategory("All stays");
          }}>
            <Heart size={17} /> <span>Saved ({favorites.length})</span>
          </button>
          <button className="nav-cta" onClick={() =>
            document.getElementById("hotels")?.scrollIntoView({ behavior: "smooth" })
          }>Find a stay <ArrowRight size={16} /></button>
          <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">
            <Menu />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-content">
            <div className="eyebrow"><Sparkles size={14} /> A MORE THOUGHTFUL WAY TO TRAVEL</div>
            <h1>Somewhere<br />wonderful <em>awaits.</em></h1>
            <p>Discover stays that feel like they were chosen just for you. Your next memorable journey starts here.</p>
            <a className="hero-link" href="#hotels">Explore our stays <ArrowRight size={17} /></a>
          </div>
          <div className="hero-note">
            <span>01 / 03</span>
            <span>Curated places. Meaningful journeys.</span>
          </div>
        </section>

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
            <button className="search-button" onClick={() =>
              document.getElementById("hotels")?.scrollIntoView({ behavior: "smooth" })
            }><Search size={18} /> Search stays</button>
          </div>
        </section>

        <section className="hotel-section" id="hotels">
          <div className="section-heading">
            <div>
              <span className="eyebrow dark">A LITTLE INSPIRATION</span>
              <h2>Stays worth <em>discovering.</em></h2>
              <p>Thoughtfully selected places for every kind of getaway.</p>
            </div>
            <button className="filter-button" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal size={17} /> Filters <ChevronDown size={15} />
            </button>
          </div>

          {showFilters && (
            <div className="filter-panel">
              <label htmlFor="price">Maximum price per night: ₹{maxPrice.toLocaleString("en-IN")}</label>
              <input id="price" type="range" min="1500" max="12000" step="500"
                value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} />
            </div>
          )}

          <div className="category-row">
            {categories.map((item) => (
              <button key={item} className={category === item ? "category active" : "category"}
                onClick={() => setCategory(item)}>{item}</button>
            ))}
            <span className="result-count">{filteredHotels.length} stays found</span>
          </div>

          <div className="hotel-grid">
            {filteredHotels.map((hotel) => (
              <article className="hotel-card" key={hotel.id}>
                <div className="hotel-image-wrap">
                  <img src={hotel.image} alt={hotel.name} className="hotel-image" />
                  {hotel.featured && <span className="featured-label">GUEST FAVOURITE</span>}
                  <button className={favorites.includes(hotel.id) ? "heart-button saved" : "heart-button"}
                    onClick={() => toggleFavorite(hotel.id)} aria-label="Save hotel">
                    <Heart size={18} fill={favorites.includes(hotel.id) ? "currentColor" : "none"} />
                  </button>
                </div>
                <div className="hotel-info">
                  <div className="hotel-meta">
                    <span>{hotel.category.toUpperCase()}</span>
                    {hotel.rating && <span className="rating"><Star size={13} fill="currentColor" /> {hotel.rating} <small>({hotel.reviews})</small></span>}
                  </div>
                  <h3>{hotel.name}</h3>
                  <p className="hotel-location"><MapPin size={14} /> {hotel.location}, {hotel.city}</p>
                  <div className="hotel-bottom">
                    <div><strong>₹{hotel.price.toLocaleString("en-IN")}</strong><span> / night</span></div>
                    <button onClick={() => alert(`${hotel.name} selected! Hotel details will be available soon.`)}
                      className="view-button">View stay <ArrowRight size={15} /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filteredHotels.length === 0 && (
            <div className="empty-state">
              <Search size={28} />
              <h3>No stays found</h3>
              <p>Try another destination or adjust your filters.</p>
              <button onClick={() => { setDestination(""); setCategory("All stays"); setMaxPrice(12000); }}>Clear filters</button>
            </div>
          )}
        </section>

        <section className="why-section" id="why-lumora">
          <div className="why-heading">
            <span className="eyebrow">THE LUMORA DIFFERENCE</span>
            <h2>Travel thoughtfully.<br /><em>Stay beautifully.</em></h2>
          </div>
          <div className="why-grid">
            <div><Sparkles /><h3>Thoughtful discovery</h3><p>Explore handpicked stays for your next memorable escape.</p></div>
            <div><ShieldCheck /><h3>Choices with clarity</h3><p>Compare prices, locations and guest ratings with confidence.</p></div>
            <div><Headphones /><h3>Here for your journey</h3><p>A smoother experience from the first search to your stay.</p></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#">LUMORA<span>.</span><small>PERFECT STAYS</small></a>
        <p>Find a stay worth remembering.</p>
        <span>© 2026 LUMORA. Discover somewhere wonderful.</span>
      </footer>
    </div>
  );
}

export default App;
