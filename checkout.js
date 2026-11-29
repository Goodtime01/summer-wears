(function () {
  const { CONFIG, STATES, FALLBACK_IMG } = window.SW_DATA;

  window.SW.renderSignInModal = function () {
    const box = document.getElementById("signin-modal-body");
    if (!box) return;
    const u = this.state.user;
    box.innerHTML = `
      <div class="modal-head">
        <h2>${u ? "Summer Wears VIP Member" : "Sign In for Updates"}</h2>
        <button class="icon-btn" type="button" data-action="close-overlays" aria-label="Close">✕</button>
      </div>
      ${u ? `
        <p>Signed in as <strong>${this.esc(u.email)}</strong></p>
        <p class="small muted">Preference: ${this.esc(u.pref)} · Welcome code: <strong>SUMMER10</strong> (10% off)</p>
        <div style="display:flex;gap:0.6rem;margin-top:1rem">
          <a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Shop Drop</a>
          <button type="button" class="btn" data-action="signout">Sign Out</button>
        </div>
      ` : `
        <p class="small muted">Sign in with your email to receive new drop alerts, restocks, and 10% off with <strong>SUMMER10</strong>.</p>
        <form id="modal-signin-form" style="display:grid;gap:0.85rem;margin-top:1rem">
          <div class="field"><label for="ms-email">Email Address *</label><input id="ms-email" type="email" required placeholder="you@example.com" /></div>
          <div class="field"><label for="ms-name">First Name (Optional)</label><input id="ms-name" type="text" placeholder="e.g. Amaka" /></div>
          <div class="field"><label for="ms-pref">Update Preferences</label><select id="ms-pref">
            <option value="All Drops">All New Drops &amp; Restocks</option>
            <option value="Dresses & Women">Dresses &amp; Resortwear</option>
            <option value="Unisex Tailoring">Unisex Sets &amp; Shirts</option>
            <option value="Jewelry & Accessories">Jewelry, Bags &amp; Shoes</option>
          </select></div>
          <button type="submit" class="btn btn-cta">Sign In &amp; Subscribe</button>
        </form>
      `}
    `;
  };

  window.SW.renderQuickView = function () {
    const box = document.getElementById("quickview-body");
    if (!box || !this.state.quickViewId) return;
    const p = this.getProduct(this.state.quickViewId);
    const sz = p.sizes.includes(this.state.qvSize) ? this.state.qvSize : p.sizes[0];
    const cl = p.colors.includes(this.state.qvColor) ? this.state.qvColor : p.colors[0];
    const waMsg = `Hello Summer Wears, I want to order: ${p.name} | Size: ${sz} | Color: ${cl} (${this.formatNGN(p.price)}).`;
    box.innerHTML = `
      <div class="modal-head"><h2>${this.esc(p.name)}</h2><button class="icon-btn" type="button" data-action="close-overlays" aria-label="Close">✕</button></div>
      <div class="grid-2" style="align-items:center">
        <div class="pdp-main-img"><img src="${this.esc(p.images[0])}" alt="${this.esc(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /></div>
        <div>
          <span class="eyebrow">${this.esc(p.category)} · ${this.esc(p.gender)}</span>
          <p style="font-size:1.3rem;font-weight:600;margin:0 0 0.6rem">${this.formatNGN(p.price)}</p>
          <p class="small muted">${this.esc(p.desc)}</p>
          <p class="small"><strong>Size:</strong> ${this.esc(sz)}</p>
          <div class="chip-row">${p.sizes.map((s) => `<button type="button" class="chip ${s===sz?"active":""}" data-action="qv-size" data-val="${this.esc(s)}">${this.esc(s)}</button>`).join("")}</div>
          <p class="small"><strong>Color:</strong> ${this.esc(cl)}</p>
          <div class="chip-row">${p.colors.map((c) => `<button type="button" class="chip ${c===cl?"active":""}" data-action="qv-color" data-val="${this.esc(c)}">${this.esc(c)}</button>`).join("")}</div>
          <div style="display:grid;gap:0.6rem;margin-top:1rem">
            <button type="button" class="btn btn-cta" data-action="qv-add" data-id="${this.esc(p.id)}">Add to Bag</button>
            <a class="btn btn-wa" href="${this.waLink(waMsg)}" target="_blank" rel="noopener noreferrer">Buy on WhatsApp</a>
            <a href="#/product/${this.esc(p.id)}" class="btn" data-action="nav" data-route="product" data-id="${this.esc(p.id)}">Full Product Page</a>
          </div>
        </div>
      </div>
    `;
  };

  window.SW.renderCart = function () {
    if (!this.state.cart.length) {
      return `<section class="section"><div class="container summary-box" style="text-align:center;max-width:540px"><span class="eyebrow">Shopping Bag</span><h1 class="section-title">Your Bag Is Empty</h1><a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Explore Shop</a></div></section>`;
    }
    const t = this.getTotals();
    return `
      <section class="section"><div class="container">
        <span class="eyebrow">Review Selection</span><h1 class="section-title" style="margin-bottom:1.5rem">Your Shopping Bag</h1>
        <div class="cart-layout">
          <div>${this.state.cart.map((item, i) => {
            const p = this.getProduct(item.id);
            return `<div class="cart-item"><img src="${this.esc(p.images[0])}" alt="${this.esc(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /><div><h2 style="font-size:1.1rem;margin:0"><a href="#/product/${this.esc(p.id)}" data-action="nav" data-route="product" data-id="${this.esc(p.id)}">${this.esc(p.name)}</a></h2><p class="small muted">${this.esc(item.size)} · ${this.esc(item.color)} · ${this.formatNGN(p.price)}</p><button type="button" class="small" style="background:none;border:0;padding:0;text-decoration:underline;cursor:pointer" data-action="cart-remove" data-index="${i}">Remove</button></div><div style="text-align:right"><div class="qty-box"><button type="button" data-action="cart-qty" data-index="${i}" data-delta="-1">−</button><span>${item.qty}</span><button type="button" data-action="cart-qty" data-index="${i}" data-delta="1">+</button></div><div style="font-weight:600;margin-top:0.35rem">${this.formatNGN(p.price * item.qty)}</div></div></div>`;
          }).join("")}</div>
          <div class="summary-box">
            <div class="small">${t.freeRemaining === 0 ? "✓ <strong>FREE Nationwide Delivery Unlocked</strong>" : `Add <strong>${this.formatNGN(t.freeRemaining)}</strong> for FREE Delivery`}</div>
            <div class="progress-track"><div class="progress-fill" style="width:${t.freePct}%"></div></div>
            <form id="promo-form" class="search-form" style="margin-bottom:1rem"><input id="promo-input" type="text" placeholder="Promo code (SUMMER10)" value="${this.esc(this.state.promoCode || "")}" /><button type="submit" class="btn">Apply</button></form>
            ${this.state.promoCode ? `<p class="small">Applied: <strong>${this.esc(this.state.promoCode)}</strong> <button type="button" data-action="remove-promo" style="background:none;border:0;text-decoration:underline;cursor:pointer">Remove</button></p>` : ""}
            <div class="summary-row"><span>Subtotal</span><span>${this.formatNGN(t.subtotal)}</span></div>
            ${t.discount > 0 ? `<div class="summary-row"><span>Discount</span><span>−${this.formatNGN(t.discount)}</span></div>` : ""}
            <div class="summary-row"><span>Est. Delivery (Lagos)</span><span>${t.shipping === 0 ? "FREE" : this.formatNGN(t.shipping)}</span></div>
            <div class="summary-row summary-total"><span>Total</span><span>${this.formatNGN(t.total)}</span></div>
            <a href="#/checkout" class="btn btn-cta" style="width:100%;margin-top:1rem" data-action="nav" data-route="checkout">Proceed to Checkout</a>
          </div>
        </div>
      </div></section>
    `;
  };

  window.SW.renderCheckoutSummary = function () {
    const d = this.state.checkoutDraft;
    const t = this.getTotals(d.state, d.method);
    return `<h2 style="margin-bottom:1rem">Order Summary</h2>${this.state.cart.map((i) => `<div class="summary-row"><span>${this.esc(this.getProduct(i.id).name)} × ${i.qty} (${this.esc(i.size)})</span><span>${this.formatNGN(this.getProduct(i.id).price * i.qty)}</span></div>`).join("")}<div class="summary-row" style="border-top:1px solid var(--border);padding-top:0.6rem"><span>Subtotal</span><span>${this.formatNGN(t.subtotal)}</span></div>${t.discount > 0 ? `<div class="summary-row"><span>Discount</span><span>−${this.formatNGN(t.discount)}</span></div>` : ""}<div class="summary-row"><span>Delivery (${this.esc(d.state)})</span><span>${t.shipping === 0 ? "FREE" : this.formatNGN(t.shipping)}</span></div><div class="summary-row summary-total"><span>Total Due</span><span>${this.formatNGN(t.total)}</span></div>`;
  };

  window.SW.renderCheckout = function () {
    if (this.state.lastOrder && !this.state.cart.length) {
      const o = this.state.lastOrder;
      const waOrder = `New Order ${o.id}\nName: ${o.name}\nPhone: ${o.phone}\nAddress: ${o.address}, ${o.state}\nMethod: ${o.method} | Payment: ${o.payment}\nTotal: ${this.formatNGN(o.total)}\nItems:\n${o.lines.join("\n")}`;
      return `<section class="section"><div class="container summary-box" style="max-width:640px"><span class="eyebrow">Order Recorded · ${this.esc(o.id)}</span><h1 class="section-title">Thank You, ${this.esc(o.name)}</h1><p class="muted">Total: ${this.formatNGN(o.total)}. Complete confirmation on WhatsApp below.</p>${o.payment === "transfer" ? `<div class="summary-box" style="margin:1rem 0;background:var(--bg)"><strong>Bank Transfer [PLACEHOLDER]</strong><p class="small">Account: 0000000000 · Summer Wears Atelier Ltd</p></div>` : ""}<div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1rem"><a class="btn btn-wa" href="${this.waLink(waOrder)}" target="_blank" rel="noopener noreferrer">Confirm on WhatsApp</a><a class="btn" href="#/shop" data-action="nav" data-route="shop">Continue Shopping</a></div></div></section>`;
    }
    if (!this.state.cart.length) return this.renderCart();
    const d = this.state.checkoutDraft;
    return `
      <section class="section"><div class="container">
        <span class="eyebrow">Client Details</span><h1 class="section-title" style="margin-bottom:1.5rem">Checkout</h1>
        <form id="checkout-form" class="cart-layout">
          <div class="summary-box" style="display:grid;gap:0.9rem">
            <div class="field"><label for="co-name">Full Name *</label><input id="co-name" required value="${this.esc(d.name)}" /></div>
            <div class="field"><label for="co-phone">Phone / WhatsApp *</label><input id="co-phone" type="tel" required placeholder="+234 904 347 8732" value="${this.esc(d.phone)}" /></div>
            <div class="field"><label for="co-address">Delivery Street Address *</label><input id="co-address" required value="${this.esc(d.address)}" /></div>
            <div class="field"><label for="co-state">State *</label><select id="co-state">${STATES.map((s) => `<option value="${this.esc(s)}" ${d.state===s?"selected":""}>${this.esc(s)}</option>`).join("")}</select></div>
            <div class="field"><label for="co-method">Delivery Method</label><select id="co-method"><option value="standard" ${d.method==="standard"?"selected":""}>Standard Doorstep (₦4,500 Lagos / ₦7,500 Interstate · Free ₦150k+)</option><option value="express" ${d.method==="express"?"selected":""}>Express Same-Day Lagos (₦8,000)</option><option value="pickup" ${d.method==="pickup"?"selected":""}>Atelier Pickup — VI Lagos (FREE)</option></select></div>
            <div class="field"><label for="co-payment">Payment Method</label><select id="co-payment"><option value="transfer" ${d.payment==="transfer"?"selected":""}>Bank Transfer</option><option value="pod" ${d.payment==="pod"?"selected":""}>Pay on Delivery (Lagos)</option><option value="gateway" ${d.payment==="gateway"?"selected":""}>Card via Paystack / Flutterwave (Integration Ready)</option></select></div>
            <button type="submit" class="btn btn-cta">Complete Order</button>
          </div>
          <div id="checkout-summary-box" class="summary-box">${this.renderCheckoutSummary()}</div>
        </form>
      </div></section>
    `;
  };

  window.SW.renderContact = function () {
    return `
      <section class="section"><div class="container grid-2">
        <div>
          <span class="eyebrow">Atelier Concierge</span><h1 class="section-title">Connect With Us</h1>
          <div class="summary-box" style="margin-top:1.2rem;display:grid;gap:0.6rem">
            <div><strong>WhatsApp:</strong> ${this.esc(CONFIG.whatsappDisplay)}</div>
            <div><strong>Instagram:</strong> ${this.esc(CONFIG.instagram)}</div>
            <div><strong>Email:</strong> ${this.esc(CONFIG.email)}</div>
            <a class="btn btn-wa" style="margin-top:0.5rem" href="${this.waLink("Hello Summer Wears Concierge, I have an inquiry.")}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
        </div>
        <form id="contact-form" class="summary-box" style="display:grid;gap:0.9rem">
          <div class="field"><label for="ct-name">Name *</label><input id="ct-name" required /></div>
          <div class="field"><label for="ct-email">Email *</label><input id="ct-email" type="email" required /></div>
          <div class="field"><label for="ct-msg">Message *</label><textarea id="ct-msg" rows="4" required></textarea></div>
          <button type="submit" class="btn btn-cta">Send Inquiry</button>
        </form>
      </div></section>
    `;
  };

  window.SW.render = function () {
    const root = document.getElementById("app-root");
    if (!root) return;
    const views = { home: () => this.renderHome(), shop: () => this.renderShop(), product: () => this.renderProduct(), cart: () => this.renderCart(), checkout: () => this.renderCheckout(), about: () => this.renderAbout(), contact: () => this.renderContact(), lookbook: () => this.renderLookbook() };
    root.innerHTML = (views[this.state.route] || views.home)();
    this.updateBadges();
    this.renderDrawer();
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  window.SW.navigate = function (route, productId = null) {
    this.state.route = route;
    this.state.productId = productId;
    if (route === "product" && productId) {
      const p = this.getProduct(productId);
      this.state.pdp = { size: p.sizes[0], color: p.colors[0], qty: 1, imgIndex: 0 };
    }
    const target = productId ? `#/${route}/${productId}` : `#/${route}`;
    if (location.hash !== target) history.pushState(null, "", target);
    this.closeOverlays();
    this.render();
  };

  window.SW.closeOverlays = function () {
    ["cart-drawer", "search-modal", "signin-modal", "quickview-modal", "mobile-nav"].forEach((id) => document.getElementById(id)?.classList.add("hidden"));
  };

  window.SW.syncFromHash = function () {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const valid = ["home","shop","product","cart","checkout","about","contact","lookbook"];
    this.state.route = valid.includes(parts[0]) ? parts[0] : "home";
    this.state.productId = this.state.route === "product" ? parts[1] || "sw-01" : null;
    if (this.state.route === "product") {
      const p = this.getProduct(this.state.productId);
      this.state.pdp = { size: p.sizes[0], color: p.colors[0], qty: 1, imgIndex: 0 };
    }
    this.render();
  };

  window.SW.init = function () {
    const fwa = document.getElementById("floating-wa");
    if (fwa) fwa.href = this.waLink("Hello Summer Wears, I'd love assistance shopping.");
    window.addEventListener("hashchange", () => this.syncFromHash());
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") this.closeOverlays(); });

    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-action]");
      if (!el) {
        if (["cart-drawer","search-modal","signin-modal","quickview-modal"].includes(e.target.id)) this.closeOverlays();
        return;
      }
      const act = el.dataset.action;
      if (act === "nav") { e.preventDefault(); if (el.dataset.cat) { this.state.filters.category = el.dataset.cat; this.state.filters.wishOnly = false; } this.navigate(el.dataset.route, el.dataset.id || null); }
      else if (act === "nav-wishlist") { e.preventDefault(); this.state.filters.wishOnly = !this.state.filters.wishOnly; this.navigate("shop"); }
      else if (act === "home-cat") { this.state.homeCategory = el.dataset.cat; const w = document.getElementById("home-catalog-wrap"); if (w) w.innerHTML = this.renderHomeShowcase(); }
      else if (act === "open-signin") { this.renderSignInModal(); document.getElementById("signin-modal")?.classList.remove("hidden"); document.getElementById("ms-email")?.focus(); }
      else if (act === "signout") { this.signOut(); this.closeOverlays(); this.toast("Signed out"); this.render(); }
      else if (act === "quick-view") { const p = this.getProduct(el.dataset.id); this.state.quickViewId = p.id; this.state.qvSize = p.sizes[0]; this.state.qvColor = p.colors[0]; this.renderQuickView(); document.getElementById("quickview-modal")?.classList.remove("hidden"); }
      else if (act === "qv-size") { this.state.qvSize = el.dataset.val; this.renderQuickView(); }
      else if (act === "qv-color") { this.state.qvColor = el.dataset.val; this.renderQuickView(); }
      else if (act === "qv-add") { this.addToCart(el.dataset.id, this.state.qvSize, this.state.qvColor, 1); this.closeOverlays(); document.getElementById("cart-drawer")?.classList.remove("hidden"); this.renderDrawer(); }
      else if (act === "toggle-menu") { document.getElementById("mobile-nav")?.classList.toggle("hidden"); }
      else if (act === "toggle-search") { document.getElementById("search-modal")?.classList.remove("hidden"); document.getElementById("global-search-input")?.focus(); }
      else if (act === "toggle-cart") { this.renderDrawer(); document.getElementById("cart-drawer")?.classList.remove("hidden"); }
      else if (act === "close-overlays") { this.closeOverlays(); }
      else if (act === "toggle-wish") { this.toggleWishlist(el.dataset.id); this.render(); }
      else if (act === "quick-add") { this.addToCart(el.dataset.id); this.renderDrawer(); }
      else if (act === "pdp-thumb") { this.state.pdp.imgIndex = Number(el.dataset.index); this.render(); }
      else if (act === "pdp-size") { this.state.pdp.size = el.dataset.val; this.render(); }
      else if (act === "pdp-color") { this.state.pdp.color = el.dataset.val; this.render(); }
      else if (act === "pdp-qty") { this.state.pdp.qty = Math.max(1, this.state.pdp.qty + Number(el.dataset.delta)); this.render(); }
      else if (act === "pdp-add") { const p = this.getProduct(el.dataset.id); this.addToCart(p.id, this.state.pdp.size || p.sizes[0], this.state.pdp.color || p.colors[0], this.state.pdp.qty); document.getElementById("cart-drawer")?.classList.remove("hidden"); this.renderDrawer(); }
      else if (act === "cart-qty") { this.updateCartQty(Number(el.dataset.index), Number(el.dataset.delta)); this.state.route === "cart" ? this.render() : this.renderDrawer(); }
      else if (act === "cart-remove") { this.removeCartItem(Number(el.dataset.index)); this.render(); }
      else if (act === "remove-promo") { this.removePromo(); this.render(); }
      else if (act === "reset-filters") { this.state.filters = { query: "", category: "All", price: "all", size: "All", gender: "All", sort: "featured", wishOnly: false }; this.render(); }
    });

    document.addEventListener("input", (e) => {
      const id = e.target.id;
      if (id === "shop-search") { this.state.filters.query = e.target.value; const w = document.getElementById("shop-grid-wrap"); if (w) w.innerHTML = this.renderShopGrid(); }
      else if (["co-name","co-phone","co-address"].includes(id)) { this.state.checkoutDraft[id.replace("co-", "")] = e.target.value; }
    });

    document.addEventListener("change", (e) => {
      const id = e.target.id;
      const map = { "filter-cat":"category", "filter-price":"price", "filter-size":"size", "filter-gender":"gender", "filter-sort":"sort" };
     