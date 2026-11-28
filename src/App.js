import React, { useEffect, useMemo, useState } from 'react';
import './App.css';

const images = {
  hero: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=85',
  gym1: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=85',
  gym2: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=900&q=85',
  gym3: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=900&q=85',
  gym4: 'https://images.unsplash.com/photo-1533681904393-9ab6eee7e408?auto=format&fit=crop&w=900&q=85',
};

const gyms = [
  { id: 1, name: 'Vita Sport La Marsa', city: 'La Marsa', address: 'Avenue Habib Bourguiba, La Marsa', rating: 4.9, reviews: 186, price: 89, annual: 820, quarterly: 245, fee: 20, distance: '1.2 km', hours: '05:30–23:00', image: images.gym1, facilities: ['Pool', 'Sauna', 'Boxing', 'Personal training'], equipment: ['Strength', 'Cardio', 'CrossFit'], classes: ['Yoga', 'Boxing', 'CrossFit'], popular: 98 },
  { id: 2, name: 'Iron District Tunis', city: 'Tunis', address: 'Rue de Marseille, Tunis', rating: 4.8, reviews: 142, price: 79, annual: 720, quarterly: 220, fee: 15, distance: '2.4 km', hours: '06:00–22:30', image: images.gym2, facilities: ['Free weights', 'Locker rooms', 'Protein bar'], equipment: ['Powerlifting', 'Cardio', 'Strength'], classes: ['Bodybuilding', 'HIIT', 'Spinning'], popular: 94 },
  { id: 3, name: 'Pulse Fitness Arena', city: 'Ariana', address: 'Centre Urbain Nord, Ariana', rating: 4.7, reviews: 128, price: 69, annual: 650, quarterly: 195, fee: 10, distance: '3.8 km', hours: '06:00–23:00', image: images.gym3, facilities: ['Spinning studio', 'Yoga', 'Café', 'Parking'], equipment: ['Cardio', 'Mobility', 'Strength'], classes: ['Yoga', 'Pilates', 'Spinning'], popular: 91 },
  { id: 4, name: 'Nova Training Club', city: 'Sousse', address: 'Route de Monastir, Sousse', rating: 4.6, reviews: 96, price: 59, annual: 580, quarterly: 170, fee: 12, distance: '5.1 km', hours: '07:00–22:00', image: images.gym4, facilities: ['Outdoor zone', 'Boxing ring', 'Recovery'], equipment: ['CrossFit', 'Boxing', 'Cardio'], classes: ['Boxing', 'CrossFit', 'Pilates'], popular: 87 },
];

