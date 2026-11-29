(function () {
  const { CAT_TABS } = window.SW_SITE;
  const { PRODUCTS, FALLBACK_IMG } = window.SW_ITEMS;

  window.SW.getFilteredProducts = function () {
    const f = this.state.filters, q = f.query.trim().toLowerCase();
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
    if (!items.length) return `<div class="summary-box" style="text-align:center"><p>No pieces match.</p><button type="button" class="btn" data-action="reset-filters">Reset Filters</button></div>`;
    return `<p class="small muted">Showing ${items.length} of ${PRODUCTS.length} pieces</p><div class="grid-4">${items.map((p) => this.productCard(p)).join("")}</div>`;
  };

  window.SW.renderShop = function () {
    const f = this.state.filters, sizes = ["All","XS","S","M","L","XL","XXL","One Size"];
    return `
      <section class="section"><div class="container">
        <div class="section-head"><div><span class="eyebrow">Catalog</span><h1 class="section-title">${f.wishOnly ? "Saved Wishlist" : "Shop Collection"}</h1></div><button type="button" class="btn" data-action="reset-filters">Reset</button></div>
        <div class="filter-bar">
          <div class="field"><label for="shop-search">Search</label><input id="shop-search" type="search" value="${this.esc(f.query)}" placeholder="Search..." /></div>
          <div class="field"><label for="filter-cat">Category</label><select id="filter-cat">${CAT_TABS.map((c) => `<option value="${this.esc(c)}" ${f.category===c?"selected":""}>${this.esc(c)}</option>`).join("")}</select></div>
          <div class="field"><label for="filter-price">Price (₦)</label><select id="filter-price"><option value="all">All</option><option value="under35" ${f.price==="under35"?"selected":""}>Under ₦35k</option><option value="35to65" ${f.price==="35to65"?"selected":""}>₦35k–₦65k</option><option value="over65" ${f.price==="over65"?"selected":""}>Over ₦65k</option></select></div>
          <div class="field"><label for="filter-size">Size</label><select id="filter-size">${sizes.map((s) => `<option value="${this.esc(s)}" ${f.size===s?"selected":""}>${this.esc(s)}</option>`).join("")}</select></div>
          <div class="field"><label for="filter-gender">Audience</label><select id="filter-gender"><option value="All">All</option><option value="Unisex" ${f.gender==="Unisex"?"selected":""}>Unisex</option><option value="Women" ${f.gender==="Women"?"selected":""}>Women</option><option value="Men" ${f.gender==="Men"?"selected":""}>Men</option></select></div>
          <div class="field"><label for="filter-sort">Sort</label><select id="filter-sort"><option value="featured">Featured</option><option value="low" ${f.sort==="low"?"selected":""}>Low–High</option><option value="high" ${f.sort==="high"?"selected":""}>High–Low</option></select></div>
        </div>
        <div id="shop-grid-wrap">${this.renderShopGrid()}</div>
      </div></section>
    `;
  };

  window.SW.renderProduct = function () {
    const p = this.getProduct(this.state.productId), pdp = this.state.pdp;
    const sz = p.sizes.includes(pdp.size) ? pdp.size : p.sizes[0];
    const cl = p.colors.includes(pdp.color) ? pdp.color : p.colors[0];
    const imgIdx = pdp.imgIndex < p.images.length ? pdp.imgIndex : 0;
    const waMsg = `Hello Summer Wears, I want: ${p.name} | Size: ${sz} | Color: ${cl} | Qty: ${pdp.qty} (${this.formatNGN(p.price * pdp.qty)}).`;
    const rel = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 4);
    return `
      <section class="section"><div class="container">
        <p class="small muted"><a href="#/shop" data-action="nav" data-route="shop">← Back to Shop</a></p>
        <div class="pdp-grid">
          <div>
            <div class="pdp-main-img"><img src="${this.esc(p.images[imgIdx])}" alt="${this.esc(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /></div>
            <div class="pdp-thumbs">${p.images.map((im, i) => `<button type="button" class="pdp-thumb ${i===imgIdx?"active":""}" data-action="pdp-thumb" data-index="${i}"><img src="${this.esc(im)}" alt="" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /></button>`).join("")}</div>
          </div>
          <div>
            <span class="eyebrow">${this.esc(p.category)} · ${this.esc(p.gender)}</span>
            <h1 class="section-title">${this.esc(p.name)}</h1>
            <p style="font-size:1.3rem;font-weight:600">${this.formatNGN(p.price)}</p>
            <p class="muted">${this.esc(p.desc)}</p>
            <p class="small"><strong>Size:</strong> ${this.esc(sz)}</p>
            <div class="chip-row">${p.sizes.map((s) => `<button type="button" class="chip ${s===sz?"active":""}" data-action="pdp-size" data-val="${this.esc(s)}">${this.esc(s)}</button>`).join("")}</div>
            <p class="small"><strong>Color:</strong> ${this.esc(cl)}</p>
            <div class="chip-row">${p.colors.map((c) => `<button type="button" class="chip ${c===cl?"active":""}" data-action="pdp-color" data-val="${this.esc(c)}">${this.esc(c)}</button>`).join("")}</div>
            <div style="display:flex;gap:0.8rem;margin:1rem 0">
              <div class="qty-box"><button type="button" data-action="pdp-qty" data-delta="-1">−</button><span>${pdp.qty}</span><button type="button" data-action="pdp-qty" data-delta="1">+</button></div>
              <button type="button" class="btn" data-action="toggle-wish" data-id="${this.esc(p.id)}">${this.state.wishlist.includes(p.id) ? "♥ Saved" : "♡ Wishlist"}</button>
            </div>
            <div style="display:grid;gap:0.65rem">
              <button type="button" class="btn btn-cta" data-action="pdp-add" data-id="${this.esc(p.id)}">Add to Bag — ${this.formatNGN(p.price * pdp.qty)}</button>
              <a class="btn btn-wa" href="${this.waLink(waMsg)}" target="_blank" rel="noopener noreferrer">Buy on WhatsApp</a>
            </div>
          </div>
        </div>
        <div style="margin-top:3rem"><span class="eyebrow">Pair With</span><h2 class="section-title">Related Pieces</h2><div class="grid-4" style="margin-top:1rem">${rel.map((r) => this.productCard(r)).join("")}</div></div>
      </div></section>
    `;
  };

  window.SW.renderQuickView = function () {
    const body = document.getElementById("qv-body");
    if (!body || !this.state.qvId) return;
    const p = this.getProduct(this.state.qvId);
    const sz = this.state.qvSize || p.sizes[0], cl = this.state.qvColor || p.colors[0];
    body.innerHTML = `
      <div class="modal-head"><h2>${this.esc(p.name)}</h2><button class="icon-btn" type="button" data-action="close-overlays">✕</button></div>
      <div class="grid-2">
        <div class="pdp-main-img"><img src="${this.esc(p.images[0])}" alt="${this.esc(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /></div>
        <div>
          <span class="eyebrow">${this.esc(p.category)}</span>
          <p style="font-size:1.25rem;font-weight:600;margin:0.3rem 0">${this.formatNGN(p.price)}</p>
          <p class="small muted">${this.esc(p.desc)}</p>
          <p class="small"><strong>Size:</strong></p>
          <div class="chip-row">${p.sizes.map((s) => `<button type="button" class="chip ${s===sz?"active":""}" data-action="qv-size" data-val="${this.esc(s)}">${this.esc(s)}</button>`).join("")}</div>
          <p class="small"><strong>Color:</strong></p>
          <div class="chip-row">${p.colors.map((c) => `<button type="button" class="chip ${c===cl?"active":""}" data-action="qv-color" data-val="${this.esc(c)}">${this.esc(c)}</button>`).join("")}</div>
          <div style="display:grid;gap:0.6rem">
            <button type="button" class="btn btn-cta" data-action="qv-add">Add to Bag</button>
            <a class="btn btn-wa" href="${this.waLink(`Order ${p.name} (${sz}, ${cl}) - ${this.formatNGN(p.price)}`)}" target="_blank" rel="noopener noreferrer">Buy on WhatsApp</a>
          </div>
        </div>
      </div>
    `;
  };

  window.SW.renderSignInModal = function () {
    const body = document.getElementById("signin-body");
    if (!body) return;
    const u = this.state.user;
    if (u) {
      body.innerHTML = `
        <div class="modal-head"><h2>VIP Member Profile</h2><button class="icon-btn" type="button" data-action="close-overlays">✕</button></div>
        <p><strong>Name:</strong> ${this.esc(u.name)}</p><p><strong>Email:</strong> ${this.esc(u.email)}</p>
        <p><strong>Updates:</strong> ${this.esc(u.prefs)}</p><p class="small muted">Active Perk: Code <strong>SUMMER10</strong> (10% Off)</p>
        <button type="button" class="btn" data-action="signout" style="width:100%;margin-top:0.8rem">Sign Out</button>
      `;
      return;
    }
    body.innerHTML = `
      <div class="modal-head"><h2>Sign In for Summer Wears Updates</h2><button class="icon-btn" type="button" data-action="close-overlays">✕</button></div>
      <p class="small muted">Sign in with your email to get new drop alerts, restock notices, and VIP discount code <strong>SUMMER10</strong>.</p>
      <form id="signin-form" style="display:grid;gap:0.85rem">
        <div class="field"><label for="si-name">Your Name *</label><input id="si-name" required placeholder="e.g. Amaka" /></div>
        <div class="field"><label for="si-email">Email Address *</label><input id="si-email" type="email" required placeholder="you@example.com" /></div>
        <div class="field"><label for="si-prefs">Updates Preference</label><select id="si-prefs"><option>All Drops &amp; VIP Sales</option><option>Dresses &amp; Jewelry Only</option><option>Restock Alerts Only</option></select></div>
        <button type="submit" class="btn btn-cta">Sign In &amp; Get Updates</button>
      </form>
    `;
  };

  window.SW.renderDrawer = function () {
    const body = document.getElementById("drawer-body");
    if (!body) return;
    if (!this.state.cart.length) { body.innerHTML = `<p class="muted">Your bag is empty.</p><a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Shop Now</a>`; return; }
    const t = this.getTotals();
    body.innerHTML = `
      <div class="small">${t.freeRemaining === 0 ? "✓ <strong>FREE Delivery Unlocked</strong>" : `Add <strong>${this.formatNGN(t.freeRemaining)}</strong> for FREE delivery`}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${t.freePct}%"></div></div>
      ${this.state.cart.map((it, i) => {
        const p = this.getProduct(it.id);
        return `<div class="cart-item"><img src="${this.esc(p.images[0])}" alt="" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /><div><strong>${this.esc(p.name)}</strong><div class="small muted">${this.esc(it.size)} · ${this.esc(it.color)}</div><div class="small">${this.formatNGN(p.price * it.qty)}</div></div><div class="qty-box"><button type="button" data-action="cart-qty" data-index="${i}" data-delta="-1">−</button><span>${it.qty}</span><button type="button" data-action="cart-qty" data-index="${i}" data-delta="1">+</button></div></div>`;
      }).join("")}
      <div class="summary-row summary-total"><span>Subtotal</span><span>${this.formatNGN(t.subtotal)}</span></div>
      <div style="display:grid;gap:0.55rem;margin-top:0.8rem"><a href="#/checkout" class="btn btn-cta" data-action="nav" data-route="checkout">Checkout</a><a href="#/cart" class="btn" data-action="nav" data-route="cart">View Full Bag</a></div>
    `;
  };
})();