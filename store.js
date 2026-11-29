(function () {
  const { CONFIG, PRODUCTS } = window.SW_DATA;
  const load = (k, fallback) => {
    try { const raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : fallback; }
    catch { return fallback; }
  };
  const save = (k, val) => {
    try { localStorage.setItem(k, JSON.stringify(val)); } catch { /* ignore */ }
  };

  window.SW = {
    state: {
      route: "home",
      productId: null,
      homeCategory: "All",
      quickViewId: null,
      qvSize: "",
      qvColor: "",
      cart: load("sw_cart_v1", []),
      wishlist: load("sw_wishlist_v1", []),
      promoCode: load("sw_promo_v1", null),
      user: load("sw_user_v1", null),
      filters: { query: "", category: "All", price: "all", size: "All", gender: "All", sort: "featured", wishOnly: false },
      pdp: { size: "", color: "", qty: 1, imgIndex: 0 },
      checkoutDraft: { name: "", phone: "", address: "", state: "Lagos", method: "standard", payment: "transfer" },
      lastOrder: null
    },

    esc(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    },

    formatNGN(amount) {
      return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(Number(amount) || 0);
    },

    waLink(message) {
      return `https://wa.me/${CONFIG.whatsappRaw}?text=${encodeURIComponent(message)}`;
    },

    getProduct(id) {
      return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
    },

    toast(msg) {
      const el = document.getElementById("toast");
      if (!el) return;
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
    },

    updateBadges() {
      const cartCount = this.state.cart.reduce((s, i) => s + i.qty, 0);
      const cEl = document.getElementById("cart-count");
      const wEl = document.getElementById("wish-count");
      const sEl = document.getElementById("header-signin-btn");
      if (cEl) cEl.textContent = String(cartCount);
      if (wEl) wEl.textContent = String(this.state.wishlist.length);
      if (sEl) {
        if (this.state.user?.email) {
          const label = this.state.user.name || this.state.user.email.split("@")[0];
          sEl.textContent = `VIP · ${label}`;
          sEl.classList.add("signed-in");
        } else {
          sEl.textContent = "Sign In";
          sEl.classList.remove("signed-in");
        }
      }
    },

    signIn(email, name = "", pref = "All Drops") {
      const cleanEmail = String(email || "").trim().toLowerCase();
      if (!cleanEmail) return false;
      this.state.user = {
        email: cleanEmail,
        name: String(name || "").trim(),
        pref: String(pref || "All Drops"),
        signedInAt: new Date().toISOString()
      };
      if (!this.state.checkoutDraft.name && this.state.user.name) {
        this.state.checkoutDraft.name = this.state.user.name;
      }
      save("sw_user_v1", this.state.user);
      this.updateBadges();
      return true;
    },

    signOut() {
      this.state.user = null;
      save("sw_user_v1", null);
      this.updateBadges();
    },

    addToCart(productId, size, color, qty = 1) {
      const p = this.getProduct(productId);
      const selSize = size || p.sizes[0];
      const selColor = color || p.colors[0];
      const existing = this.state.cart.find((i) => i.id === p.id && i.size === selSize && i.color === selColor);
      if (existing) existing.qty += qty;
      else this.state.cart.push({ id: p.id, size: selSize, color: selColor, qty });
      save("sw_cart_v1", this.state.cart);
      this.updateBadges();
      this.toast(`${p.name} added to bag`);
    },

    updateCartQty(index, delta) {
      const item = this.state.cart[index];
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) this.state.cart.splice(index, 1);
      save("sw_cart_v1", this.state.cart);
      this.updateBadges();
    },

    removeCartItem(index) {
      this.state.cart.splice(index, 1);
      save("sw_cart_v1", this.state.cart);
      this.updateBadges();
    },

    clearCart() {
      this.state.cart = [];
      this.state.promoCode = null;
      save("sw_cart_v1", []);
      save("sw_promo_v1", null);
      this.updateBadges();
    },

    toggleWishlist(id) {
      const idx = this.state.wishlist.indexOf(id);
      if (idx > -1) { this.state.wishlist.splice(idx, 1); this.toast("Removed from wishlist"); }
      else { this.state.wishlist.push(id); this.toast("Saved to wishlist"); }
      save("sw_wishlist_v1", this.state.wishlist);
      this.updateBadges();
    },

    applyPromo(code) {
      const clean = String(code || "").trim().toUpperCase();
      if (!CONFIG.promos[clean]) return false;
      this.state.promoCode = clean;
      save("sw_promo_v1", clean);
      return true;
    },

    removePromo() {
      this.state.promoCode = null;
      save("sw_promo_v1", null);
    },

    getTotals(stateName = "Lagos", method = "standard") {
      const subtotal = this.state.cart.reduce((sum, item) => sum + this.getProduct(item.id).price * item.qty, 0);
      const rate = this.state.promoCode ? CONFIG.promos[this.state.promoCode] || 0 : 0;
      const discount = Math.round(subtotal * rate);
      const afterDiscount = Math.max(0, subtotal - discount);
      let shipping = 0;
      if (afterDiscount > 0 && afterDiscount < CONFIG.freeDeliveryThreshold) {
        if (method === "pickup") shipping = CONFIG.fees.pickup;
        else if (method === "express") shipping = CONFIG.fees.express;
        else shipping = stateName === "Lagos" ? CONFIG.fees.lagos : CONFIG.fees.interstate;
      }
      return {
        subtotal, discount, afterDiscount, shipping,
        total: afterDiscount + shipping,
        freeRemaining: Math.max(0, CONFIG.freeDeliveryThreshold - afterDiscount),
        freePct: Math.min(100, Math.round((afterDiscount / CONFIG.freeDeliveryThreshold) * 100))
      };
    }
  };
})();