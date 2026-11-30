(function () {
  const { CONFIG, STATES } = window.SW_SITE;
  const { FALLBACK_IMG } = window.SW_ITEMS;

  window.SW.renderCart = function () {
    if (!this.state.cart.length) return `<section class="section"><div class="container summary-box" style="text-align:center;max-width:500px"><h1>Your Bag Is Empty</h1><a href="#/shop" class="btn btn-cta" data-action="nav" data-route="shop">Explore Shop</a></div></section>`;
    const t = this.getTotals();
    return `<section class="section"><div class="container"><span class="eyebrow">Bag</span><h1 class="section-title">Your Selection</h1><div class="cart-layout"><div>${this.state.cart.map((it, i) => {
      const p = this.getProduct(it.id);
      return `<div class="cart-item"><img src="${this.esc(p.images[0])}" alt="" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" /><div><strong>${this.esc(p.name)}</strong><div class="small muted">${this.esc(it.size)} · ${this.esc(it.color)}</div><button type="button" class="small" style="background:none;border:0;text-decoration:underline;cursor:pointer;padding:0" data-action="cart-remove" data-index="${i}">Remove</button></div><div><div class="qty-box"><button type="button" data-action="cart-qty" data-index="${i}" data-delta="-1">−</button><span>${it.qty}</span><button type="button" data-action="cart-qty" data-index="${i}" data-delta="1">+</button></div><div class="small" style="font-weight:600;margin-top:0.25rem">${this.formatNGN(p.price * it.qty)}</div></div></div>`;
    }).join("")}</div><div class="summary-box"><div class="small">${t.freeRemaining===0?"✓ <strong>FREE Delivery Unlocked</strong>":`Add <strong>${this.formatNGN(t.freeRemaining)}</strong> for FREE Delivery`}</div><div class="progress-track"><div class="progress-fill" style="width:${t.freePct}%"></div></div><form id="promo-form" class="search-form" style="margin-bottom:0.8rem"><input id="promo-input" placeholder="Promo (SUMMER10)" value="${this.esc(this.state.promoCode||"")}" /><button class="btn">Apply</button></form>${this.state.promoCode?`<p class="small">Code: <strong>${this.esc(this.state.promoCode)}</strong> <button type="button" data-action="remove-promo" style="background:none;border:0;text-decoration:underline;cursor:pointer">Remove</button></p>`:""}<div class="summary-row"><span>Subtotal</span><span>${this.formatNGN(t.subtotal)}</span></div>${t.discount>0?`<div class="summary-row"><span>Discount</span><span>−${this.formatNGN(t.discount)}</span></div>`:""}<div class="summary-row"><span>Delivery</span><span>${t.shipping===0?"FREE":this.formatNGN(t.shipping)}</span></div><div class="summary-row summary-total"><span>Total</span><span>${this.formatNGN(t.total)}</span></div><a href="#/checkout" class="btn btn-cta" style="width:100%;margin-top:0.8rem" data-action="nav" data-route="checkout">Checkout</a></div></div></div></section>`;
  };

  window.SW.renderCheckoutSummary = function () {
    const d = this.state.checkoutDraft, t = this.getTotals(d.state, d.method);
    return `<h2>Order Summary</h2>${this.state.cart.map((i)=>`<div class="summary-row"><span>${this.esc(this.getProduct(i.id).name)} × ${i.qty}</span><span>${this.formatNGN(this.getProduct(i.id).price*i.qty)}</span></div>`).join("")}${t.discount>0?`<div class="summary-row"><span>Discount</span><span>−${this.formatNGN(t.discount)}</span></div>`:""}<div class="summary-row"><span>Delivery (${this.esc(d.state)})</span><span>${t.shipping===0?"FREE":this.formatNGN(t.shipping)}</span></div><div class="summary-row summary-total"><span>Total Due</span><span>${this.formatNGN(t.total)}</span></div>`;
  };

  window.SW.renderCheckout = function () {
    if (this.state.lastOrder && !this.state.cart.length) {
      const o = this.state.lastOrder, msg = `Order ${o.id}\nName: ${o.name}\nPhone: ${o.phone}\nAddress: ${o.address}, ${o.state}\nPayment: ${o.payment}\nTotal: ${this.formatNGN(o.total)}\n${o.lines.join("\n")}`;
      return `<section class="section"><div class="container summary-box" style="max-width:600px"><span class="eyebrow">Order ${this.esc(o.id)}</span><h1>Thank You, ${this.esc(o.name)}</h1><p class="muted">Total: ${this.formatNGN(o.total)}. ${o.payment==="gateway"?"Paystack/Flutterwave popup connects here in production.":"Confirm on WhatsApp below."}</p><a class="btn btn-wa" href="${this.waLink(msg)}" target="_blank" rel="noopener noreferrer">Send Order on WhatsApp</a></div></section>`;
    }
    if (!this.state.cart.length) return this.renderCart();
    const d = this.state.checkoutDraft;
    return `<section class="section"><div class="container"><span class="eyebrow">Checkout</span><h1 class="section-title">Delivery &amp; Payment</h1><form id="checkout-form" class="cart-layout"><div class="summary-box" style="display:grid;gap:0.8rem"><div class="field"><label for="co-name">Full Name *</label><input id="co-name" required value="${this.esc(d.name)}" /></div><div class="field"><label for="co-phone">WhatsApp / Phone *</label><input id="co-phone" type="tel" required placeholder="+234 904 347 8732" value="${this.esc(d.phone)}" /></div><div class="field"><label for="co-address">Address *</label><input id="co-address" required value="${this.esc(d.address)}" /></div><div class="field"><label for="co-state">State *</label><select id="co-state">${STATES.map((s)=>`<option value="${this.esc(s)}" ${d.state===s?"selected":""}>${this.esc(s)}</option>`).join("")}</select></div><div class="field"><label for="co-method">Delivery</label><select id="co-method"><option value="standard">Standard (Lagos ₦4.5k / Other ₦7.5k)</option><option value="express">Express Lagos (₦8,000)</option><option value="pickup">Atelier Pickup (FREE)</option></select></div><div class="field"><label for="co-payment">Payment</label><select id="co-payment"><option value="transfer">Bank Transfer</option><option value="pod">Pay on Delivery</option><option value="gateway">Card via Paystack / Flutterwave (Placeholder)</option></select></div><button type="submit" class="btn btn-cta">Complete Order</button></div><div id="checkout-summary-box" class="summary-box">${this.renderCheckoutSummary()}</div></form></div></section>`;
  };

  window.SW.renderContact = function () {
    return `<section class="section"><div class="container grid-2"><div class="summary-box"><h1>Contact Concierge</h1><p><strong>WhatsApp:</strong> ${this.esc(CONFIG.whatsappDisplay)}</p><p><strong>Email:</strong> <a href="mailto:${this.esc(CONFIG.email)}" style="text-decoration:underline">${this.esc(CONFIG.email)}</a></p><p><strong>IG:</strong> ${this.esc(CONFIG.instagram)}</p><a class="btn btn-wa" href="${this.waLink("Hello Summer Wears!")}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div><form id="contact-form" class="summary-box" style="display:grid;gap:0.8rem"><div class="field"><label for="ct-name">Name *</label><input id="ct-name" required /></div><div class="field"><label for="ct-email">Email *</label><input id="ct-email" type="email" required /></div><div class="field"><label for="ct-msg">Message *</label><textarea id="ct-msg" rows="3" required></textarea></div><button class="btn btn-cta">Send Message</button></form></div></section>`;
  };

  window.SW.render = function () {
    const map = { home:()=>this.renderHome(), shop:()=>this.renderShop(), product:()=>this.renderProduct(), cart:()=>this.renderCart(), checkout:()=>this.renderCheckout(), about:()=>this.renderAbout(), contact:()=>this.renderContact(), lookbook:()=>this.renderLookbook() };
    document.getElementById("app-root").innerHTML = (map[this.state.route] || map.home)();
    this.updateBadges(); this.renderDrawer();
  };
  window.SW.closeOverlays = function () { ["cart-drawer","search-modal","signin-modal","qv-modal","mobile-nav"].forEach((id)=>document.getElementById(id)?.classList.add("hidden")); };
  window.SW.navigate = function (r, id = null) {
    this.state.route = r; this.state.productId = id;
    if (r==="product" && id) { const p = this.getProduct(id); this.state.pdp = { size: p.sizes[0], color: p.colors[0], qty: 1, imgIndex: 0 }; }
    history.pushState(null, "", id ? `#/${r}/${id}` : `#/${r}`); this.closeOverlays(); this.render(); window.scrollTo(0, 0);
  };
  window.SW.syncHash = function () {
    const p = location.hash.replace(/^#\/?/, "").split("/");
    this.state.route = ["home","shop","product","cart","checkout","about","contact","lookbook"].includes(p[0]) ? p[0] : "home";
    this.state.productId = this.state.route === "product" ? p[1] || "sw-01" : null; this.render();
  };

  window.SW.init = function () {
    window.addEventListener("hashchange", () => this.syncHash());
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") this.closeOverlays(); });
    document.addEventListener("click", (e) => {
      if (["cart-drawer","search-modal","signin-modal","qv-modal"].includes(e.target.id)) return this.closeOverlays();
      const el = e.target.closest("[data-action]"); if (!el) return;
      const a = el.dataset.action;
      if (a==="nav") { e.preventDefault(); if (el.dataset.cat) { this.state.filters.category = el.dataset.cat; this.state.filters.wishOnly = false; } this.navigate(el.dataset.route, el.dataset.id || null); }
      else if (a==="nav-wishlist") { e.preventDefault(); this.state.filters.wishOnly = !this.state.filters.wishOnly; this.navigate("shop"); }
      else if (a==="home-cat") { this.state.homeCat = el.dataset.cat; document.querySelectorAll(".tab-pill").forEach((b)=>b.classList.toggle("active", b.dataset.cat===el.dataset.cat)); const g=document.getElementById("home-showcase-grid"); if(g) g.innerHTML=this.renderHomeShowcase(); }
      else if (a==="quick-view") { const p=this.getProduct(el.dataset.id); this.state.qvId=p.id; this.state.qvSize=p.sizes[0]; this.state.qvColor=p.colors[0]; this.renderQuickView(); document.getElementById("qv-modal")?.classList.remove("hidden"); }
      else if (a==="qv-size") { this.state.qvSize = el.dataset.val; this.renderQuickView(); }
      else if (a==="qv-color") { this.state.qvColor = el.dataset.val; this.renderQuickView(); }
      else if (a==="qv-add") { this.addToCart(this.state.qvId, this.state.qvSize, this.state.qvColor, 1); this.closeOverlays(); document.getElementById("cart-drawer")?.classList.remove("hidden"); this.renderDrawer(); }
      else if (a==="toggle-signin") { this.renderSignInModal(); document.getElementById("signin-modal")?.classList.remove("hidden"); }
      else if (a==="signout") { this.signOutUser(); this.closeOverlays(); this.render(); }
      else if (a==="toggle-menu") document.getElementById("mobile-nav")?.classList.toggle("hidden");
      else if (a==="toggle-search") { document.getElementById("search-modal")?.classList.remove("hidden"); document.getElementById("global-search-input")?.focus(); }
      else if (a==="toggle-cart") { this.renderDrawer(); document.getElementById("cart-drawer")?.classList.remove("hidden"); }
      else if (a==="close-overlays") this.closeOverlays();
      else if (a==="toggle-wish") { this.toggleWishlist(el.dataset.id); this.render(); }
      else if (a==="quick-add") { this.addToCart(el.dataset.id); this.renderDrawer(); }
      else if (a==="pdp-thumb") { this.state.pdp.imgIndex = Number(el.dataset.index); this.render(); }
      else if (a==="pdp-size") { this.state.pdp.size = el.dataset.val; this.render(); }
      else if (a==="pdp-color") { this.state.pdp.color = el.dataset.val; this.render(); }
      else if (a==="pdp-qty") { this.state.pdp.qty = Math.max(1, this.state.pdp.qty + Number(el.dataset.delta)); this.render(); }
      else if (a==="pdp-add") { const p=this.getProduct(el.dataset.id); this.addToCart(p.id, this.state.pdp.size||p.sizes[0], this.state.pdp.color||p.colors[0], this.state.pdp.qty); document.getElementById("cart-drawer")?.classList.remove("hidden"); this.renderDrawer(); }
      else if (a==="cart-qty") { this.updateCartQty(Number(el.dataset.index), Number(el.dataset.delta)); this.state.route==="cart"?this.render():this.renderDrawer(); }
      else if (a==="cart-remove") { this.removeCartItem(Number(el.dataset.index)); this.render(); }
      else if (a==="remove-promo") { this.removePromo(); this.render(); }
      else if (a==="reset-filters") { this.state.filters = { query:"", category:"All", price:"all", size:"All", gender:"All", sort:"featured", wishOnly:false }; this.render(); }
    });
    document.addEventListener("input", (e) => {
      if (e.target.id==="shop-search") { this.state.filters.query = e.target.value; const w=document.getElementById("shop-grid-wrap"); if(w) w.innerHTML=this.renderShopGrid(); }
      else if (["co-name","co-phone","co-address"].includes(e.target.id)) this.state.checkoutDraft[e.target.id.slice(3)] = e.target.value;
    });
    document.addEventListener("change", (e) => {
      const map = { "filter-cat":"category","filter-price":"price","filter-size":"size","filter-gender":"gender","filter-sort":"sort" };
      if (map[e.target.id]) { this.state.filters[map[e.target.id]] = e.target.value; const w=document.getElementById("shop-grid-wrap"); if(w) w.innerHTML=this.renderShopGrid(); }
      else if (["co-state","co-method","co-payment"].includes(e.target.id)) { this.state.checkoutDraft[e.target.id.slice(3)] = e.target.value; const b=document.getElementById("checkout-summary-box"); if(b) b.innerHTML=this.renderCheckoutSummary(); }
    });
    document.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (e.target.id==="signin-form") {
        const name=document.getElementById("si-name").value.trim(), email=document.getElementById("si-email").value.trim(), prefs=document.getElementById("si-prefs").value;
        this.signInUser(name, email, prefs);
        const res = await this.sendFormspree({ type:"VIP Sign In", name, email, prefs });
        this.toast(res.ok ? "Signed in & subscribed!" : "Signed in locally (paste Formspree ID to sync)");
        this.closeOverlays(); this.render();
      } else if (e.target.id==="global-search-form") { this.state.filters.query = document.getElementById("global-search-input").value; this.navigate("shop"); }
      else if (e.target.id==="promo-form") { this.toast(this.applyPromo(document.getElementById("promo-input").value) ? "Promo applied!" : "Try SUMMER10"); this.render(); }
      else if (e.target.id==="checkout-form") {
        const d=this.state.checkoutDraft, t=this.getTotals(d.state, d.method), lines=this.state.cart.map((i)=>`- ${this.getProduct(i.id).name} (${i.size}) x${i.qty}`);
        this.state.lastOrder = { id:"SW-"+Date.now().toString().slice(-6), ...d, total:t.total, lines };
        await this.sendFormspree({ type:"New Order", ...this.state.lastOrder });
        this.clearCart(); this.render();
      } else if (e.target.id==="contact-form") {
        const res = await this.sendFormspree({ type:"Contact Inquiry", name:document.getElementById("ct-name").value, email:document.getElementById("ct-email").value, message:document.getElementById("ct-msg").value });
        e.target.reset();
        this.toast(res.ok ? "Message sent to our email!" : "Saved! Add Formspree URL or use WhatsApp.");
      }
    });
    this.syncHash();
  };
  document.addEventListener("DOMContentLoaded", () => window.SW.init());
})();