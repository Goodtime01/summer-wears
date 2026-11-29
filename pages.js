(function () {
  const { CONFIG, CATEGORIES, PRODUCTS, LOOKBOOK, TESTIMONIALS, FALLBACK_IMG } = window.SW_DATA;

  window.SW.productCard = function (p) {
    const wished = this.state.wishlist.includes(p.id);
    const waText = `Hello Summer Wears, I'd like to order: ${p.name} (${this.formatNGN(p.price)}).`;
    return `
      <article class="card">
        <div class="card-media">
          <a href="#/product/${this.esc(p.id)}" data-action="nav" data-route="product" data-id="${this.esc(p.id)}">
            <img src="${this.esc(p.images[0])}" alt="${this.esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
          </a>
          ${p.tag ? `<span class="card-tag">${this.esc(p.tag)}</span>` : ""}
          <button type="button" class="wish-btn ${wished ? "active" : ""}" data-action="toggle-wish" data-id="${this.esc(p.id)}" aria-label="Save ${this.esc(p.name)}">${wished ? "♥" : "♡"}</button>
          <button type="button" class="qv-trigger" data-action="quick-view" data-id="${this.esc(p.id)}">Quick View</button>
        </div>
        <div class="card-body">
          <span class="small muted">${this.esc(p.category)} · ${this.esc(p.gender)}</span>
          <h3 class="card-title"><a href="#/product/${this.esc(p.id)}" data-action="nav" data-route="product" data-id="${this.esc(p.id)}">${this.esc(p.name)}</a></h3>
          <div class="swatch-row" aria-label="Available colors">
            ${(p.swatches || []).map((hex) => `<span class="swatch-dot" style="background:${this.esc(hex)}"></span>`).join("")}
            <span class="small muted" style="font-size:0.72rem">${this.esc(p.colors[0])}</span>
          </div>
          <div class="card-price">${this.formatNGN(p.price)}</div>
          <div class="card-actions">
            <button type="button" class="btn btn-cta" data-action="quick-add" data-id="${this.esc(p.id)}">Add to Bag</button>
            <a class="btn btn-wa" href="${this.waLink(waText)}" target="_blank" rel="noopener noreferrer" aria-label="Order ${this.esc(p.name)} on WhatsApp">WA</a>
          </div>
        </div>
      </article>
    `;
  };

  window.SW.renderHomeShowcase = function () {
    const cats = ["All", "Dresses", "Unisex Sets", "Jewelry", "Bags", "Accessories", "Shoes"];
    const active = this.state.homeCategory;
    const list = active === "All" ? PRODUCTS.slice(0, 8) : PRODUCTS.filter((p) => p.category === active);
    return `
      <div class="tab-strip" role="tablist" aria-label="Filter collection by category">
        ${cats.map((c) => `<button type="button" role="tab" aria-selected="${active===c}" class="tab-pill ${active===c?"active":""}" data-action="home-cat" data-cat="${this.esc(c)}">${this.esc(c)}</button>`).join("")}
      </div>
      <div class="grid-4">${list.map((p) => this.productCard(p)).join("")}</div>
    `;
  };

  window.SW.renderHome = function () {
    const u = this.state.user;
    const heroImg = "https://images.unsplash.com/photo-1794905797536-07177d90b94c?auto=format&fit=crop&w=1400&q=80";
    return `
      <section class="hero-banner">
        <img src="${heroImg}" alt="Summer Wears 2026 Luxury Editorial" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
        <div class="hero-scrim"></div>
        <div class="container hero-content">
          <span class="eyebrow">Lagos · Abuja · Worldwide — Drop 2026</span>
          <h1 class="display-title">${this.esc(CONFIG.tagline)}</h1>
          <p style="opacity:0.9;margin:0.5rem 0 0">Sculpted dresses, unisex resort tailoring, 18K gold-vermeil jewelry, and artisanal carryalls priced transparently in Naira (₦).</p>
          <div class="hero-actions">
            <a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Shop All 16 Pieces</a>
            <button type="button" class="btn btn-light" data-action="open-signin">${u ? `VIP: ${this.esc(u.name || u.email)}` : "Sign In for Updates"}</button>
          </div>
        </div>
      </section>

      <div class="ticker-wrap" aria-hidden="true">
        <div class="ticker-track">
          <span>Complimentary Delivery Over ₦150,000</span><span>✦</span>
          <span>Clothes · Jewelry · Bags · Accessories · Shoes</span><span>✦</span>
          <span>Unisex Sizing XS–XXL</span><span>✦</span>
          <span>Instant WhatsApp Concierge: ${this.esc(CONFIG.whatsappDisplay)}</span><span>✦</span>
          <span>Complimentary Delivery Over ₦150,000</span><span>✦</span>
          <span>Clothes · Jewelry · Bags · Accessories · Shoes</span>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div><span class="eyebrow">Interactive Boutique</span><h2 class="section-title">Explore Pieces &amp; Prices</h2></div>
            <a href="#/shop" class="btn" data-action="nav" data-route="shop">Full Filter Grid →</a>
          </div>
          <div id="home-catalog-wrap">${this.renderHomeShowcase()}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head"><div><span class="eyebrow">Departments</span><h2 class="section-title">Curated Worlds</h2></div></div>
          <div class="grid-3">
            ${CATEGORIES.map((c) => `
              <a href="#/shop" class="cat-card" data-action="nav" data-route="shop" data-cat="${this.esc(c.name)}">
                <img src="${this.esc(c.img)}" alt="${this.esc(c.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
                <span>${this.esc(c.name)}</span>
              </a>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="vip-card">
            ${u ? `
              <span class="eyebrow">Active Summer Wears Member</span>
              <h2 class="section-title">Welcome, ${this.esc(u.name || u.email)}</h2>
              <p style="opacity:0.85">Update alerts active for <strong>${this.esc(u.email)}</strong> (${this.esc(u.pref)}). Enjoy 10% off at checkout with code <strong>SUMMER10</strong>.</p>
              <div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;margin-top:1rem">
                <a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Shop New Arrivals</a>
                <button type="button" class="btn btn-light" data-action="signout">Sign Out</button>
              </div>
            ` : `
              <span class="eyebrow">Summer Wears Insider Access</span>
              <h2 class="section-title">Sign In With Your Email for Updates</h2>
              <p style="opacity:0.85;max-width:540px;margin:0 auto 1.2rem">Get notified first on restocks, private Lagos trunk shows, new jewelry capsules, and unlock code <strong>SUMMER10</strong>.</p>
              <form id="home-signin-form" class="search-form" style="max-width:640px;margin:0 auto;justify-content:center">
                <input id="home-signin-name" type="text" placeholder="Your name (optional)" />
                <input id="home-signin-email" type="email" required placeholder="Enter your email address" />
                <button type="submit" class="btn btn-cta">Sign In &amp; Get Updates</button>
              </form>
            `}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head"><div><span class="eyebrow">Client Notes</span><h2 class="section-title">Worn Around The World</h2></div></div>
          <div class="grid-3">
            ${TESTIMONIALS.map((t) => `<blockquote class="summary-box" style="margin:0"><p>“${this.esc(t.quote)}”</p><footer class="small muted">— ${this.esc(t.name)}</footer></blockquote>`).join("")}
          </div>
        </div>
      </section>
    `;
  };

  window.SW.getFilteredProducts = function () {
    const f = this.state.filters;
    const q = f.query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (f.wishOnly && !this.state.wishlist.includes(p.id)) return false;
      if (f.category !== "All" && p.category !== f.category) return false;
      if (f.size !== "All" && !p.sizes.includes(f.size)) return false;
      if (f.gender === "Women" && !["Women","Unisex"].includes(p.gender)) return false;
      if (f.gender === "Men" && !["Men","Unisex"].includes(p.gender)) return false;
      if (f.gender === "Unisex" && p.gender !== "Unisex") return false;
      if (f.price === "under35" && p.price >= 35000) return false;
      if (f.price === "35to65" && (p.price < 35000 || p.price > 65000)) return false;
      if (f.price === "over65" && p.price <= 65000) return false;
      if (q && !`${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (f.sort === "low") list = list.slice().sort((a, b) => a.price - b.price);
    if (f.sort === "high") list = list.slice().sort((a, b) => b.price - a.price);
    return list;
  };

  window.SW.renderShopGrid = function () {
    const items = this.getFilteredProducts();
    if (!items.length) return `<div class="summary-box" style="text-align:center"><p>No pieces match your filter.</p><button type="button" class="btn" data-action="reset-filters">Reset Filters</button></div>`;
    return `<p class="small muted" style="margin-bottom:1rem">Showing ${items.length} of ${PRODUCTS.length} pieces</p><div class="grid-4">${items.map((p) => this.productCard(p)).join("")}</div>`;
  };

  window.SW.renderShop = function () {
    const f = this.state.filters;
    const cats = ["All", "Dresses", "Unisex Sets", "Jewelry", "Bags", "Accessories", "Shoes"];
    const sizes = ["All", "XS", "S", "M", "L", "XL", "XXL", "One Size"];
    return `
      <section class="section">
        <div class="container">
          <div class="section-head">
            <div><span class="eyebrow">Archive &amp; Capsule</span><h1 class="section-title">${f.wishOnly ? "Saved Wishlist" : "Shop Collection"}</h1></div>
            <button type="button" class="btn" data-action="reset-filters">Reset Filters</button>
          </div>
          <div class="filter-bar">
            <div class="field"><label for="shop-search">Search</label><input id="shop-search" type="search" value="${this.esc(f.query)}" placeholder="Search..." /></div>
            <div class="field"><label for="filter-cat">Category</label><select id="filter-cat">${cats.map((c) => `<option value="${this.esc(c)}" ${f.category===c?"selected":""}>${this.esc(c)}</option>`).join("")}</select></div>
            <div class="field"><label for="filter-price">Price (₦)</label><select id="filter-price">
              <option value="all" ${f.price==="all"?"selected":""}>All Prices</option>
              <option value="under35" ${f.price==="under35"?"selected":""}>Under ₦35,000</option>
              <option value="35to65" ${f.price==="35to65"?"selected":""}>₦35,000 – ₦65,000</option>
              <option value="over65" ${f.price==="over65"?"selected":""}>Over ₦65,000</option>
            </select></div>
            <div class="field"><label for="filter-size">Size</label><select id="filter-size">${sizes.map((s) => `<option value="${this.esc(s)}" ${f.size===s?"selected":""}>${this.esc(s)}</option>`).join("")}</select></div>
            <div class="field"><label for="filter-gender">Audience</label><select id="filter-gender">
              <option value="All" ${f.gender==="All"?"selected":""}>All Genders</option>
              <option value="Unisex" ${f.gender==="Unisex"?"selected":""}>Unisex Only</option>
              <option value="Women" ${f.gender==="Women"?"selected":""}>Women + Unisex</option>
              <option value="Men" ${f.gender==="Men"?"selected":""}>Men + Unisex</option>
            </select></div>
            <div class="field"><label for="filter-sort">Sort</label><select id="filter-sort">
              <option value="featured" ${f.sort==="featured"?"selected":""}>Featured</option>
              <option value="low" ${f.sort==="low"?"selected":""}>Price: Low to High</option>
              <option value="high" ${f.sort==="high"?"selected":""}>Price: High to Low</option>
            </select></div>
          </div>
          <div id="shop-grid-wrap">${this.renderShopGrid()}</div>
        </div>
      </section>
    `;
  };

  window.SW.renderProduct = function () {
    const p = this.getProduct(this.state.productId);
    const pdp = this.state.pdp;
    const activeSize = p.sizes.includes(pdp.size) ? pdp.size : p.sizes[0];
    const activeColor = p.colors.includes(pdp.color) ? pdp.color : p.colors[0];
    const imgIdx = pdp.imgIndex < p.images.length ? pdp.imgIndex : 0;
    const wished = this.state.wishlist.includes(p.id);
    const waMsg = `Hello Summer Wears, I want to order: ${p.name} | Size: ${activeSize} | Color: ${activeColor} | Qty: ${pdp.qty} (${this.formatNGN(p.price * pdp.qty)}).`;
    const related = PRODUCTS.filter((x) => x.id !== p.id && (x.category === p.category || x.bestseller)).slice(0, 4);

    return `
      <section class="section">
        <div class="container">
          <p class="small muted" style="margin-bottom:1.2rem"><a href="#/shop" data-action="nav" data-route="shop">← Back to Shop</a></p>
          <div class="pdp-grid">
            <div>
              <div class="pdp-main-img"><img src="${this.esc(p.images[imgIdx])}" alt="${this.esc(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /></div>
              <div class="pdp-thumbs">
                ${p.images.map((im, i) => `<button type="button" class="pdp-thumb ${i===imgIdx?"active":""}" data-action="pdp-thumb" data-index="${i}"><img src="${this.esc(im)}" alt="${this.esc(p.name)} view ${i+1}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /></button>`).join("")}
              </div>
            </div>
            <div>
              <span class="eyebrow">${this.esc(p.category)} · ${this.esc(p.gender)}</span>
              <h1 class="section-title">${this.esc(p.name)}</h1>
              <p style="font-size:1.35rem;font-weight:600;margin:0.5rem 0 1rem">${this.formatNGN(p.price)}</p>
              <p class="muted">${this.esc(p.desc)}</p>
              <p class="small"><strong>Size:</strong> ${this.esc(activeSize)}</p>
              <div class="chip-row">${p.sizes.map((s) => `<button type="button" class="chip ${s===activeSize?"active":""}" data-action="pdp-size" data-val="${this.esc(s)}">${this.esc(s)}</button>`).join("")}</div>
              <p class="small"><strong>Color:</strong> ${this.esc(activeColor)}</p>
              <div class="chip-row">${p.colors.map((c) => `<button type="button" class="chip ${c===activeColor?"active":""}" data-action="pdp-color" data-val="${this.esc(c)}">${this.esc(c)}</button>`).join("")}</div>
              <div style="display:flex;align-items:center;gap:1rem;margin:1rem 0 1.4rem">
                <div class="qty-box"><button type="button" data-action="pdp-qty" data-delta="-1">−</button><span>${pdp.qty}</span><button type="button" data-action="pdp-qty" data-delta="1">+</button></div>
                <button type="button" class="btn" data-action="toggle-wish" data-id="${this.esc(p.id)}">${wished ? "♥ Saved" : "♡ Wishlist"}</button>
              </div>
              <div style="display:grid;gap:0.75rem">
                <button type="button" class="btn btn-cta" data-action="pdp-add" data-id="${this.esc(p.id)}">Add to Bag — ${this.formatNGN(p.price * pdp.qty)}</button>
                <a class="btn btn-wa" href="${this.waLink(waMsg)}" target="_blank" rel="noopener noreferrer">Buy Instantly on WhatsApp</a>
              </div>
            </div>
          </div>
          <div style="margin-top:3.5rem"><span class="eyebrow">Complete The Look</span><h2 class="section-title">Related Pieces</h2><div class="grid-4" style="margin-top:1.2rem">${related.map((r) => this.productCard(r)).join("")}</div></div>
        </div>
      </section>
    `;
  };

  window.SW.renderAbout = function () {
    return `
      <section class="section">
        <div class="container grid-2" style="align-items:center">
          <div>
            <span class="eyebrow">Our Story</span>
            <h1 class="display-title">Born in Lagos. Made for Perpetual Sun.</h1>
            <p class="muted">Summer Wears crafts seasonless luxury pieces that honor West African warmth while speaking the crisp editorial language of global ateliers.</p>
            <a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop" style="margin-top:1rem">Explore Collection</a>
          </div>
          <div class="pdp-main-img"><img src="https://images.unsplash.com/photo-1776633734216-26b0dbcf61d1?auto=format&fit=crop&w=1000&q=80" alt="Summer Wears Atelier" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /></div>
        </div>
      </section>
    `;
  };

  window.SW.renderLookbook = function () {
    return `
      <section class="section">
        <div class="container">
          <div class="section-head"><div><span class="eyebrow">Editorial Archive</span><h1 class="display-title">Summer 2026 Lookbook</h1></div><a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Shop Full Drop</a></div>
          <div class="grid-3">${LOOKBOOK.map((l) => `<article class="card"><div class="card-media"><img src="${this.esc(l.img)}" alt="${this.esc(l.title)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /></div><div class="card-body"><h2 class="card-title">${this.esc(l.title)}</h2><p class="small muted">${this.esc(l.note)}</p><a href="#/product/${this.esc(l.productId)}" class="btn btn-gold" data-action="nav" data-route="product" data-id="${this.esc(l.productId)}">Shop This Look</a></div></article>`).join("")}</div>
        </div>
      </section>
    `;
  };

  window.SW.renderDrawer = function () {
    const body = document.getElementById("drawer-body");
    if (!body) return;
    if (!this.state.cart.length) {
      body.innerHTML = `<p class="muted">Your shopping bag is currently empty.</p><a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Start Shopping</a>`;
      return;
    }
    const t = this.getTotals();
    body.innerHTML = `
      <div class="small">${t.freeRemaining === 0 ? "✓ Unlocked <strong>FREE Nationwide Delivery</strong>!" : `Add <strong>${this.formatNGN(t.freeRemaining)}</strong> more for FREE delivery`}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${t.freePct}%"></div></div>
      ${this.state.cart.map((item, i) => {
        const p = this.getProduct(item.id);
        return `<div class="cart-item"><img src="${this.esc(p.images[0])}" alt="${this.esc(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /><div><div style="font-weight:600">${this.esc(p.name)}</div><div class="small muted">${this.esc(item.size)} · ${this.esc(item.color)}</div><div class="small">${this.formatNGN(p.price * item.qty)}</div></div><div class="qty-box"><button type="button" data-action="cart-qty" data-index="${i}" data-delta="-1">−</button><span>${item.qty}</span><button type="button" data-action="cart-qty" data-index="${i}" data-delta="1">+</button></div></div>`;
      }).join("")}
      <div class="summary-row summary-total"><span>Subtotal</span><span>${this.formatNGN(t.subtotal)}</span></div>
      <div style="display:grid;gap:0.6rem;margin-top:1rem"><a href="#/checkout" class="btn btn-cta" data-action="nav" data-route="checkout">Proceed to Checkout</a><a href="#/cart" class="btn" data-action="nav" data-route="cart">View Full Bag &amp; Promo</a></div>
    `;
  };
})();