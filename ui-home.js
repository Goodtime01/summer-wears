(function () {
  const { CONFIG, CAT_TABS, LOOKBOOK, TESTIMONIALS } = window.SW_SITE;
  const { PRODUCTS, FALLBACK_IMG } = window.SW_ITEMS;

  window.SW.productCard = function (p) {
    const wished = this.state.wishlist.includes(p.id);
    const waText = `Hello Summer Wears, I want to order: ${p.name} (${this.formatNGN(p.price)}).`;
    return `
      <article class="card">
        <div class="card-media">
          <a href="#/product/${this.esc(p.id)}" data-action="nav" data-route="product" data-id="${this.esc(p.id)}">
            <img class="img-main" src="${this.esc(p.images[0])}" alt="${this.esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
            ${p.images[1] ? `<img class="img-alt" src="${this.esc(p.images[1])}" alt="" loading="lazy" onerror="this.style.display='none'" />` : ""}
          </a>
          <button type="button" class="qv-btn" data-action="quick-view" data-id="${this.esc(p.id)}">Quick View</button>
          <button type="button" class="wish-btn ${wished ? "active" : ""}" data-action="toggle-wish" data-id="${this.esc(p.id)}" aria-label="Wishlist">${wished ? "♥" : "♡"}</button>
        </div>
        <div class="card-body">
          <span class="small muted">${this.esc(p.category)} · ${this.esc(p.gender)}</span>
          <h3 class="card-title"><a href="#/product/${this.esc(p.id)}" data-action="nav" data-route="product" data-id="${this.esc(p.id)}">${this.esc(p.name)}</a></h3>
          <div class="card-price">${this.formatNGN(p.price)}</div>
          <div class="card-actions">
            <button type="button" class="btn btn-cta" data-action="quick-add" data-id="${this.esc(p.id)}">Add to Bag</button>
            <a class="btn btn-wa" href="${this.waLink(waText)}" target="_blank" rel="noopener noreferrer">WA</a>
          </div>
        </div>
      </article>
    `;
  };

  window.SW.renderHomeShowcase = function () {
    const c = this.state.homeCat;
    const list = c === "All" ? PRODUCTS.slice(0, 8) : PRODUCTS.filter((p) => p.category === c);
    return `<div class="grid-4">${list.map((p) => this.productCard(p)).join("")}</div>`;
  };

  window.SW.renderHome = function () {
    const heroImg = "https://images.unsplash.com/photo-1794905797536-07177d90b94c?auto=format&fit=crop&w=1400&q=80";
    const u = this.state.user;
    return `
      <section class="section" style="padding-top:1.5rem">
        <div class="container hero-banner">
          <img src="${heroImg}" alt="Summer Wears 2026 Editorial" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
          <div class="hero-overlay">
            <span class="eyebrow">Summer 2026 Capsule · Lagos</span>
            <h1 class="display-title">${this.esc(CONFIG.tagline)}</h1>
            <p style="opacity:0.9;margin:0.4rem 0 1.1rem">Dresses, Unisex Sets, 18K Gold Jewelry, Handbags &amp; Resort Footwear.</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.7rem">
              <a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Shop All 16 Pieces</a>
              <button type="button" class="btn btn-gold" style="color:#fff" data-action="toggle-signin">${u ? `VIP Signed In (${this.esc(u.name)})` : "Sign In for Updates"}</button>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div><span class="eyebrow">Interactive Showcase</span><h2 class="section-title">Explore Pieces &amp; Prices (₦)</h2></div>
            <a href="#/shop" class="btn" data-action="nav" data-route="shop">Full Filter Shop</a>
          </div>
          <div class="pill-tabs" role="tablist">
            ${CAT_TABS.map((t) => `<button type="button" class="tab-pill ${this.state.homeCat===t?"active":""}" data-action="home-cat" data-cat="${this.esc(t)}">${this.esc(t)}</button>`).join("")}
          </div>
          <div id="home-showcase-grid">${this.renderHomeShowcase()}</div>
        </div>
      </section>

      <section class="section">
        <div class="container summary-box" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.2rem;border-color:var(--gold)">
          <div>
            <span class="eyebrow">Client VIP Club</span>
            <h2 class="section-title">${u ? `Welcome Back, ${this.esc(u.name)}` : "Sign In With Your Email for Updates"}</h2>
            <p class="muted small" style="margin:0">${u ? `Subscribed: ${this.esc(u.email)} (${this.esc(u.prefs)})` : "Get instant alerts on new drops, restocks & private code SUMMER10."}</p>
          </div>
          <button type="button" class="btn btn-cta" data-action="toggle-signin">${u ? "Manage Account" : "Sign In / Join VIP"}</button>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head"><div><span class="eyebrow">Verified Clients</span><h2 class="section-title">Client Notes</h2></div><a href="#/lookbook" class="btn" data-action="nav" data-route="lookbook">Lookbook 2026</a></div>
          <div class="grid-3">${TESTIMONIALS.map((t) => `<blockquote class="summary-box" style="margin:0"><p>“${this.esc(t.quote)}”</p><footer class="small muted">— ${this.esc(t.name)}</footer></blockquote>`).join("")}</div>
        </div>
      </section>
    `;
  };

  window.SW.renderLookbook = function () {
    return `
      <section class="section"><div class="container">
        <div class="section-head"><div><span class="eyebrow">Editorial 2026</span><h1 class="display-title">Summer Lookbook</h1></div><a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Shop Collection</a></div>
        <div class="grid-3">${LOOKBOOK.map((l) => `
          <article class="card">
            <div class="card-media"><img src="${this.esc(l.img)}" alt="${this.esc(l.title)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /></div>
            <div class="card-body"><h2 class="card-title">${this.esc(l.title)}</h2><p class="small muted">${this.esc(l.note)}</p><a href="#/product/${this.esc(l.productId)}" class="btn btn-gold" data-action="nav" data-route="product" data-id="${this.esc(l.productId)}">Shop This Look</a></div>
          </article>`).join("")}
        </div>
      </div></section>
    `;
  };

  window.SW.renderAbout = function () {
    return `
      <section class="section"><div class="container grid-2" style="align-items:center">
        <div>
          <span class="eyebrow">The Maison</span><h1 class="display-title">Born in Lagos. Crafted for Every Season.</h1>
          <p class="muted">Summer Wears blends breathable organic linen, sculpted satin, and 18K gold-vermeil accents into seasonless unisex luxury.</p>
          <a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Explore All Pieces</a>
        </div>
        <div class="pdp-main-img"><img src="https://images.unsplash.com/photo-1776633734216-26b0dbcf61d1?auto=format&fit=crop&w=900&q=80" alt="Summer Wears Atelier" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /></div>
      </div></section>
    `;
  };
})();