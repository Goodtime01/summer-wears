(function () {
  const { CONFIG } = window.SW_SITE;
  const { PRODUCTS } = window.SW_ITEMS;
  const load = (k, d) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  window.SW = {
    state: {
      route: "home", productId: null, homeCat: "All", qvId: null, qvSize: "", qvColor: "",
      cart: load("sw_cart_v1", []), wishlist: load("sw_wishlist_v1", []), promoCode: load("sw_promo_v1", null),
      user: load("sw_user_v1", null),
      filters: { query: "", category: "All", price: "all", size: "All", gender: "All", sort: "featured", wishOnly: false },
      pdp: { size: "", color: "", qty: 1, imgIndex: 0 },
      checkoutDraft: { name: "", phone: "", address: "", state: "Lagos", method: "standard", payment: "transfer" },
      lastOrder: null
    },
    esc(s) { return String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"); },
    formatNGN(n) { return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(Number(n) || 0); },
    waLink(msg) { return `https://wa.me/${CONFIG.whatsappRaw}?text=${encodeURIComponent(msg)}`; },
    getProduct(id) { return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0]; },
    toast(msg) {
      const el = document.getElementById("toast"); if (!el) return;
      el.textContent = msg; el.classList.add("show");
      clearTimeout(this._t); this._t = setTimeout(() => el.classList.remove("show"), 2600);
    },
    async sendFormspree(payload) {
      const url = CONFIG.formspreeUrl || "";
      if (!url || url.includes("YOUR_FORMSPREE_ID")) return { ok: false, placeholder: true };
      try {
        const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(payload) });
        return { ok: r.ok, placeholder: false };
      } catch { return { ok: false, placeholder: false }; }
    },
    updateBadges() {
      document.getElementById("cart-count").textContent = String(this.state.cart.reduce((s, i) => s + i.qty, 0));
      document.getElementById("wish-count").textContent = String(this.state.wishlist.length);
      const vb = document.getElementById("vip-btn");
      if (vb) vb.textContent = this.state.user ? `VIP: ${this.state.user.name.split(" ")[0]}` : "Sign In";
    },
    signInUser(name, email, prefs) {
      this.state.user = { name, email, prefs };
      if (name && !this.state.checkoutDraft.name) this.state.checkoutDraft.name = name;
      save("sw_user_v1", this.state.user); this.updateBadges();
    },
    signOutUser() { this.state.user = null; save("sw_user_v1", null); this.updateBadges(); this.toast("Signed out"); },
    addToCart(id, size, color, qty = 1) {
      const p = this.getProduct(id), sz = size || p.sizes[0], cl = color || p.colors[0];
      const ex = this.state.cart.find((i) => i.id === p.id && i.size === sz && i.color === cl);
      if (ex) ex.qty += qty; else this.state.cart.push({ id: p.id, size: sz, color: cl, qty });
      save("sw_cart_v1", this.state.cart); this.updateBadges(); this.toast(`${p.name} added to bag`);
    },
    updateCartQty(idx, d) {
      const it = this.state.cart[idx]; if (!it) return;
      it.qty += d; if (it.qty <= 0) this.state.cart.splice(idx, 1);
      save("sw_cart_v1", this.state.cart); this.updateBadges();
    },
    removeCartItem(idx) { this.state.cart.splice(idx, 1); save("sw_cart_v1", this.state.cart); this.updateBadges(); },
    clearCart() { this.state.cart = []; this.state.promoCode = null; save("sw_cart_v1", []); save("sw_promo_v1", null); this.updateBadges(); },
    toggleWishlist(id) {
      const i = this.state.wishlist.indexOf(id);
      if (i > -1) { this.state.wishlist.splice(i, 1); this.toast("Removed from wishlist"); }
      else { this.state.wishlist.push(id); this.toast("Saved to wishlist"); }
      save("sw_wishlist_v1", this.state.wishlist); this.updateBadges();
    },
    applyPromo(code) {
      const k = String(code || "").trim().toUpperCase();
      if (!CONFIG.promos[k]) return false;
      this.state.promoCode = k; save("sw_promo_v1", k); return true;
    },
    removePromo() { this.state.promoCode = null; save("sw_promo_v1", null); },
    getTotals(stateName = "Lagos", method = "standard") {
      const subtotal = this.state.cart.reduce((s, i) => s + this.getProduct(i.id).price * i.qty, 0);
      const discount = Math.round(subtotal * (this.state.promoCode ? CONFIG.promos[this.state.promoCode] || 0 : 0));
      const afterDiscount = Math.max(0, subtotal - discount);
      let shipping = 0;
      if (afterDiscount > 0 && afterDiscount < CONFIG.freeDeliveryThreshold) {
        shipping = method === "pickup" ? 0 : method === "express" ? CONFIG.fees.express : stateName === "Lagos" ? CONFIG.fees.lagos : CONFIG.fees.interstate;
      }
      return { subtotal, discount, afterDiscount, shipping, total: afterDiscount + shipping, freeRemaining: Math.max(0, CONFIG.freeDeliveryThreshold - afterDiscount), freePct: Math.min(100, Math.round((afterDiscount / CONFIG.freeDeliveryThreshold) * 100)) };
    }
  };
})();