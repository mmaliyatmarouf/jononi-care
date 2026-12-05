/* ==========================================================================
   Profile UI mock (Round 1 frontend mockup only).
   --------------------------------------------------------------------------
   Prototype-only. There is no backend, database or API in this project.
   The profile shown here is sample data. Anything you edit is kept only in
   this browser's localStorage and is never sent anywhere or logged.
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'jc_profile_v1';

  const DEFAULT_PROFILE = {
    personal: {
      fullName: 'রুমানা আক্তার',
      photo: '',
      dob: '1998-02-14',
      mobile: '01712345678',
      email: 'rumana@example.com'
    },
    addresses: [
      {
        id: 'addr1',
        label: 'বাড়ি',
        street: '১২/এ, রোড ৫',
        area: 'ধানমন্ডি',
        city: 'ঢাকা',
        postalCode: '1209',
        isDefault: true
      }
    ],
    medical: {
      bloodType: 'B+',
      allergies: ['পেনিসিলিন'],
      conditions: '',
      medications: 'আয়রন ও ক্যালসিয়াম',
      weeksPregnant: 28,
      dueDate: '2027-02-27',
      doctor: 'ডা. ফারজানা আহমেদ'
    },
    emergency: {
      name: 'আরিফ হোসেন',
      relation: 'স্বামী',
      phone: '01812345678'
    }
  };

  const clone = value => JSON.parse(JSON.stringify(value));
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  function readProfile() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_PROFILE);
      const parsed = JSON.parse(raw);
      return {
        ...clone(DEFAULT_PROFILE),
        ...parsed,
        personal: { ...DEFAULT_PROFILE.personal, ...(parsed.personal || {}) },
        medical: { ...DEFAULT_PROFILE.medical, ...(parsed.medical || {}) },
        emergency: { ...DEFAULT_PROFILE.emergency, ...(parsed.emergency || {}) },
        addresses: Array.isArray(parsed.addresses) && parsed.addresses.length
          ? parsed.addresses
          : clone(DEFAULT_PROFILE.addresses)
      };
    } catch (error) {
      return clone(DEFAULT_PROFILE);
    }
  }

  function writeProfile(profile) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      return true;
    } catch (error) {
      return false;
    }
  }

  window.ProfileService = {
    async getProfile() {
      await wait(260);
      return readProfile();
    },

    async saveProfile(profile) {
      await wait(320);
      if (!writeProfile(profile)) {
        throw new Error('Profile storage is unavailable');
      }
      return clone(profile);
    },

    // Useful for demos/tests. Not linked from the UI.
    async resetProfile() {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        // Storage may be unavailable; the in-memory default still works.
      }
      return clone(DEFAULT_PROFILE);
    }
  };
})();
