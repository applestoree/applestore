import React, { useEffect, useMemo, useState } from "react";

/**
 * App.jsx — AppLayout v1.0
 * Self-contained React UI prototype for App.json.
 * Routing and cart state are client-side; connect data/actions to the backend separately.
 */

const PRODUCTS = [
  { id: "iphone-16", name: "iPhone 16", category: "iPhone", price: 13999000, oldPrice: 14999000, rating: 4.9, sold: 1200, image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&q=85", badge: "Best seller", description: "A powerful everyday smartphone with an advanced camera system." },
  { id: "macbook-air", name: "MacBook Air 13-inch", category: "Mac", price: 18999000, oldPrice: 19999000, rating: 4.9, sold: 540, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&q=85", badge: "Popular", description: "A thin and light laptop for work, study, and creativity." },
  { id: "ipad-air", name: "iPad Air", category: "iPad", price: 9999000, oldPrice: null, rating: 4.8, sold: 380, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=900&q=85", badge: "New", description: "A versatile tablet for notes, entertainment, and productivity." },
  { id: "airpods-pro", name: "AirPods Pro", category: "Audio", price: 3799000, oldPrice: 4299000, rating: 4.8, sold: 890, image: "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=900&q=85", badge: "Special price", description: "Wireless audio with immersive sound and a comfortable fit." },
  { id: "watch-series", name: "Apple Watch", category: "Watch", price: 5999000, oldPrice: null, rating: 4.7, sold: 260, image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=900&q=85", badge: "", description: "A helpful companion for activity, health, and everyday life." },
  { id: "accessories", name: "Apple Accessories", category: "Accessories", price: 499000, oldPrice: null, rating: 4.6, sold: 170, image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=900&q=85", badge: "", description: "Useful accessories for your Apple devices." }
];

const CATEGORIES = ["All", "iPhone", "Mac", "iPad", "Audio", "Watch", "Accessories"];
const money = (value) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value || 0);

function Icon({ name, size = 20, fill = "none" }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    cart: <><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L22 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    back: <><path d="m15 18-6-6 6-6" /><path d="M9 12h12" /></>,
    heart: <path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.5Z" />,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z" />,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    trash: <><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.4m-6.6 8 6.6 4.4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    filter: <><path d="M4 6h16M7 12h10m-7 6h4" /><circle cx="8" cy="6" r="1" /><circle cx="15" cy="12" r="1" /></>,
    chevron: <path d="m9 18 6-6-6-6" />
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.grid}</svg>;
}

function Button({ children, variant = "primary", className = "", ...props }) {
  return <button className={`button button--${variant} ${className}`} {...props}>{children}</button>;
}

function ProductCard({ product, onOpen, onAdd }) {
  return (
    <article className="product-card">
      <button className="product-card__image" onClick={() => onOpen(product.id)} aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </button>
      <div className="product-card__body">
        <button className="product-card__name" onClick={() => onOpen(product.id)}>{product.name}</button>
        <div className="rating"><Icon name="star" size={13} fill="#F5A623" /> {product.rating} <span>· {product.sold}+ sold</span></div>
        <strong className="product-card__price">{money(product.price)}</strong>
        {product.oldPrice && <span className="old-price">{money(product.oldPrice)}</span>}
        <Button variant="outline" className="add-small" onClick={() => onAdd(product)}> <Icon name="plus" size={15} /> Add</Button>
      </div>
    </article>
  );
}

function Header({ page, query, setQuery, cartCount, navigate, onSearch }) {
  const standalone = ["product", "cart", "checkout"].includes(page);
  const title = page === "shop" ? "Shop" : page === "profile" ? "My Profile" : page === "cart" ? "My Cart" : page === "checkout" ? "Checkout" : "";
  return (
    <header className="app-header">
      {standalone ? (
        <button className="icon-button" onClick={() => page === "checkout" ? navigate("/cart") : navigate("/")} aria-label="Go back"><Icon name="back" /></button>
      ) : <button className="brand" onClick={() => navigate("/")} aria-label="Go to home"><span className="brand-mark">t</span><span>tokopedia</span></button>}
      {page === "home" || page === "shop" || page === "product" ? (
        <form className="search-box" onSubmit={onSearch}>
          <Icon name="search" size={17} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." aria-label="Search products" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
        </form>
      ) : <div className="header-title">{title}</div>}
      <button className="icon-button cart-shortcut" onClick={() => navigate("/cart")} aria-label={`Cart, ${cartCount} items`}>
        <Icon name="cart" /><span className="count-badge">{cartCount}</span>
      </button>
    </header>
  );
}

function BottomNavigation({ page, navigate }) {
  const tabs = [{ id: "home", label: "Home", path: "/", icon: "home" }, { id: "shop", label: "Shop", path: "/shop", icon: "grid" }, { id: "profile", label: "Profile", path: "/profile", icon: "user" }];
  return <nav className="bottom-nav" aria-label="Main navigation">{tabs.map(tab => <button key={tab.id} className={page === tab.id ? "nav-item active" : "nav-item"} onClick={() => navigate(tab.path)}><Icon name={tab.icon} size={21} /><span>{tab.label}</span></button>)}</nav>;
}

function BottomAction({ page, total, onAdd, onBuy, onCheckout, onPay, disabled }) {
  if (page === "product") return <div className="bottom-action"><Button variant="outline" onClick={onAdd}>Add to Cart</Button><Button onClick={onBuy}>Buy Now</Button></div>;
  if (page === "cart") return <div className="bottom-action bottom-action--summary"><div><small>Total ({total.count} items)</small><strong>{money(total.amount)}</strong></div><Button onClick={onCheckout} disabled={disabled}>Checkout</Button></div>;
  if (page === "checkout") return <div className="bottom-action bottom-action--summary"><div><small>Total payment</small><strong>{money(total.amount)}</strong></div><Button onClick={onPay} disabled={disabled}>Place Order</Button></div>;
  return null;
}

function HomePage({ products, onOpen, onAdd, navigate }) {
  return <div className="page-stack">
    <section className="hero">
      <div className="hero-copy"><span className="eyebrow">TECHNOLOGY FOR EVERY DAY</span><h1>Find your next<br />favorite device.</h1><p>Explore smartphones, laptops, tablets and more.</p><Button onClick={() => navigate("/shop")}>Explore products <Icon name="chevron" size={16} /></Button></div>
      <div className="hero-art"><div className="hero-orbit" /><img src={PRODUCTS[0].image} alt="Featured smartphone" /></div>
    </section>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">DISCOVER</span><h2>Shop by category</h2></div><button className="text-link" onClick={() => navigate("/shop")}>View all</button></div>
      <div className="category-row">{CATEGORIES.slice(1).map((c,i) => <button key={c} className="category-tile" onClick={() => navigate("/shop", { category:c })}><span className={`category-symbol category-symbol--${i}`}>{["◉","▱","▣","◌","◷","⌁"][i]}</span><span>{c}</span></button>)}</div>
    </section>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">HANDPICKED</span><h2>Featured products</h2></div><button className="text-link" onClick={() => navigate("/shop")}>See all</button></div><div className="product-grid">{products.slice(0,4).map(p => <ProductCard key={p.id} product={p} onOpen={onOpen} onAdd={onAdd} />)}</div></section>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">TRENDING NOW</span><h2>Popular products</h2></div></div><div className="product-grid">{products.slice(2).map(p => <ProductCard key={p.id} product={p} onOpen={onOpen} onAdd={onAdd} />)}</div></section>
  </div>;
}

function ShopPage({ products, onOpen, onAdd, category, setCategory, sort, setSort }) {
  return <div className="page-stack">
    <div className="shop-intro"><span className="eyebrow">THE COLLECTION</span><h1>Shop all products</h1><p>Find the right device for the way you work and live.</p></div>
    <div className="filter-row"><div className="category-pills">{CATEGORIES.map(c => <button key={c} className={category === c ? "pill active" : "pill"} onClick={() => setCategory(c)}>{c}</button>)}</div><label className="sort-select"><Icon name="filter" size={16}/><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label></div>
    <p className="result-count">{products.length} products</p>
    {products.length ? <div className="product-grid">{products.map(p => <ProductCard key={p.id} product={p} onOpen={onOpen} onAdd={onAdd} />)}</div> : <div className="empty-state"><span>⌕</span><h3>No products found</h3><p>Try another category or search term.</p></div>}
  </div>;
}

function ProfilePage({ navigate }) {
  const menu = [{ icon:"▤", label:"My orders", detail:"Track your purchases" }, { icon:"♡", label:"Wishlist", detail:"Your saved products" }, { icon:"⌖", label:"Addresses", detail:"Manage delivery addresses" }, { icon:"▧", label:"Payment methods", detail:"Manage payment options" }, { icon:"?", label:"Help center", detail:"We're here to help" }];
  return <div className="page-stack"><div className="profile-card"><div className="avatar">G</div><div><h2>Guest Customer</h2><p>Sign in to manage your account</p></div><Button variant="outline" onClick={() => window.alert("Connect your authentication flow here.")}>Sign in</Button></div><section className="section-block"><div className="section-heading"><h2>My account</h2></div><div className="menu-list">{menu.map(item => <button key={item.label} className="menu-row" onClick={() => window.alert(`${item.label}: connect this feature to your account service.`)}><span className="menu-icon">{item.icon}</span><span className="menu-copy"><strong>{item.label}</strong><small>{item.detail}</small></span><Icon name="chevron" size={17}/></button>)}</div></section></div>;
}

function ProductDetailPage({ product, onAdd, navigate }) {
  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(false);
  if (!product) return <div className="empty-state"><h2>Product not found</h2><Button onClick={() => navigate("/shop")}>Back to shop</Button></div>;
  return <div className="page-stack product-detail">
    <div className="detail-gallery"><img src={product.image} alt={product.name}/><button className={saved ? "wishlist-button saved" : "wishlist-button"} onClick={() => setSaved(!saved)} aria-label="Toggle wishlist"><Icon name="heart" fill={saved ? "#e34d68" : "none"}/></button><span className="image-count">1 / 1</span></div>
    <div className="detail-info"><div className="detail-title-row"><div><span className="eyebrow">{product.category}</span><h1>{product.name}</h1></div><button className="share-button" onClick={() => navigator.clipboard?.writeText(window.location.href)} aria-label="Copy product link"><Icon name="share"/></button></div>
      <div className="rating detail-rating"><Icon name="star" size={15} fill="#F5A623"/> <strong>{product.rating}</strong><span>· {product.sold}+ sold</span></div>
      <div className="detail-price">{money(product.price)}{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div>
      <p className="detail-description">{product.description}</p>
    </div>
    <section className="detail-panel"><h3>Product information</h3><div className="info-row"><span>Category</span><strong>{product.category}</strong></div><div className="info-row"><span>Availability</span><strong className="in-stock">In stock</strong></div><div className="info-row"><span>Shipping</span><strong>Calculated at checkout</strong></div></section>
    <section className="detail-panel"><h3>Quantity</h3><div className="quantity-control"><button onClick={() => setQty(Math.max(1,qty-1))} aria-label="Decrease quantity"><Icon name="minus"/></button><strong>{qty}</strong><button onClick={() => setQty(qty+1)} aria-label="Increase quantity"><Icon name="plus"/></button></div></section>
    <div className="detail-panel"><h3>Description</h3><p className="muted-copy">{product.description} Product specifications and availability should be confirmed with the store before purchase.</p></div>
    <div className="mobile-qty-hint">Quantity selected: {qty}</div>
    <div className="desktop-inline-action"><Button variant="outline" onClick={() => onAdd(product,qty)}>Add to Cart</Button><Button onClick={() => navigate("/checkout")}>Buy Now</Button></div>
  </div>;
}

function CartPage({ cart, updateQty, removeItem, onOpen, navigate }) {
  const items = Object.values(cart);
  if (!items.length) return <div className="empty-state cart-empty"><div className="empty-cart-icon"><Icon name="cart" size={34}/></div><h2>Your cart is waiting</h2><p>Add something you love and it will appear here.</p><Button onClick={() => navigate("/shop")}>Explore products</Button></div>;
  return <div className="page-stack"><div className="cart-page-heading"><span className="eyebrow">YOUR SELECTION</span><h1>Shopping cart</h1><p>{items.reduce((n,x)=>n+x.qty,0)} items in your cart</p></div>{items.map(({product,qty})=><article className="cart-item" key={product.id}><button className="cart-item__image" onClick={()=>onOpen(product.id)}><img src={product.image} alt={product.name}/></button><div className="cart-item__details"><button className="cart-item__name" onClick={()=>onOpen(product.id)}>{product.name}</button><span className="muted-copy">{product.category}</span><strong>{money(product.price)}</strong><div className="cart-item__controls"><div className="quantity-control compact"><button onClick={()=>updateQty(product.id,qty-1)} aria-label="Decrease quantity"><Icon name="minus" size={15}/></button><strong>{qty}</strong><button onClick={()=>updateQty(product.id,qty+1)} aria-label="Increase quantity"><Icon name="plus" size={15}/></button></div><button className="remove-button" onClick={()=>removeItem(product.id)}><Icon name="trash" size={15}/> Remove</button></div></div></article>)}</div>;
}

function CheckoutPage({ cart, total, onPay }) {
  const [name,setName]=useState(""); const [phone,setPhone]=useState(""); const [address,setAddress]=useState(""); const [payment,setPayment]=useState("bank");
  const items=Object.values(cart);
  if (!items.length) return <div className="empty-state"><h2>Your cart is empty</h2><p>Add products before checkout.</p></div>;
  return <form id="checkout-form" className="page-stack checkout-form" onSubmit={e=>{e.preventDefault();onPay({name,phone,address,payment});}}>
    <div className="cart-page-heading"><span className="eyebrow">ALMOST THERE</span><h1>Checkout</h1><p>Review your details and complete your order.</p></div>
    <section className="form-panel"><h3>Delivery information</h3><label>Recipient name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name"/></label><label>Phone number<input required type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+62 812 3456 7890"/></label><label>Delivery address<textarea required value={address} onChange={e=>setAddress(e.target.value)} placeholder="Street, building, city, postal code" rows="3"/></label></section>
    <section className="form-panel"><h3>Payment method</h3>{[{id:"bank",label:"Bank transfer"},{id:"ewallet",label:"E-wallet"},{id:"card",label:"Credit / debit card"}].map(x=><label className="payment-option" key={x.id}><input type="radio" name="payment" value={x.id} checked={payment===x.id} onChange={()=>setPayment(x.id)}/><span>{x.label}</span></label>)}</section>
    <section className="form-panel"><h3>Order summary</h3>{items.map(({product,qty})=><div className="info-row" key={product.id}><span>{product.name} × {qty}</span><strong>{money(product.price*qty)}</strong></div>)}<div className="info-row"><span>Shipping</span><strong>Calculated separately</strong></div><div className="info-row total-row"><span>Subtotal</span><strong>{money(total.amount)}</strong></div></section>
    <p className="checkout-disclaimer">Demo checkout only. No payment is collected and no order is sent to a backend.</p>
  </form>;
}

const STYLES = `
:root{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#17221d;background:#f6f8f7;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px}button,input,textarea,select{font:inherit}button{cursor:pointer}.app-shell{min-height:100vh;display:flex;justify-content:center;background:#eef2ef}.app-frame{width:100%;max-width:500px;height:100vh;min-height:560px;background:#fff;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 0 40px #173a2510}.app-header{min-height:64px;display:flex;align-items:center;gap:12px;padding:10px 18px;background:#fff;border-bottom:1px solid #edf0ee;z-index:2}.brand{border:0;background:none;display:flex;align-items:center;gap:8px;color:#17221d;font-size:17px;font-weight:800;letter-spacing:-.6px;padding:0;white-space:nowrap}.brand-mark{display:grid;place-items:center;width:28px;height:28px;border-radius:9px;background:#16a36a;color:white;font-size:21px;font-weight:800}.search-box{height:40px;flex:1;min-width:0;display:flex;align-items:center;gap:8px;padding:0 11px;border:1px solid #e4e9e6;border-radius:11px;color:#84918a;background:#f8faf9}.search-box input{width:100%;min-width:0;border:0;outline:0;background:transparent;font-size:13px;color:#17221d}.search-box button{border:0;background:none;color:#748078;font-size:20px}.header-title{flex:1;font-weight:750;font-size:16px}.icon-button{width:36px;height:36px;display:grid;place-items:center;border:0;background:transparent;color:#25332b;position:relative;flex:none}.count-badge{position:absolute;right:-1px;top:0;min-width:16px;height:16px;border-radius:20px;padding:0 4px;background:#f36b43;color:white;font-size:10px;display:grid;place-items:center}.cart-shortcut{margin-left:auto}.main-layout,.standalone-layout{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden}.main-content,.standalone-content{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}.page-stack{padding:18px 18px 28px;display:flex;flex-direction:column;gap:24px}.hero{min-height:240px;border-radius:20px;background:#e8f5ed;overflow:hidden;display:flex;position:relative;padding:25px 20px}.hero-copy{position:relative;z-index:1;width:65%}.eyebrow{font-size:9px;letter-spacing:1.35px;font-weight:800;color:#16965f}.hero h1{font-size:27px;line-height:1.12;letter-spacing:-1.2px;margin:10px 0}.hero p,.shop-intro p,.cart-page-heading p{font-size:12px;line-height:1.6;color:#718078;margin:0 0 15px}.hero-art{position:absolute;right:-30px;bottom:-18px;width:52%;height:92%;display:grid;place-items:center}.hero-art img{width:85%;height:90%;object-fit:contain;transform:rotate(-13deg);filter:drop-shadow(0 15px 14px #183c2c35);position:relative;z-index:1}.hero-orbit{position:absolute;width:180px;height:180px;border:1px solid #c6e3d0;border-radius:50%;right:6px;top:20px}.button{min-height:42px;padding:0 16px;border:1px solid #14945c;border-radius:11px;background:#159b62;color:#fff;font-size:12px;font-weight:750;display:inline-flex;align-items:center;justify-content:center;gap:7px;transition:.18s}.button:hover{background:#107d4f}.button:disabled{opacity:.45;cursor:not-allowed}.button--outline{background:#fff;color:#148653;border-color:#b9ddc9}.button--outline:hover{background:#f0faf4}.button--quiet{background:#f3f6f4;color:#425148;border-color:transparent}.section-block{display:flex;flex-direction:column;gap:14px}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:10px}.section-heading h2,.form-panel h3,.detail-panel h3{font-size:17px;letter-spacing:-.45px;margin:4px 0 0}.text-link{border:0;background:none;color:#15945e;font-size:11px;font-weight:750;padding:5px}.category-row{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}.category-tile{display:flex;flex-direction:column;align-items:center;gap:7px;border:0;background:transparent;color:#445149;font-size:10px;font-weight:650;min-width:0;padding:0}.category-symbol{width:43px;height:43px;border-radius:14px;background:#eef7f1;color:#188a58;display:grid;place-items:center;font-size:22px}.category-symbol--1{background:#f2f1fb;color:#7163b5}.category-symbol--2{background:#fdf3e8;color:#c27d34}.category-symbol--3{background:#edf4fb;color:#4e83b7}.category-symbol--4{background:#fceff2;color:#be6b83}.category-symbol--5{background:#f1f3f2;color:#68766e}.product-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.product-card{border:1px solid #edf0ee;border-radius:14px;overflow:hidden;background:#fff;min-width:0}.product-card__image{height:142px;width:100%;border:0;background:#f6f8f7;position:relative;padding:10px;display:grid;place-items:center}.product-card__image img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply}.product-badge{position:absolute;left:8px;top:8px;background:#e5f5eb;color:#148451;border-radius:5px;padding:4px 6px;font-size:8px;font-weight:800}.product-card__body{padding:10px;display:flex;flex-direction:column;align-items:flex-start;gap:5px}.product-card__name,.cart-item__name{border:0;background:none;text-align:left;padding:0;color:#25332b;font-size:12px;font-weight:700;line-height:1.4}.rating{display:flex;align-items:center;gap:4px;font-size:10px;color:#8a6b27}.rating span{color:#8b968f}.product-card__price{font-size:12px;color:#1d2b22}.old-price{font-size:10px;color:#9aa39e;text-decoration:line-through}.add-small{min-height:30px;padding:0 9px;font-size:10px;margin-top:4px}.shop-intro h1,.cart-page-heading h1{font-size:25px;letter-spacing:-1px;margin:5px 0}.filter-row{display:flex;flex-direction:column;gap:12px}.category-pills{display:flex;gap:7px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}.pill{border:1px solid #e5ebe7;border-radius:30px;background:#fff;color:#65736a;padding:8px 12px;font-size:10px;white-space:nowrap}.pill.active{background:#e8f6ed;border-color:#a9d9bd;color:#148653;font-weight:750}.sort-select{align-self:flex-end;display:flex;align-items:center;gap:6px;color:#647169;font-size:11px}.sort-select select{border:0;background:transparent;color:#344239;font-size:11px;outline:0}.result-count{font-size:11px;color:#7b8980;margin:-7px 0}.empty-state{min-height:260px;padding:30px 15px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#65736a}.empty-state h2,.empty-state h3{color:#243229;margin:10px 0 4px}.empty-state p{font-size:12px;line-height:1.5;margin:0 0 16px}.empty-state>span{font-size:44px;color:#9ab8a5}.profile-card{padding:17px;border:1px solid #eaf0ec;border-radius:15px;display:flex;align-items:center;gap:12px}.avatar{width:46px;height:46px;display:grid;place-items:center;border-radius:50%;background:#e3f4e9;color:#148653;font-size:20px;font-weight:800}.profile-card>div:nth-child(2){flex:1}.profile-card h2{font-size:13px;margin:0 0 4px}.profile-card p{font-size:10px;color:#829087;margin:0}.profile-card .button{min-height:34px;padding:0 10px;font-size:10px}.menu-list{border:1px solid #edf0ee;border-radius:13px;overflow:hidden}.menu-row{width:100%;display:flex;align-items:center;gap:12px;padding:13px;border:0;border-bottom:1px solid #edf0ee;background:white;text-align:left;color:#67746c}.menu-row:last-child{border-bottom:0}.menu-icon{width:30px;height:30px;border-radius:9px;background:#f0f7f2;display:grid;place-items:center;color:#188a58;font-size:16px}.menu-copy{flex:1;display:flex;flex-direction:column;gap:3px}.menu-copy strong{font-size:11px;color:#2c3930}.menu-copy small{font-size:9px;color:#909a94}.bottom-nav{min-height:66px;display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #edf0ee;background:#fff;padding-bottom:env(safe-area-inset-bottom);flex:none}.nav-item{border:0;background:transparent;color:#9aa49e;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:9px;font-weight:650}.nav-item.active{color:#15945e}.bottom-action{min-height:68px;display:flex;align-items:center;gap:10px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #edf0ee;background:#fff;flex:none}.bottom-action>.button{flex:1}.bottom-action--summary{justify-content:space-between}.bottom-action--summary>div{display:flex;flex-direction:column;gap:4px}.bottom-action--summary small{font-size:9px;color:#7f8b83}.bottom-action--summary strong{font-size:14px}.bottom-action--summary>.button{flex:none;min-width:145px}.detail-gallery{height:280px;border-radius:17px;background:#f6f8f7;position:relative;display:grid;place-items:center;padding:20px}.detail-gallery img{height:100%;width:100%;object-fit:contain;mix-blend-mode:multiply}.wishlist-button,.share-button{width:36px;height:36px;border:1px solid #e8eeea;border-radius:50%;background:#fff;color:#617067;display:grid;place-items:center}.wishlist-button{position:absolute;right:13px;top:13px}.wishlist-button.saved{color:#e34d68}.image-count{position:absolute;right:13px;bottom:12px;padding:5px 8px;border-radius:20px;background:#ffffffd9;color:#66736b;font-size:9px}.detail-info{display:flex;flex-direction:column;gap:8px}.detail-title-row{display:flex;align-items:center;justify-content:space-between}.detail-title-row h1{font-size:23px;letter-spacing:-.8px;margin:4px 0}.detail-rating{color:#c18b25}.detail-price{font-size:21px;font-weight:800}.detail-price del{font-size:12px;color:#9aa39e;font-weight:500;margin-left:8px}.detail-description,.muted-copy{font-size:11px;line-height:1.65;color:#77847c;margin:0}.detail-panel,.form-panel{border:1px solid #eaf0ec;border-radius:13px;padding:15px;display:flex;flex-direction:column;gap:12px}.detail-panel h3,.form-panel h3{font-size:13px;margin:0 0 2px}.info-row{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;font-size:10px;color:#829087}.info-row strong{color:#344239;text-align:right;font-size:10px}.in-stock{color:#15945e!important}.quantity-control{height:38px;width:max-content;display:flex;align-items:center;border:1px solid #e6ece8;border-radius:9px;overflow:hidden}.quantity-control button{width:36px;height:100%;border:0;background:#f7faf8;color:#4d5a51;display:grid;place-items:center}.quantity-control strong{min-width:38px;text-align:center;font-size:12px}.quantity-control.compact{height:29px}.quantity-control.compact button{width:29px}.quantity-control.compact strong{min-width:28px;font-size:10px}.desktop-inline-action{display:none}.mobile-qty-hint{font-size:10px;color:#859188}.cart-page-heading{display:flex;flex-direction:column;gap:4px}.cart-item{display:flex;gap:12px;padding-bottom:15px;border-bottom:1px solid #edf0ee}.cart-item__image{width:100px;height:100px;flex:none;border:0;border-radius:11px;background:#f6f8f7;padding:8px}.cart-item__image img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply}.cart-item__details{min-width:0;flex:1;display:flex;flex-direction:column;align-items:flex-start;gap:6px}.cart-item__details>strong{font-size:12px}.cart-item__controls{width:100%;display:flex;align-items:center;justify-content:space-between;margin-top:auto}.remove-button{border:0;background:none;color:#a16d6d;font-size:9px;display:flex;align-items:center;gap:4px}.empty-cart-icon{width:70px;height:70px;border-radius:50%;background:#edf7f0;color:#168b57;display:grid;place-items:center}.checkout-form label:not(.payment-option){display:flex;flex-direction:column;gap:6px;font-size:10px;font-weight:700;color:#59675e}.checkout-form input:not([type=radio]),.checkout-form textarea{width:100%;border:1px solid #e2e9e4;border-radius:9px;padding:11px;font-size:11px;outline-color:#159b62;resize:vertical}.payment-option{display:flex;align-items:center;gap:9px;font-size:11px;color:#46544b}.payment-option input{accent-color:#159b62}.total-row{padding-top:10px;border-top:1px solid #edf0ee}.total-row strong{font-size:13px}.checkout-disclaimer{font-size:9px;line-height:1.5;color:#8b958e;margin:0}.standalone-layout .page-stack{padding-bottom:22px}
@media(min-width:700px){.app-shell{padding:20px 0}.app-frame{height:calc(100vh - 40px);min-height:650px;border-radius:20px}.page-stack{padding:22px 22px 30px}.hero{min-height:260px}.product-card__image{height:165px}.desktop-inline-action{display:flex;gap:10px}.desktop-inline-action .button{flex:1}.mobile-qty-hint{display:none}.bottom-action{display:none}.standalone-layout:has(.product-detail) .bottom-action{display:none}}
@media(max-width:360px){.app-header{padding:9px 12px;gap:8px}.brand{font-size:15px}.page-stack{padding-left:13px;padding-right:13px}.hero h1{font-size:23px}.category-row{gap:4px}.category-symbol{width:38px;height:38px}.category-tile{font-size:9px}.product-grid{gap:8px}}
`;

export default function App() {
  const [route, setRoute] = useState(() => window.location.pathname || "/");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState({});
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [checkoutData, setCheckoutData] = useState(null);

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname || "/");
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (path, options = {}) => {
    if (options.category) setCategory(options.category);
    window.history.pushState({}, "", path);
    setRoute(path);
    setQuery("");
    setCheckoutData(null);
    window.scrollTo?.(0, 0);
  };

  const productId = route.match(/^\/product\/([^/]+)/)?.[1];
  const page = route === "/shop" ? "shop" : route === "/profile" ? "profile" : route === "/cart" ? "cart" : route === "/checkout" ? "checkout" : productId ? "product" : "home";
  const selectedProduct = PRODUCTS.find(p => p.id === productId);
  const cartCount = Object.values(cart).reduce((sum,item)=>sum+item.qty,0);
  const total = useMemo(() => {
    const entries=Object.values(cart);
    return {count:entries.reduce((n,x)=>n+x.qty,0),amount:entries.reduce((n,x)=>n+x.product.price*x.qty,0)};
  },[cart]);
  const visibleProducts = useMemo(() => {
    let list=PRODUCTS.filter(p=>(category==="All"||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase()));
    if(sort==="price-asc") list=[...list].sort((a,b)=>a.price-b.price);
    if(sort==="price-desc") list=[...list].sort((a,b)=>b.price-a.price);
    return list;
  },[category,query,sort]);

  const addToCart = (product, qty=1) => {
    setCart(prev=>({...prev,[product.id]:{product,qty:(prev[product.id]?.qty||0)+qty}}));
  };
  const updateQty = (id,qty) => setCart(prev => {
    if(qty<=0){const next={...prev};delete next[id];return next;}
    return {...prev,[id]:{...prev[id],qty}};
  });
  const removeItem = id => setCart(prev=>{const next={...prev};delete next[id];return next;});
  const searchSubmit = e => {e.preventDefault();if(route!=="/shop")navigate("/shop");};

  const onPay = data => {
    setCheckoutData(data);
    window.alert("Checkout details validated in this demo. Connect your order and payment backend to submit a real order.");
  };

  const renderPage = () => {
    if(page==="home") return <HomePage products={visibleProducts} onOpen={id=>navigate(`/product/${id}`)} onAdd={addToCart} navigate={navigate}/>;
    if(page==="shop") return <ShopPage products={visibleProducts} onOpen={id=>navigate(`/product/${id}`)} onAdd={addToCart} category={category} setCategory={setCategory} sort={sort} setSort={setSort}/>;
    if(page==="profile") return <ProfilePage navigate={navigate}/>;
    if(page==="product") return <ProductDetailPage key={productId} product={selectedProduct} onAdd={addToCart} navigate={navigate}/>;
    if(page==="cart") return <CartPage cart={cart} updateQty={updateQty} removeItem={removeItem} onOpen={id=>navigate(`/product/${id}`)} navigate={navigate} />;
    return <CheckoutPage cart={cart} total={total} onPay={onPay}/>;
  };

  const standalone = ["product","cart","checkout"].includes(page);
  return <>
    <style>{STYLES}</style>
    <div className="app-shell">
      <div className="app-frame">
        <Header page={page} query={query} setQuery={setQuery} cartCount={cartCount} navigate={navigate} onSearch={searchSubmit}/>
        {standalone ? (
          <div className="standalone-layout">
            <main className="standalone-content" key={route}>{renderPage()}</main>
            <BottomAction page={page} total={total} onAdd={()=>selectedProduct&&addToCart(selectedProduct)} onBuy={()=>{if(selectedProduct)addToCart(selectedProduct);navigate("/checkout");}} onCheckout={()=>navigate("/checkout")} onPay={()=>document.getElementById("checkout-form")?.requestSubmit()} disabled={page==="cart"&&!total.count}/>
          </div>
        ) : (
          <div className="main-layout">
            <main className="main-content" key={route}>{renderPage()}</main>
            <BottomNavigation page={page} navigate={navigate}/>
          </div>
        )}
      </div>
    </div>
  </>;
}
