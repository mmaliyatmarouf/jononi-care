/* ==========================================================================
   Shop UI mock (Round 1 frontend mockup only).
   --------------------------------------------------------------------------
   Prototype-only. There is no backend, database or API in this project.
   This file just lets the Shop screens work on the demo data in
   mock/shop-data.js. Delays are simulated for the demo, and orders and voucher
   state are kept only in this browser's localStorage.
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.JC_SHOP_DATA || { shops: [], offers: [], orders: [], vouchers: [] };
  const KEYS = {
    orders: 'jc_orders_v1',
    usedVouchers: 'jc_used_vouchers_v1',
    savedVouchers: 'jc_saved_vouchers_v1'
  };

  // Optional test hook: open the page with ?shopError=shops to see the error UI.
  const forcedError = new URLSearchParams(window.location.search).get('shopError') || '';

  const clone = value => JSON.parse(JSON.stringify(value));
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  function read(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function toISODate(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function todayISO() {
    return toISODate(new Date());
  }

  function addDays(isoDate, days) {
    const date = new Date(`${isoDate}T12:00:00`);
    date.setDate(date.getDate() + days);
    return toISODate(date);
  }

  function isExpired(dateString) {
    if (!dateString) return false;
    return new Date(`${dateString}T23:59:59`).getTime() < Date.now();
  }

  function failIfRequested(kind) {
    if (forcedError === kind) {
      throw new Error(`Mock ${kind} service failure`);
    }
  }

  // Offers are vouchers too, so a code shown in Offers can be typed in the
  // voucher field or saved into "My Vouchers".
  function offerAsVoucher(offer) {
    return {
      code: offer.code,
      label: offer.title,
      labelEn: offer.titleEn,
      type: offer.type,
      value: offer.value,
      minSpend: offer.minSpend || 0,
      maxDiscount: offer.maxDiscount || 0,
      expiry: offer.validUntil,
      status: isExpired(offer.validUntil) ? 'expired' : 'active',
      source: 'offer'
    };
  }

  function normaliseStatus(voucher, usedCodes) {
    if (usedCodes.includes(voucher.code)) return 'used';
    if (voucher.status === 'used') return 'used';
    if (voucher.status === 'expired' || isExpired(voucher.expiry)) return 'expired';
    return 'active';
  }

  const ShopService = {
    async getShops() {
      failIfRequested('shops');
      await wait(420);
      return clone(DATA.shops);
    },

    async getShop(shopId) {
      await wait(220);
      return clone(DATA.shops.find(shop => shop.id === shopId) || null);
    },

    async getOffers() {
      failIfRequested('offers');
      await wait(460);
      return clone(DATA.offers);
    },

    async getOrders() {
      failIfRequested('orders');
      await wait(520);
      const stored = read(KEYS.orders, []);
      const all = [...stored, ...DATA.orders].map(order => ({
        ...order,
        items: clone(order.items || []),
        timeline: { ...(order.timeline || {}) }
      }));
      return all.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    },

    async getOrder(orderId) {
      const orders = await this.getOrders();
      return orders.find(order => order.id === orderId) || null;
    },

    async getVouchers() {
      failIfRequested('vouchers');
      await wait(380);
      const usedCodes = read(KEYS.usedVouchers, []);
      const savedCodes = read(KEYS.savedVouchers, []);
      const savedOffers = savedCodes
        .map(code => DATA.offers.find(offer => offer.code === code))
        .filter(Boolean)
        .map(offerAsVoucher);

      const seen = new Set();
      return [...DATA.vouchers, ...savedOffers]
        .filter(voucher => {
          if (seen.has(voucher.code)) return false;
          seen.add(voucher.code);
          return true;
        })
        .map(voucher => ({
          ...voucher,
          status: normaliseStatus(voucher, usedCodes)
        }));
    },

    async validateVoucher(code, subtotal) {
      await wait(280);
      const normalised = String(code || '').trim().toUpperCase();
      if (!normalised) return { ok: false, reason: 'empty' };

      const vouchers = await this.getVouchers();
      const offerVouchers = DATA.offers.map(offerAsVoucher);
      const seen = new Set();
      const pool = [...vouchers, ...offerVouchers].filter(voucher => {
        if (seen.has(voucher.code)) return false;
        seen.add(voucher.code);
        return true;
      });

      const voucher = pool.find(item => item.code === normalised);
      if (!voucher) return { ok: false, reason: 'invalid' };

      const status = normaliseStatus(voucher, read(KEYS.usedVouchers, []));
      if (status === 'used') return { ok: false, reason: 'used', voucher };
      if (status === 'expired') return { ok: false, reason: 'expired', voucher };
      if (subtotal < (voucher.minSpend || 0)) {
        return { ok: false, reason: 'min', minSpend: voucher.minSpend, voucher };
      }

      let discount = voucher.type === 'percent'
        ? Math.round((subtotal * voucher.value) / 100)
        : voucher.value;
      if (voucher.maxDiscount) discount = Math.min(discount, voucher.maxDiscount);
      discount = Math.max(0, Math.min(discount, subtotal));

      return { ok: true, voucher, discount };
    },

    async saveVoucher(code) {
      const normalised = String(code || '').trim().toUpperCase();
      const offer = DATA.offers.find(item => item.code === normalised);
      if (!offer) return { ok: false, reason: 'invalid' };

      const saved = read(KEYS.savedVouchers, []);
      if (!saved.includes(normalised)) {
        saved.push(normalised);
        write(KEYS.savedVouchers, saved);
      }
      return { ok: true, voucher: offerAsVoucher(offer) };
    },

    async markVoucherUsed(code) {
      const normalised = String(code || '').trim().toUpperCase();
      if (!normalised) return false;
      const used = read(KEYS.usedVouchers, []);
      if (!used.includes(normalised)) {
        used.push(normalised);
        write(KEYS.usedVouchers, used);
      }
      return true;
    },

    async createOrder(payload) {
      await wait(440);
      const date = todayISO();
      const now = new Date();
      const order = {
        id: `JC-${now.getFullYear()}-${String(now.getTime()).slice(-4)}`,
        date,
        shopId: payload.shopId || 'shop1',
        shopName: payload.shopName || 'জননী বাজার',
        shopNameEn: payload.shopNameEn || 'Jononi Shop',
        items: clone(payload.items || []),
        subtotal: payload.subtotal || 0,
        discount: payload.discount || 0,
        total: payload.total || 0,
        status: 'placed',
        timeline: { placed: date },
        eta: addDays(date, 4)
      };

      const stored = read(KEYS.orders, []);
      stored.unshift(order);
      write(KEYS.orders, stored);
      if (payload.voucherCode) await this.markVoucherUsed(payload.voucherCode);
      return clone(order);
    }
  };

  window.ShopService = ShopService;
})();
