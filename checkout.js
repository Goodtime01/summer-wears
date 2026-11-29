(function () {
  const { CONFIG, STATES, FALLBACK_IMG } = window.SW_DATA;

  window.SW.renderCart = function () {
    if (!this.state.cart.length) {
      return `
        <section class="section"><div class="container summary-box" style="text-align:center;max-width:540px">
          <span class="eyebrow">Shopping Bag</span>
          <h1 class="section-title">Your Bag Is Empty</h1>
          <p class="muted">Discover linen silhouettes, sculpted dresses, and 18K gold accents.</p>
          <a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Explore Shop</a>
        </div></section>
      `;
    }
    const t = this.getTotals();
    return `
      <section class="section">
        <div class="container">
          <span class="eyebrow">Review Selection</span>
          <h1 class="section-title" style="margin-bottom:1.5rem">Your Shopping Bag</h1>
          <div class="cart-layout">
            <div>
              ${this.state.cart.map((item, i) => {
                const p = this.getProduct(item.id);
                return `
                  <div class="cart-item">
                    <img src="${this.esc(p.images[0])}" alt="${this.esc(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" />
                    <div>
                      <h2 style="font-size:1.15rem;margin:0"><a href="#/product/${this.esc(p.id)}" data-action="nav" data-route="product" data-id="${this.esc(p.id)}">${this.esc(p.name)}</a></h2>
                      <p class="small muted" style="margin:0.2rem 0">${this.esc(item.size)} · ${this.esc(item.color)} · ${this.formatNGN(p.price)} each</p>
                      <button type="button" class="small" style="background:none;border:0;padding:0;text-decoration:underline;cursor:pointer" data-action="cart-remove" data-index="${i}">Remove</button>
                    </div>
                    <div style="text-align:right">
                      <div class="qty-box">
                        <button type="button" data-action="cart-qty" data-index="${i}" data-delta="-1" aria-label="Decrease quantity">−</button>
                        <span>${item.qty}</span>
                        <button type="button" data-action="cart-qty" data-index="${i}" data-delta="1" aria-label="Increase quantity">+</button>
                      </div>
                      <div style="font-weight:600;margin-top:0.4rem">${this.formatNGN(p.price * item.qty)}</div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
            <div class="summary-box">
              <div class="small">${t.freeRemaining === 0 ? "✓ <strong>FREE Nationwide Delivery Unlocked</strong>" : `Add <strong>${this.formatNGN(t.freeRemaining)}</strong> for FREE Delivery`}</div>
              <div class="progress-track"><div class="progress-fill" style="width:${t.freePct}%"></div></div>
              <form id="promo-form" class="search-form" style="margin-bottom:1rem">
                <label for="promo-input" class="sr-only">Promo code</label>
                <input id="promo-input" type="text" placeholder="Promo code (e.g. SUMMER10)" value="${this.esc(this.state.promoCode || "")}" />
                <button type="submit" class="btn">Apply</button>
              </form>
              ${this.state.promoCode ? `<p class="small">Applied: <strong>${this.esc(this.state.promoCode)}</strong> <button type="button" data-action="remove-promo" style="background:none;border:0;text-decoration:underline;cursor:pointer">Remove</button></p>` : ""}
              <div class="summary-row"><span>Subtotal</span><span>${this.formatNGN(t.subtotal)}</span></div>
              ${t.discount > 0 ? `<div class="summary-row"><span>Promo Discount</span><span>−${this.formatNGN(t.discount)}</span></div>` : ""}
              <div class="summary-row"><span>Est. Delivery (Lagos)</span><span>${t.shipping === 0 ? "FREE" : this.formatNGN(t.shipping)}</span></div>
              <div class="summary-row summary-total"><span>Estimated Total</span><span>${this.formatNGN(t.total)}</span></div>
              <a href="#/checkout" class="btn btn-cta" style="width:100%;margin-top:1rem" data-action="nav" data-route="checkout">Proceed to Checkout</a>
            </div>
          </div>
        </div>
      </section>
    `;
  };

  window.SW.renderCheckoutSummary = function () {
    const d = this.state.checkoutDraft;
    const t = this.getTotals(d.state, d.method);
    return `
      <h2 style="margin-bottom:1rem">Order Summary</h2>
      ${this.state.cart.map((i) => {
        const p = this.getProduct(i.id);
        return `<div class="summary-row"><span>${this.esc(p.name)} × ${i.qty} (${this.esc(i.size)})</span><span>${this.formatNGN(p.price * i.qty)}</span></div>`;
      }).join("")}
      <div class="summary-row" style="border-top:1px solid var(--border);padding-top:0.6rem"><span>Subtotal</span><span>${this.formatNGN(t.subtotal)}</span></div>
      ${t.discount > 0 ? `<div class="summary-row"><span>Discount (${this.esc(this.state.promoCode)})</span><span>−${this.formatNGN(t.discount)}</span></div>` : ""}
      <div class="summary-row"><span>Delivery (${this.esc(d.state)})</span><span>${t.shipping === 0 ? "FREE" : this.formatNGN(t.shipping)}</span></div>
      <div class="summary-row summary-total"><span>Total Due</span><span>${this.formatNGN(t.total)}</span></div>
    `;
  };

  window.SW.renderCheckout = function () {
    if (this.state.lastOrder && !this.state.cart.length) {
      const o = this.state.lastOrder;
      const waOrder = `New Order ${o.id}\nName: ${o.name}\nPhone: ${o.phone}\nAddress: ${o.address}, ${o.state}\nMethod: ${o.method} | Payment: ${o.payment}\nTotal: ${this.formatNGN(o.total)}\nItems:\n${o.lines.join("\n")}`;
      return `
        <section class="section"><div class="container summary-box" style="max-width:640px">
          <span class="eyebrow">Order Recorded · ${this.esc(o.id)}</span>
          <h1 class="section-title">Thank You, ${this.esc(o.name)}</h1>
          <p class="muted">Your order summary has been generated (${this.formatNGN(o.total)}). Please complete confirmation via WhatsApp or review payment instructions below.</p>
          ${o.payment === "transfer" ? `<div class="summary-box" style="margin:1rem 0;background:var(--bg)"><strong>Bank Transfer Instructions [PLACEHOLDER]</strong><p class="small">Bank: Placeholder Luxury Bank Nigeria · Account: 0000000000 · Name: Summer Wears Atelier Ltd</p></div>` : ""}
          ${o.payment === "gateway" ? `<div class="summary-box" style="margin:1rem 0;background:var(--bg)"><strong>Paystack / Flutterwave Integration Ready</strong><p class="small">Production builds launch the official Paystack/Flutterwave hosted checkout popup using your public key (PK_TEST_PLACEHOLDER).</p></div>` : ""}
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.2rem">
            <a class="btn btn-wa" href="${this.waLink(waOrder)}" target="_blank" rel="noopener noreferrer">Confirm Order on WhatsApp</a>
            <a class="btn" href="#/shop" data-action="nav" data-route="shop">Continue Shopping</a>
          </div>
        </div></section>
      `;
    }
    if (!this.state.cart.length) return this.renderCart();
    const d = this.state.checkoutDraft;
    return `
      <section class="section">
        <div class="container">
          <span class="eyebrow">Client Details</span>
          <h1 class="section-title" style="margin-bottom:1.5rem">Checkout</h1>
          <form id="checkout-form" class="cart-layout">
            <div class="summary-box" style="display:grid;gap:1rem">
              <div class="field"><label for="co-name">Full Name *</label><input id="co-name" required value="${this.esc(d.name)}" /></div>
              <div class="field"><label for="co-phone">Phone / WhatsApp Number *</label><input id="co-phone" type="tel" required placeholder="+234 800 000 0000" value="${this.esc(d.phone)}" /></div>
              <div class="field"><label for="co-address">Delivery Street Address *</label><input id="co-address" required value="${this.esc(d.address)}" /></div>
              <div class="field"><label for="co-state">State *</label><select id="co-state">${STATES.map((s) => `<option value="${this.esc(s)}" ${d.state===s?"selected":""}>${this.esc(s)}</option>`).join("")}</select></div>
              <div class="field"><label for="co-method">Delivery Method</label><select id="co-method">
                <option value="standard" ${d.method==="standard"?"selected":""}>Standard Doorstep (Lagos ₦4,500 / Interstate ₦7,500 · Free ₦150k+)</option>
                <option value="express" ${d.method==="express"?"selected":""}>Express Same-Day Lagos (₦8,000)</option>
                <option value="pickup" ${d.method==="pickup"?"selected":""}>Atelier Pickup — Victoria Island (FREE)</option>
              </select></div>
              <div class="field"><label for="co-payment">Payment Method</label><select id="co-payment">
                <option value="transfer" ${d.payment==="transfer"?"selected":""}>Bank Transfer (Instant Verification)</option>
                <option value="pod" ${d.payment==="pod"?"selected":""}>Pay on Delivery (Lagos Metro)</option>
                <option value="gateway" ${d.payment==="gateway"?"selected":""}>Card / USSD via Paystack or Flutterwave (Placeholder)</option>
              </select></div>
              <p class="small muted" style="margin:0">Note: Card payments redirect via official Paystack/Flutterwave SDK in production. No card details are stored here.</p>
              <button type="submit" class="btn btn-cta">Complete Order</button>
            </div>
            <div id="checkout-summary-box" class="summary-box">${this.renderCheckoutSummary()}</div>
          </form>
        </div>
      </section>
    `;
  };

  window.SW.renderContact = function () {
    return `
      <section class="section">
        <div class="container grid-2">
          <div>
            <span class="eyebrow">Atelier Concierge</span>
            <h1 class="section-title">Connect With Us</h1>
            <p class="muted">Bespoke sizing inquiries, private styling, and nationwide courier support.</p>
            <div class="summary-box" style="margin-top:1.2rem;display:grid;gap:0.6rem">
              <div><strong>WhatsApp:</strong> ${this.esc(CONFIG.whatsappDisplay)}</div>
              <div><strong>Instagram:</strong> ${this.esc(CONFIG.instagram)}</div>
              <div><strong>Email:</strong> ${this.esc(CONFIG.email)}</div>
              <a class="btn btn-wa" style="margin-top:0.5rem" href="${this.waLink("Hello Summer Wears Concierge, I have an inquiry.")}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </div>
          </div>
          <form id="contact-form" class="summary-box" style="display:grid;gap:1rem">
            <div class="field"><label for="ct-name">Name *</label><input id="ct-name" required /></div>
            <div class="field"><label for="ct-email">Email *</label><input id="ct-email" type="email" required /></div>
            <div class="field"><label for="ct-msg">Message *</label><textarea id="ct-msg" rows="4" required></textarea></div>
            <button type="submit" class="btn btn-cta">Send Inquiry</button>
          </form>
        </div>
      </section>
    `;
  };

  window.SW.render = function () {
    const root = document.getElementById("app-root");
    if (!root) return;
    const views = {
      home: () => this.renderHome(),
      shop: () => this.renderShop(),
      product: () => this.renderProduct(),
      cart: () => this.renderCart(),
      checkout: () => this.renderCheckout(),
      about: () => this.renderAbout(),
      contact: () => this.renderContact(),
      lookbook: () => this.renderLookbook()
    };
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
    const targetHash = productId ? `#/${route}/${productId}` : `#/${route}`;
    if (location.hash !== targetHash) history.pushState(null, "", targetHash);
    this.closeOverlays();
    this.render();
  };

  window.SW.closeOverlays = function () {
    this.state.drawerOpen = false;
    this.state.searchOpen = false;
    this.state.menuOpen = false;
    document.getElementById("cart-drawer")?.classList.add("hidden");
    document.getElementById("search-modal")?.classList.add("hidden");
    document.getElementById("mobile-nav")?.classList.add("hidden");
  };

  window.SW.syncFromHash = function () {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const valid = ["home","shop","product","cart","checkout","about","contact","lookbook"];
    const route = valid.includes(parts[0]) ? parts[0] : "home";
    this.state.route = route;
    this.state.productId = route === "product" ? parts[1] || "sw-01" : null;
    if (route === "product") {
      const p = this.getProduct(this.state.productId);
      this.state.pdp = { size: p.sizes[0], color: p.colors[0], qty: 1, imgIndex: 0 };
    }
    this.render();
  };

  window.SW.init = function () {
    window.addEventListener("hashchange", () => this.syncFromHash());
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") this.closeOverlays(); });

    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-action]");
      if (!el) {
        if (e.target.id === "cart-drawer" || e.target.id === "search-modal") this.closeOverlays();
        return;
      }
      const act = el.dataset.action;
      if (act === "nav") {
        e.preventDefault();
        if (el.dataset.cat) { this.state.filters.category = el.dataset.cat; this.state.filters.wishOnly = false; }
        this.navigate(el.dataset.route, el.dataset.id || null);
      } else if (act === "nav-wishlist") {
        e.preventDefault();
        this.state.filters.wishOnly = !this.state.filters.wishOnly;
        this.navigate("shop");
      } else if (act === "toggle-menu") {
        document.getElementById("mobile-nav")?.classList.toggle("hidden");
      } else if (act === "toggle-search") {
        document.getElementById("search-modal")?.classList.remove("hidden");
        document.getElementById("global-search-input")?.focus();
      } else if (act === "toggle-cart") {
        this.renderDrawer();
        document.getElementById("cart-drawer")?.classList.remove("hidden");
      } else if (act === "close-overlays") {
        this.closeOverlays();
      } else if (act === "toggle-wish") {
        this.toggleWishlist(el.dataset.id);
        this.render();
      } else if (act === "quick-add") {
        this.addToCart(el.dataset.id);
        this.renderDrawer();
      } else if (act === "pdp-thumb") {
        this.state.pdp.imgIndex = Number(el.dataset.index); this.render();
      } else if (act === "pdp-size") {
        this.state.pdp.size = el.dataset.val; this.render();
      } else if (act === "pdp-color") {
        this.state.pdp.color = el.dataset.val; this.render();
      } else if (act === "pdp-qty") {
        this.state.pdp.qty = Math.max(1, this.state.pdp.qty + Number(el.dataset.delta)); this.render();
      } else if (act === "pdp-add") {
        const p = this.getProduct(el.dataset.id);
        this.addToCart(p.id, this.state.pdp.size || p.sizes[0], this.state.pdp.color || p.colors[0], this.state.pdp.qty);
        document.getElementById("cart-drawer")?.classList.remove("hidden");
        this.renderDrawer();
      } else if (act === "cart-qty") {
        this.updateCartQty(Number(el.dataset.index), Number(el.dataset.delta));
        this.state.route === "cart" ? this.render() : this.renderDrawer();
      } else if (act === "cart-remove") {
        this.removeCartItem(Number(el.dataset.index)); this.render();
      } else if (act === "remove-promo") {
        this.removePromo(); this.render();
      } else if (act === "reset-filters") {
        this.state.filters = { query: "", category: "All", price: "all", size: "All", gender: "All", sort: "featured", wishOnly: false };
        this.render();
      }
    });

    document.addEventListener("input", (e) => {
      const id = e.target.id;
      if (id === "shop-search") {
        this.state.filters.query = e.target.value;
        const wrap = document.getElementById("shop-grid-wrap");
        if (wrap) wrap.innerHTML = this.renderShopGrid();
      } else if (["co-name","co-phone","co-address"].includes(id)) {
        this.state.checkoutDraft[id.replace("co-", "")] = e.target.value;
      }
    });

    document.addEventListener("change", (e) => {
      const id = e.target.id;
      const map = { "filter-cat":"category", "filter-price":"price", "filter-size":"size", "filter-gender":"gender", "filter-sort":"sort" };
      if (map[id]) {
        this.state.filters[map[id]] = e.target.value;
        const wrap = document.getElementById("shop-grid-wrap");
        if (wrap) wrap.innerHTML = this.renderShopGrid();
      } else if (["co-state","co-method","co-payment"].includes(id)) {
        this.state.checkoutDraft[id.replace("co-", "")] = e.target.value;
        const box = document.getElementById("checkout-summary-box");
        if (box) box.innerHTML = this.renderCheckoutSummary();
      }
    });

    document.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = e.target.id;
      if (id === "global-search-form") {
        this.state.filters.query = document.getElementById("global-search-input")?.value || "";
        this.state.filters.wishOnly = false;
        this.navigate("shop");
      } else if (id === "newsletter-form") {
        const email = document.getElementById("newsletter-email")?.value.trim();
        if (email) { this.saveNewsletter(email); this.toast("Subscribed to Summer Wears"); }
      } else if (id === "promo-form") {
        const code = document.getElementById("promo-input")?.value;
        this.toast(this.applyPromo(code) ? "Promo code applied" : "Invalid promo code (try SUMMER10)");
        this.render();
      } else if (id === "checkout-form") {
        const d = this.state.checkoutDraft;
        const t = this.getTotals(d.state, d.method);
        const lines = this.state.cart.map((i) => {
          const p = this.getProduct(i.id);
          return `- ${p.name} (${i.size}, ${i.color}) x${i.qty}`;
        });
        this.state.lastOrder = {
          id: "SW-" + Date.now().toString().slice(-6),
          name: d.name.trim(), phone: d.phone.trim(), address: d.address.trim(),
          state: d.state, method: d.method, payment: d.payment, total: t.total, lines
        };
        this.clearCart();
        this.toast("Order recorded!");
        this.render();
      } else if (id === "contact-form") {
        e.target.reset();
        this.toast("Inquiry received locally — use WhatsApp for instant chat");
      }
    });

    this.syncFromHash();
  };

  document.addEventListener("DOMContentLoaded", () => window.SW.init());
})();