const products = [
  { id: 1, name: 'Whey Isolate 900g', category: 'Protein', price: 149, oldPrice: 179, rating: 4.9, reviews: 74, image: 'https://images.unsplash.com/photo-1593095948071-474c602a5a6d?auto=format&fit=crop&w=700&q=85', badge: 'BEST SELLER', description: 'Fast-absorbing whey isolate with 24g of protein per serving and a smooth vanilla flavour.', specs: ['24g protein', 'Low sugar', '900g / 30 servings'] },
  { id: 2, name: 'Creatine Monohydrate', category: 'Creatine', price: 89, oldPrice: 105, rating: 4.8, reviews: 52, image: 'https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&w=700&q=85', badge: 'TOP RATED', description: 'Pure micronized creatine monohydrate for strength, power and repeat performance.', specs: ['5g per serving', 'Unflavoured', '300g / 60 servings'] },
  { id: 3, name: 'Daily Performance Pack', category: 'Vitamins', price: 119, oldPrice: null, rating: 4.7, reviews: 38, image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=700&q=85', badge: 'NEW', description: 'Complete daily vitamin and mineral support formulated for active lifestyles.', specs: ['30 daily packs', 'Essential vitamins', 'Recovery support'] },
  { id: 4, name: 'Resistance Band Set', category: 'Accessories', price: 69, oldPrice: 79, rating: 4.6, reviews: 63, image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=700&q=85', badge: null, description: 'A versatile five-band set for strength, mobility and warm-up sessions anywhere.', specs: ['5 resistance levels', 'Carry pouch', 'Door anchor'] },
];

const classes = [
  { id: 1, name: 'Morning Strength', type: 'Bodybuilding', gym: 'Iron District Tunis', trainer: 'Yassine Ben Ali', time: '07:30', duration: '60 min', seats: 4, level: 'Intermediate', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=700&q=85' },
  { id: 2, name: 'Boxing Fundamentals', type: 'Boxing', gym: 'Nova Training Club', trainer: 'Nadia Jaziri', time: '18:00', duration: '50 min', seats: 7, level: 'All levels', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=700&q=85' },
  { id: 3, name: 'Power Yoga Flow', type: 'Yoga', gym: 'Vita Sport La Marsa', trainer: 'Sara Mejri', time: '09:00', duration: '75 min', seats: 2, level: 'Beginner', image: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=700&q=85' },
  { id: 4, name: 'HIIT Rush', type: 'CrossFit', gym: 'Pulse Fitness Arena', trainer: 'Mohamed Ayari', time: '12:30', duration: '45 min', seats: 9, level: 'Advanced', image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=700&q=85' },
];

function useStoredState(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);
  return [value, setValue];
}

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    cart: <><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M3 3h2l2.4 12.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/></>,
    star: <path d="m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.7-6.1-3.2-6.1 3.2 1.2-6.7-4.9-4.8 6.8-1Z"/>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
    check: <path d="m5 12 4 4L19 6"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function App() {
  const [theme, setTheme] = useStoredState('arsii-theme', 'dark');
  const [cart, setCart] = useStoredState('arsii-cart', []);
  const [favorites, setFavorites] = useStoredState('arsii-favorites', []);
  const [bookings, setBookings] = useStoredState('arsii-bookings', []);
  const [compare, setCompare] = useStoredState('arsii-compare', [1, 2]);
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || 'home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [modal, setModal] = useState(null);

  useEffect(() => {
    const change = () => { setRoute(window.location.hash.slice(1) || 'home'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    window.addEventListener('hashchange', change);
    document.documentElement.dataset.theme = theme;
    return () => window.removeEventListener('hashchange', change);
  }, [theme]);

  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t); } }, [toast]);

  const navigate = (target) => { window.location.hash = target; setMenuOpen(false); };
  const notify = (message) => setToast(message);
  const toggleFavorite = (id) => setFavorites((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id]);
  const addCart = (product, quantity = 1) => {
    setCart((old) => {
      const found = old.find((x) => x.id === product.id);
      return found ? old.map((x) => x.id === product.id ? { ...x, qty: x.qty + quantity } : x) : [...old, { ...product, qty: quantity }];
    });
    notify(`${product.name} added to cart`);
  };
  const shared = { navigate, notify, favorites, toggleFavorite, cart, addCart, setModal, compare, setCompare };

  const routeParts = route.split('/');
  let page;
  if (routeParts[0] === 'gyms') page = routeParts[1] ? <GymDetail id={Number(routeParts[1])} {...shared} /> : <Gyms {...shared} />;
  else if (routeParts[0] === 'product') page = <ProductDetail id={Number(routeParts[1])} {...shared} />;
  else if (routeParts[0] === 'cart') page = routeParts[1] === 'checkout' ? <Checkout cart={cart} setCart={setCart} {...shared} /> : <Cart cart={cart} setCart={setCart} {...shared} />;
  else if (routeParts[0] === 'dashboard') page = <Dashboard bookings={bookings} setBookings={setBookings} {...shared} />;
  else if (routeParts[0] === 'partner') page = <Partner {...shared} />;
  else if (routeParts[0] === 'auth') page = <Auth {...shared} />;
  else {
    const pages = {
      home: <Home {...shared} />,
      memberships: <Memberships {...shared} />,
      classes: <Classes bookings={bookings} setBookings={setBookings} {...shared} />,
      shop: <Shop {...shared} />,
      compare: <Compare {...shared} />,
      about: <About {...shared} />,
    };
    page = pages[routeParts[0]] || pages.home;
  }

  return (
    <div className="app-shell">
      <Header theme={theme} setTheme={setTheme} route={route} menuOpen={menuOpen} setMenuOpen={setMenuOpen} cartCount={cart.reduce((n, x) => n + x.qty, 0)} favoriteCount={favorites.length} navigate={navigate} />
      <main>{page}</main>
      {routeParts[0] !== 'partner' && <Footer navigate={navigate} />}
      {toast && <div className="toast"><span className="toast-check"><Icon name="check" size={16} /></span>{toast}</div>}
      {modal && <Modal modal={modal} close={() => setModal(null)} />}
    </div>
  );
}

function Header({ theme, setTheme, route, menuOpen, setMenuOpen, cartCount, favoriteCount, navigate }) {
  const links = [['home','Home'],['gyms','Find Gyms'],['memberships','Memberships'],['classes','Classes'],['shop','Shop'],['about','About']];
  return (
    <header className="header">
      <div className="header-inner">
        <button className="brand" onClick={() => navigate('home')} aria-label="ARSII GYM home"><span className="brand-mark">A</span><span>ARSII <b>GYM</b></span></button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {links.map(([target,label]) => <button key={target} className={route === target || route.startsWith(target + '/') ? 'nav-link active' : 'nav-link'} onClick={() => navigate(target)}>{label}</button>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button desktop-action" aria-label="Search" onClick={() => navigate('gyms')}><Icon name="search" /></button>
          <button className="icon-button desktop-action" aria-label="Favorites" onClick={() => navigate('dashboard')}> <Icon name="heart" /><small>{favoriteCount}</small></button>
          <button className="icon-button" aria-label="Shopping cart" onClick={() => navigate('cart')}><Icon name="cart" /><small>{cartCount}</small></button>
          <button className="icon-button" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
          <button className="profile-button" onClick={() => navigate('auth')}><Icon name="user" size={18}/><span>Account</span></button>
          <button className="icon-button menu-button" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
      </div>
    </header>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div><div className="brand footer-brand"><span className="brand-mark">A</span><span>ARSII <b>GYM</b></span></div><p>Move stronger. Live better. Discover and manage your fitness journey in one place.</p></div>
        <div><h4>Platform</h4><button onClick={() => navigate('gyms')}>Find gyms</button><button onClick={() => navigate('classes')}>Fitness classes</button><button onClick={() => navigate('shop')}>Shop</button></div>
        <div><h4>Company</h4><button onClick={() => navigate('about')}>About us</button><button onClick={() => navigate('partner')}>For gym partners</button><button onClick={() => navigate('dashboard')}>Member dashboard</button></div>
        <div><h4>Get in touch</h4><p>hello@arsiigym.tn</p><p>+216 71 000 123</p><p>Tunis, Tunisia</p></div>
      </div>
      <div className="footer-bottom"><span>© 2026 ARSII GYM. Demo platform.</span><span>Privacy · Terms</span></div>
    </footer>
  );
}

function Home({ navigate, favorites, toggleFavorite, addCart }) {
  const [search, setSearch] = useState('');
  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow"><span /> YOUR FITNESS, YOUR WAY</div>
            <h1>Build your strongest <em>self.</em></h1>
            <p>Find the right gym, join the perfect class and gear up for every session — all in one place.</p>
            <div className="hero-buttons"><button className="btn primary" onClick={() => navigate('gyms')}>Find your gym <Icon name="arrow" size={17}/></button><button className="btn ghost" onClick={() => navigate('shop')}>Explore store</button></div>
          </div>
          <div className="hero-stat"><strong>4.9</strong><div><div className="stars">★★★★★</div><span>Member rating</span></div></div>
        </div>
      </section>

      <section className="discovery-strip">
        <div className="container discovery-search">
          <div className="search-field"><Icon name="search"/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Gym name, city or neighborhood"/></div>
          <button className="search-location"><Icon name="pin" size={18}/><span>Tunis, Tunisia</span></button>
          <button className="btn primary search-submit" onClick={() => navigate('gyms')}>Search gyms</button>
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="DISCOVER" title="Gyms built for your goals" action="View all gyms" onAction={() => navigate('gyms')} />
        <div className="gym-grid">{gyms.slice(0,3).map((gym) => <GymCard key={gym.id} gym={gym} favorite={favorites.includes(gym.id)} toggleFavorite={toggleFavorite} navigate={navigate}/>)}</div>
      </section>

      <section className="section offers-section">
        <div className="container">
          <SectionTitle eyebrow="MEMBERSHIP OFFERS" title="Choose a plan that moves with you" action="Compare plans" onAction={() => navigate('memberships')} />
          <div className="offer-grid">
            {[
              ['MOST FLEXIBLE','Monthly','89','TND / month',['All gym facilities','Pause anytime','1 guest pass']],
              ['BEST VALUE','Annual','65','TND / month',['Save up to 27%','4 guest passes','Priority classes'], 'featured'],
              ['LONG TERM','Quarterly','76','TND / month',['Quarterly billing','2 guest passes','Free assessment']],
            ].map(([label,name,price,unit,benefits,featured], i) => <div className={featured ? 'offer-card featured' : 'offer-card'} key={name}><div className="offer-label">{label}</div><h3>{name}</h3><div className="offer-price"><strong>{price}</strong><span>{unit}</span></div><ul>{benefits.map((b)=><li key={b}><Icon name="check" size={15}/>{b}</li>)}</ul><button className={featured ? 'btn primary' : 'btn outline'} onClick={() => navigate('memberships')}>View membership</button></div>)}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="TRAIN TOGETHER" title="Popular fitness classes" action="Explore classes" onAction={() => navigate('classes')} />
        <div className="class-grid">{classes.map((item) => <ClassCard key={item.id} item={item} navigate={navigate}/>)}</div>
      </section>

      <section className="section store-preview">
        <div className="container">
          <SectionTitle eyebrow="ARSII STORE" title="Fuel every session" action="Visit store" onAction={() => navigate('shop')} />
          <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} addCart={addCart} navigate={navigate}/>)}</div>
        </div>
      </section>

      <section className="section container how">
        <SectionTitle eyebrow="HOW IT WORKS" title="From search to strength" />
        <div className="steps">{[['01','Discover','Find gyms and services near you.'],['02','Compare','Choose the membership that fits.'],['03','Subscribe','Activate your demo membership.'],['04','Train','Book classes and track progress.']].map(([n,t,d])=> <div className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>

      <section className="reviews-section">
        <div className="container review-layout"><div><div className="eyebrow"><span/> MEMBER STORIES</div><h2>Real motivation.<br/>One stronger community.</h2></div><div className="review-feature"><div className="quote">“</div><p>ARSII GYM made finding a serious training space so much easier. I compared facilities, found my plan and booked my first class in minutes.</p><div className="review-person"><div className="avatar">A</div><div><strong>Amine K.</strong><span>Member since 2025</span></div><div className="stars">★★★★★</div></div></div></div>
      </section>
      <FinalCta navigate={navigate}/>
    </>
  );
}

function SectionTitle({ eyebrow, title, action, onAction }) {
  return <div className="section-title"><div><div className="eyebrow"><span/> {eyebrow}</div><h2>{title}</h2></div>{action && <button className="text-action" onClick={onAction}>{action}<Icon name="arrow" size={16}/></button>}</div>;
}

function GymCard({ gym, favorite, toggleFavorite, navigate }) {
  return <article className="gym-card"><div className="card-image"><img src={gym.image} alt={gym.name}/><button className={favorite ? 'favorite active' : 'favorite'} onClick={() => toggleFavorite(gym.id)} aria-label="Favorite gym"><Icon name="heart" size={18}/></button><span className="rating-pill"><Icon name="star" size={13}/> {gym.rating}</span></div><div className="card-body"><div className="card-location"><Icon name="pin" size={14}/>{gym.city}</div><h3>{gym.name}</h3><div className="facility-line">{gym.facilities.slice(0,3).map((x)=><span key={x}>{x}</span>)}</div><div className="card-bottom"><div><small>From</small><strong>{gym.price} <span>TND/mo</span></strong></div><button className="circle-action" onClick={() => navigate(`gyms/${gym.id}`)} aria-label={`View ${gym.name}`}><Icon name="arrow" size={18}/></button></div></div></article>;
}

function ClassCard({ item, navigate }) {
  return <article className="class-card"><div className="class-image"><img src={item.image} alt={item.name}/><span>{item.type}</span></div><div className="class-body"><div className="class-time"><b>{item.time}</b><span>{item.duration}</span></div><h3>{item.name}</h3><p>{item.gym}</p><button className="text-action" onClick={()=>navigate('classes')}>View class <Icon name="arrow" size={15}/></button></div></article>;
}

function ProductCard({ product, addCart, navigate }) {
  return <article className="product-card"><div className="product-image"><img src={product.image} alt={product.name}/>{product.badge && <span className="product-badge">{product.badge}</span>}<button onClick={()=>navigate(`product/${product.id}`)} aria-label={`View ${product.name}`}>View</button></div><div className="product-body"><small>{product.category}</small><h3>{product.name}</h3><div className="product-rating"><span>★</span> {product.rating} <small>({product.reviews})</small></div><div className="product-bottom"><div><strong>{product.price} TND</strong>{product.oldPrice && <del>{product.oldPrice}</del>}</div><button className="add-button" onClick={()=>addCart(product)} aria-label={`Add ${product.name}`}><span>+</span></button></div></div></article>;
}

function FinalCta({ navigate }) {
  return <section className="final-cta"><div className="container"><div><div className="eyebrow"><span/> START TODAY</div><h2>Ready to become your strongest?</h2></div><button className="btn primary" onClick={() => navigate('gyms')}>Find a gym <Icon name="arrow" size={17}/></button></div></section>;
}

function Gyms({ navigate, favorites, toggleFavorite, setCompare, compare }) {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('All cities');
  const [sort, setSort] = useState('popular');
  const filtered = useMemo(() => gyms.filter((g) => (city === 'All cities' || g.city === city) && g.name.toLowerCase().includes(search.toLowerCase())).sort((a,b) => sort === 'price' ? a.price-b.price : sort === 'rating' ? b.rating-a.rating : b.popular-a.popular), [search,city,sort]);
  return (
    <div className="page">
      <section className="page-hero compact"><div className="container"><div className="eyebrow"><span/> GYM DISCOVERY</div><h1>Find your training place</h1><p>Compare trusted gyms, facilities and membership options across Tunisia.</p></div></section>
      <div className="container browse-layout">
        <aside className="filters"><h3>Filters</h3><label>Search<input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Gym name"/></label><label>City<select value={city} onChange={(e)=>setCity(e.target.value)}><option>All cities</option>{[...new Set(gyms.map(g=>g.city))].map(c=> <option key={c}>{c}</option>)}</select></label><label>Maximum price<select><option>All prices</option><option>Under 70 TND</option><option>Under 90 TND</option></select></label><label>Facilities<select><option>All facilities</option><option>Pool</option><option>Sauna</option><option>Boxing</option></select></label><button className="btn outline" onClick={()=>{setSearch('');setCity('All cities')}}>Reset filters</button></aside>
        <div className="browse-results"><div className="results-toolbar"><strong>{filtered.length} gyms found</strong><select value={sort} onChange={(e)=>setSort(e.target.value)}><option value="popular">Most popular</option><option value="rating">Highest rated</option><option value="price">Lowest price</option></select></div><div className="gym-grid">{filtered.map((gym)=><GymCard key={gym.id} gym={{...gym}} favorite={favorites.includes(gym.id)} toggleFavorite={toggleFavorite} navigate={navigate}/>)}</div></div>
      </div>
      {compare.length > 0 && <div className="compare-dock"><div><b>{compare.length} gym{compare.length>1?'s':''} selected</b><span>{compare.map(id=>gyms.find(g=>g.id===id)?.name).filter(Boolean).join(' · ')}</span></div><button className="btn primary" onClick={()=>navigate('compare')}>Compare now</button></div>}
    </div>
  );
}

function GymDetail({ id, navigate, favorites, toggleFavorite, setModal, setCompare, compare }) {
  const gym = gyms.find((g)=>g.id===id) || gyms[0];
  return (
    <div className="page detail-page">
      <div className="container detail-hero"><button className="back-link" onClick={()=>navigate('gyms')}>‹ Back to gyms</button><div className="gallery"><img src={gym.image} alt={gym.name}/><div><img src={images.gym2} alt="Training space"/><img src={images.gym3} alt="Fitness class"/></div></div></div>
      <div className="container detail-layout"><div className="detail-main"><div className="detail-heading"><div><div className="card-location"><Icon name="pin" size={15}/>{gym.address}</div><h1>{gym.name}</h1></div><button className={favorites.includes(gym.id)?'favorite detail-favorite active':'favorite detail-favorite'} onClick={()=>toggleFavorite(gym.id)}><Icon name="heart"/></button></div><div className="detail-meta"><span><Icon name="star" size={16}/> {gym.rating} ({gym.reviews} reviews)</span><span>{gym.hours}</span></div><div className="detail-section"><h2>About this gym</h2><p>A premium training environment with modern equipment, experienced coaches and a welcoming community. This is demo location information, not live availability.</p></div><div className="detail-section"><h2>Facilities & equipment</h2><div className="tag-grid">{[...gym.facilities,...gym.equipment].map(x=><span key={x}><Icon name="check" size={14}/>{x}</span>)}</div></div><div className="detail-section"><h2>Membership reviews</h2><div className="rating-summary"><strong>{gym.rating}</strong><div><div className="stars">★★★★★</div><span>{gym.reviews} simulated reviews</span></div></div></div></div><aside className="booking-card"><small>Starting from</small><div className="detail-price">{gym.price}<span>TND / month</span></div><div className="booking-info"><span><b>Registration</b><b>{gym.fee} TND</b></span><span><b>Quarterly</b><b>{gym.quarterly} TND</b></span><span><b>Annual</b><b>{gym.annual} TND</b></span></div><button className="btn primary full" onClick={()=>setModal({type:'membership',gym})}>Select membership</button><button className="btn outline full" onClick={()=>{setCompare(compare.includes(gym.id)?compare:[...compare,gym.id]);navigate('compare')}}>Add to comparison</button></aside></div>
    </div>
  );
}

function Memberships({ setModal }) {
  const plans = [['Monthly','89','Flexible monthly billing'],['Quarterly','76','Save 15% with a 3-month commitment'],['Annual','65','Best value, billed annually']];
  return <div className="page"><section className="page-hero compact"><div className="container"><div className="eyebrow"><span/> MEMBERSHIPS</div><h1>One membership. More momentum.</h1><p>Choose the commitment that fits your lifestyle.</p></div></section><div className="container offer-grid membership-grid">{plans.map(([name,price,desc],i)=><div className={i===2?'offer-card featured':'offer-card'} key={name}><div className="offer-label">{i===2?'MOST POPULAR':i===1?'SMART CHOICE':'FLEXIBLE'}</div><h3>{name}</h3><div className="offer-price"><strong>{price}</strong><span>TND / month</span></div><p className="plan-desc">{desc}</p><ul>{['Full gym access','Group classes','Digital member card','Member app'].map(b=><li key={b}><Icon name="check" size={15}/>{b}</li>)}</ul><button className={i===2?'btn primary':'btn outline'} onClick={()=>setModal({type:'membership',gym:gyms[0],plan:name})}>Select plan</button></div>)}</div></div>;
}

function Classes({ bookings, setBookings, notify }) {
  const [filter,setFilter]=useState('All');
  const visible=filter==='All'?classes:classes.filter(c=>c.type===filter);
  const toggle=(item)=>{
    const exists=bookings.some(b=>b.id===item.id);
    setBookings(exists?bookings.filter(b=>b.id!==item.id):[...bookings,{...item, date:'Sat, 30 Nov'}]);
    notify(exists?'Booking cancelled':'Class booked successfully');
  };
  return <div className="page"><section className="page-hero compact"><div className="container"><div className="eyebrow"><span/> GROUP TRAINING</div><h1>Move with the community</h1><p>Discover instructor-led classes and reserve your demo spot.</p></div></section><div className="container"><div className="class-filters">{['All','CrossFit','Bodybuilding','Boxing','Yoga'].map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="schedule-bar">{['MON 24','TUE 25','WED 26','THU 27','FRI 28','SAT 29','SUN 30'].map((d,i)=><button key={d} className={i===5?'active':''}>{d}</button>)}</div><div className="booking-grid">{visible.map(item=><article className="booking-card" key={item.id}><div className="class-image"><img src={item.image} alt={item.name}/><span>{item.type}</span></div><div className="class-body"><small>{item.time} · {item.duration}</small><h3>{item.name}</h3><p>{item.gym}</p><div className="trainer"><div className="avatar">{item.trainer[0]}</div><div><small>Trainer</small><b>{item.trainer}</b></div></div><div className="seats"><span>{item.seats} seats left</span><div><i style={{width:`${100-item.seats*8}%`}}/></div></div><button className={bookings.some(b=>b.id===item.id)?'btn outline full':'btn primary full'} onClick={()=>toggle(item)}>{bookings.some(b=>b.id===item.id)?'Cancel booking':'Book class'}</button></div></article>)}</div></div></div>;
}

function Shop({ navigate, addCart }) {
  const [category,setCategory]=useState('All');
  const [search,setSearch]=useState('');
  const [sort,setSort]=useState('featured');
  let visible=products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(search.toLowerCase()));
  if(sort==='low') visible=[...visible].sort((a,b)=>a.price-b.price);
  if(sort==='rating') visible=[...visible].sort((a,b)=>b.rating-a.rating);
  return <div className="page"><section className="page-hero compact store-hero"><div className="container"><div className="eyebrow"><span/> ARSII STORE</div><h1>Train. Recover. Repeat.</h1><p>Premium essentials selected for every kind of athlete.</p></div></section><div className="container shop-layout"><aside className="filters"><h3>Categories</h3>{['All','Protein','Creatine','Vitamins','Pre-workout','Nutrition','Equipment','Accessories','Clothing'].map(c=><button key={c} className={category===c?'category active':'category'} onClick={()=>setCategory(c)}>{c}<span>{c==='All'?products.length:products.filter(p=>p.category===c).length}</span></button>)}</aside><div><div className="results-toolbar"><div className="shop-search"><Icon name="search"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products"/></div><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Lowest price</option><option value="rating">Highest rated</option></select></div><div className="product-grid shop-grid">{visible.map(p=><ProductCard key={p.id} product={p} addCart={addCart} navigate={navigate}/>)}</div></div></div></div>;
}

function ProductDetail({ id, navigate, addCart, favorites, toggleFavorite }) {
  const product=products.find(p=>p.id===id)||products[0];
  const [qty,setQty]=useState(1);
  return <div className="page container product-detail"><button className="back-link" onClick={()=>navigate('shop')}>‹ Back to store</button><div className="product-detail-grid"><div className="product-gallery"><img src={product.image} alt={product.name}/></div><div className="product-info"><div className="card-location">{product.category}</div><h1>{product.name}</h1><div className="product-rating"><span>★★★★★</span> {product.rating} <small>({product.reviews} reviews)</small></div><div className="detail-price">{product.price}<span>TND</span></div><p>{product.description}</p><div className="spec-list">{product.specs.map(s=><span key={s}><Icon name="check" size={14}/>{s}</span>)}</div><div className="quantity-row"><div className="quantity"><button onClick={()=>setQty(Math.max(1,qty-1))}>−</button><span>{qty}</span><button onClick={()=>setQty(qty+1)}>+</button></div><button className="btn primary" onClick={()=>addCart(product,qty)}>Add to cart <Icon name="cart" size={17}/></button><button className={favorites.includes(product.id)?'favorite detail-favorite active':'favorite detail-favorite'} onClick={()=>toggleFavorite(product.id)}><Icon name="heart"/></button></div></div></div></div>;
}

function Cart({ cart, setCart, navigate, notify }) {
  const subtotal=cart.reduce((n,x)=>n+x.price*x.qty,0);
  const change=(id,qty)=>setCart(qty<1?cart.filter(x=>x.id!==id):cart.map(x=>x.id===id?{...x,qty}:x));
  if(!cart.length) return <div className="page container empty-state"><div className="empty-icon"><Icon name="cart" size={34}/></div><h1>Your cart is empty</h1><p>Add nutrition and equipment for your next session.</p><button className="btn primary" onClick={()=>navigate('shop')}>Explore store</button></div>;
  return <div className="page"><div className="container cart-layout"><section><div className="page-heading"><div className="eyebrow"><span/> SHOPPING CART</div><h1>Your cart <small>{cart.length} items</small></h1></div>{cart.map(item=><article className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><small>{item.category}</small><h3>{item.name}</h3><strong>{item.price} TND</strong></div><div className="quantity"><button onClick={()=>change(item.id,item.qty-1)}>−</button><span>{item.qty}</span><button onClick={()=>change(item.id,item.qty+1)}>+</button></div><button className="remove" onClick={()=>change(item.id,0)}>Remove</button></article>)}</section><aside className="order-summary"><h3>Order summary</h3><div><span>Subtotal</span><b>{subtotal} TND</b></div><div><span>Delivery</span><b>{subtotal>200?'Free':'9 TND'}</b></div><hr/><div className="total"><span>Total</span><b>{subtotal+(subtotal>200?0:9)} TND</b></div><button className="btn primary full" onClick={()=>navigate('cart/checkout')}>Continue to checkout</button><button className="btn ghost-dark full" onClick={()=>navigate('shop')}>Continue shopping</button></aside></div></div>;
}

function Checkout({ cart, setCart, navigate, notify }) {
  const [placed,setPlaced]=useState(false);
  const subtotal=cart.reduce((n,x)=>n+x.price*x.qty,0);
  const submit=(e)=>{e.preventDefault();setPlaced(true);setCart([]);notify('Demo order confirmed');};
  if(placed) return <div className="page container success-page"><div className="success-icon"><Icon name="check" size={38}/></div><div className="eyebrow"><span/> DEMO ORDER</div><h1>Order confirmed</h1><p>Your simulated order <b>#AG-{Math.floor(100000+Math.random()*899999)}</b> is complete. No payment was processed.</p><button className="btn primary" onClick={()=>navigate('dashboard')}>View dashboard</button></div>;
  return <div className="page"><div className="container checkout-layout"><section><div className="page-heading"><div className="eyebrow"><span/> SECURE DEMO CHECKOUT</div><h1>Delivery details</h1></div><form className="checkout-form" onSubmit={submit}><div className="form-grid"><label>Full name<input required placeholder="Amine Ben Salem"/></label><label>Phone number<input required type="tel" placeholder="+216 20 000 000"/></label><label>Email<input required type="email" placeholder="amine@example.com"/></label><label>City<select required><option>Tunis</option><option>La Marsa</option><option>Ariana</option><option>Sousse</option></select></label><label className="span-2">Address<input required placeholder="Street, building and neighborhood"/></label></div><h3>Demo payment</h3><div className="payment-options"><label><input type="radio" name="payment" defaultChecked/> Cash on delivery <small>Demo only</small></label><label><input type="radio" name="payment"/> Digital card <small>Simulated</small></label></div><button className="btn primary" type="submit">Place demo order</button></form></section><aside className="order-summary"><h3>Order summary</h3>{cart.map(x=><div className="summary-product" key={x.id}><img src={x.image} alt={x.name}/><span><b>{x.name}</b><small>Qty {x.qty}</small></span><strong>{x.price*x.qty} TND</strong></div>)}<hr/><div><span>Subtotal</span><b>{subtotal} TND</b></div><div><span>Delivery</span><b>{subtotal>200?'Free':'9 TND'}</b></div><div className="total"><span>Total</span><b>{subtotal+(subtotal>200?0:9)} TND</b></div></aside></div></div>;
}

function Compare({ compare, setCompare, navigate, setModal }) {
  const selected=compare.map(id=>gyms.find(g=>g.id===id)).filter(Boolean);
  const toggle=(id)=>setCompare(compare.includes(id)?compare.filter(x=>x!==id):compare.length<4?[...compare,id]:compare);
  return <div className="page"><section className="page-hero compact"><div className="container"><div className="eyebrow"><span/> SMART COMPARISON</div><h1>Compare gyms side by side</h1><p>Choose the facts that matter for your next training place.</p></div></section><div className="container"><div className="comparison-tools">{gyms.map(g=><button key={g.id} className={compare.includes(g.id)?'selected':''} onClick={()=>toggle(g.id)}><span>{g.name}</span><b>{compare.includes(g.id)?'Selected':'Select'}</b></button>)}</div>{selected.length>=2?<div className="compare-table"><table><thead><tr><th>Comparison</th>{selected.map(g=><th key={g.id}><img src={g.image} alt={g.name}/><b>{g.name}</b><button onClick={()=>toggle(g.id)}>Remove</button></th>)}</tr></thead><tbody>{[
  ['Monthly price',g=>`${g.price} TND`,true],
  ['Quarterly price',g=>`${g.quarterly} TND`,true],
  ['Annual price',g=>`${g.annual} TND`,true],
  ['Registration fee',g=>`${g.fee} TND`,true],
  ['Area',g=>g.city,false],
  ['Opening hours',g=>g.hours,false],
  ['Equipment',g=>g.equipment.join(', '),false],
  ['Facilities',g=>g.facilities.join(', '),false],
  ['Group classes',g=>g.classes.join(', '),false],
  ['Rating',g=>`${g.rating} / 5`,true],
].map(([label,getter,best])=><tr key={label}><td>{label}</td>{selected.map(g=><td key={g.id} className={best&&g[getter===undefined?'id':'id']?'':' '}>{getter(g)}</td>)}</tr>)}</tbody></table></div>:<div className="empty-state"><h2>Select at least two gyms</h2><p>Use the gym buttons above to build your comparison.</p></div>}</div></div>;
}

function Dashboard({ bookings, setBookings, navigate, favorites }) {
  const [tab,setTab]=useState('overview');
  const cancel=(id)=>setBookings(bookings.filter(b=>b.id!==id));
  return <div className="dashboard-layout"><aside className="dashboard-sidebar"><button className="brand dashboard-brand" onClick={()=>navigate('home')}><span className="brand-mark">A</span><span>ARSII <b>GYM</b></span></button><nav>{[['overview','Overview'],['membership','Membership'],['bookings','Classes'],['favorites','Favorites'],['orders','Orders'],['profile','Profile']].map(([id,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}>{label}</button>)}</nav><button className="partner-link" onClick={()=>navigate('partner')}>Partner dashboard</button></aside><main className="dashboard-main"><header className="dashboard-header"><div><small>MEMBER DASHBOARD</small><h1>{tab==='overview'?'Good morning, Amine':tab[0].toUpperCase()+tab.slice(1)}</h1></div><button className="avatar-button">AK</button></header>{tab==='overview'?<div className="dashboard-content"><div className="dashboard-cards"><div className="dash-card lime"><small>Current membership</small><h3>VITA SPORT</h3><p>Annual · Active</p><div className="membership-progress"><i/></div><span>Expires 14 Feb 2027</span></div><div className="dash-card"><small>Upcoming classes</small><h3>{bookings.length}</h3><p>Next 30 days</p></div><div className="dash-card"><small>Favorite gyms</small><h3>{favorites.length}</h3><p>Saved places</p></div></div><div className="dashboard-grid"><section className="dash-panel"><div className="panel-heading"><h3>Membership card</h3><span className="status active">ACTIVE</span></div><MembershipCard/></section><section className="dash-panel"><div className="panel-heading"><h3>Upcoming bookings</h3><button onClick={()=>navigate('classes')}>View all</button></div>{bookings.length?bookings.map(b=><div className="booking-row" key={b.id}><img src={b.image} alt={b.name}/><div><b>{b.name}</b><small>{b.date} · {b.time}</small></div><button onClick={()=>cancel(b.id)}>Cancel</button></div>):<p className="muted">No upcoming classes yet.</p>}</section></div></div>:tab==='membership'?<div className="dashboard-content"><section className="dash-panel"><div className="panel-heading"><h3>Digital membership</h3><span className="status active">ACTIVE</span></div><MembershipCard/></section></div>:tab==='favorites'?<div className="dashboard-content"><div className="gym-grid">{gyms.filter(g=>favorites.includes(g.id)).map(g=><GymCard key={g.id} gym={g} favorite navigate={navigate} toggleFavorite={()=>{}}/>)}{!favorites.length&&<p className="muted">No favorite gyms yet.</p>}</div></div>:tab==='orders'?<div className="dashboard-content"><section className="dash-panel"><h3>Demo orders</h3><p className="muted">No completed orders in this session.</p></section></div>:<div className="dashboard-content"><section className="dash-panel profile-form"><h3>Personal information</h3><div className="form-grid"><label>Full name<input defaultValue="Amine Ben Salem"/></label><label>Email<input defaultValue="amine@example.com"/></label><label>Phone<input defaultValue="+216 20 123 456"/></label><label>City<select defaultValue="Tunis"><option>Tunis</option><option>La Marsa</option><option>Sousse</option></select></label></div><button className="btn primary">Save changes</button></section></div>}</main></div>;
}

function MembershipCard() {
  return <div className="membership-card"><div className="membership-card-top"><div className="brand"><span className="brand-mark">A</span><span>ARSII <b>GYM</b></span></div><span>MEMBER</span></div><div className="member-name"><small>MEMBER</small><strong>AMINE BEN SALEM</strong></div><div className="member-details"><div><small>GYM</small><b>VITA SPORT</b></div><div><small>MEMBER ID</small><b>AG-260114</b></div><div><small>VALID UNTIL</small><b>14 FEB 2027</b></div></div><div className="qr">▦<br/>▦ ▦<br/>▦▦</div></div>;
}

function Partner({ navigate }) {
  const [tab,setTab]=useState('overview');
  const [offers,setOffers]=useState([{id:1,name:'Monthly Flex',price:89,status:'Active'},{id:2,name:'Annual Plus',price:65,status:'Active'}]);
  let content;
  if (tab === 'overview') {
    content = <>
      <div className="dashboard-cards partner-cards">
        <div className="dash-card lime"><small>Monthly revenue</small><h3>18,450 TND</h3><p>Demo performance</p></div>
        <div className="dash-card"><small>Active members</small><h3>428</h3><p>+12 this month</p></div>
        <div className="dash-card"><small>Class reservations</small><h3>86</h3><p>This week</p></div>
      </div>
      <section className="dash-panel"><div className="panel-heading"><h3>Membership growth</h3><span>Last 6 months</span></div><div className="chart">{[42,58,54,68,76,88].map((h,i)=><div key={i}><i style={{height:`${h}%`}}/><small>{['Jun','Jul','Aug','Sep','Oct','Nov'][i]}</small></div>)}</div></section>
    </>;
  } else if (tab === 'offers') {
    content = <section className="dash-panel"><div className="panel-heading"><h3>Membership offers</h3><button onClick={()=>setOffers([...offers,{id:Date.now(),name:'New offer',price:75,status:'Active'}])}>+ New offer</button></div><div className="admin-table">{offers.map(o=><div key={o.id}><b>{o.name}</b><span>{o.price} TND/mo</span><button onClick={()=>setOffers(offers.map(x=>x.id===o.id?{...x,status:x.status==='Active'?'Inactive':'Active'}:x))}>{o.status}</button></div>)}</div></section>;
  } else if (tab === 'profile') {
    content = <section className="dash-panel profile-form"><h3>Edit gym profile</h3><div className="form-grid"><label>Gym name<input defaultValue="Vita Sport La Marsa"/></label><label>City<input defaultValue="La Marsa"/></label><label className="span-2">Description<textarea defaultValue="Premium training facilities, expert coaches and a motivating community."/></label></div><button className="btn primary">Save profile</button></section>;
  } else if (tab === 'classes') {
    content = <section className="dash-panel"><div className="panel-heading"><h3>Managed classes</h3><button>+ Add class</button></div>{classes.slice(0,3).map(c=><div className="booking-row" key={c.id}><img src={c.image} alt={c.name}/><div><b>{c.name}</b><small>{c.time} · {c.seats} seats available</small></div><button>Edit</button></div>)}</section>;
  } else {
    content = <section className="dash-panel"><div className="panel-heading"><h3>Recent reviews</h3><span>4.9 average</span></div>{['Excellent facilities and a welcoming team.','Clean, modern and rarely overcrowded.','Great classes, but parking can be busy.'].map((r,i)=><div className="review-row" key={r}><div className="avatar">{['AK','SM','YB'][i]}</div><div><b>{['Amine K.','Sara M.','Yassine B.'][i]}</b><div className="stars">★★★★★</div><p>{r}</p></div></div>)}</section>;
  }
  return <div className="dashboard-layout partner-layout"><aside className="dashboard-sidebar"><button className="brand dashboard-brand" onClick={()=>navigate('home')}><span className="brand-mark">A</span><span>ARSII <b>GYM</b></span></button><nav>{[['overview','Overview'],['profile','Gym profile'],['offers','Membership offers'],['classes','Class management'],['reviews','Reviews']].map(([id,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}>{label}</button>)}</nav><button className="partner-link" onClick={()=>navigate('dashboard')}>Member dashboard</button></aside><main className="dashboard-main"><header className="dashboard-header"><div><small>PARTNER PORTAL</small><h1>{tab[0].toUpperCase()+tab.slice(1)}</h1></div><button className="avatar-button">VS</button></header><div className="dashboard-content">{content}</div></main></div>;
}

function Auth({ navigate, notify }) {
  const [mode,setMode]=useState('login');
  const [role,setRole]=useState('Member');
  const [show,setShow]=useState(false);
  const submit=(e)=>{e.preventDefault();notify(mode==='login'?`Demo ${role.toLowerCase()} login successful`:'Demo account created');navigate(role==='Gym partner'?'partner':'dashboard');};
  return (
    <div className="auth-page">
      <div className="auth-image"><div><div className="brand"><span className="brand-mark">A</span><span>ARSII <b>GYM</b></span></div><blockquote>“The strongest version of you starts with one decision.”</blockquote></div></div>
      <div className="auth-form-wrap">
        <button className="back-link" onClick={()=>navigate('home')}>‹ Back home</button>
        <form className="auth-form" onSubmit={submit}>
          <div className="eyebrow"><span />{mode==='login'?'WELCOME BACK':'JOIN ARSII GYM'}</div>
          <h1>{mode==='login'?'Member login':'Create account'}</h1>
          <p>{mode==='login'?'Access your memberships, bookings and favorites.':'Start your fitness journey in a few details.'}</p>
          {mode==='register' && <label>Full name<input required placeholder="Amine Ben Salem"/></label>}
          <label>Email address<input required type="email" placeholder="you@example.com"/></label>
          <label>Password<div className="password-input"><input required type={show?'text':'password'} minLength={6} placeholder="Minimum 6 characters"/><button type="button" onClick={()=>setShow(!show)}>{show?'Hide':'Show'}</button></div></label>
          <label>Demo role<select value={role} onChange={e=>setRole(e.target.value)}><option>Member</option><option>Gym partner</option></select></label>
          <button className="btn primary full" type="submit">{mode==='login'?'Sign in':'Create demo account'}</button>
          <button type="button" className="auth-switch" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'New to ARSII GYM? Create an account' : 'Already have an account? Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}

function About({ navigate }) {
  return (
    <div className="page">
      <section className="page-hero about-hero"><div className="container"><div className="eyebrow"><span />ABOUT ARSII GYM</div><h1>Fitness should feel connected.</h1><p>We are building a simpler way to discover gyms, join communities and shop for the essentials that keep you moving.</p></div></section>
      <section className="section container about-grid"><div><div className="eyebrow"><span />OUR PURPOSE</div><h2>One platform for every kind of athlete.</h2></div><div><p>ARSII GYM brings gym discovery, memberships, group training and fitness shopping into one considered experience.</p><p>This is a frontend demonstration with realistic Tunisian-inspired mock data. It does not represent live gym availability or process real payments.</p></div></section>
      <section className="section about-values"><div className="container"><div className="value-grid">{[['01','Discover','A clearer view of gyms and facilities near you.'],['02','Connect','Meet trainers and training communities.'],['03','Move','Turn strong intentions into consistent routines.']].map(([n,t,d])=><div key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
      <FinalCta navigate={navigate}/>
    </div>
  );
}

function Modal({ modal, close }) {
  return <div className="modal-backdrop" onMouseDown={close}><div className="modal" onMouseDown={e=>e.stopPropagation()}><button className="modal-close" onClick={close}><Icon name="close" size={18}/></button><div className="modal-icon"><Icon name="check" size={24}/></div><div className="eyebrow"><span/> DEMO CONFIRMATION</div><h2>{modal.type==='membership'?'Membership selected':'Confirmation'}</h2><p>{modal.gym?.name || 'ARSII GYM'} · {modal.plan || 'Annual'} plan</p><p className="modal-note">This is a frontend demo. No payment or real subscription was created.</p><button className="btn primary full" onClick={close}>Continue</button></div></div>;
}
