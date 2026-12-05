# জননী Care (jononi-care)

AI assisted Maternal and Newborn Health Optimizer

Built for **Aethermind 2026 – The National Innovation Challenge** (BRAC University Computer Club).

- **Category:** Medical & Healthcare
- **SDG alignment:** Target 3.1 (reduce maternal mortality), supporting Target 3.2 (end preventable newborn deaths)
- **Live prototype:** https://mmaliyatmarouf.github.io/jononi-care/
- **Repository:** https://github.com/mmaliyatmarouf/jononi-care

---

## What this is

Pregnancy and early-childhood health data in Bangladesh is scattered across clinics, labs and paper. A mother's record and her baby's record are rarely connected, and test reports are hard for families to understand.

জননী Care is a connected mother-and-baby health record with clinician-reviewed AI support, designed Bangla-first. (AI supports clinicians. It does not diagnose.)

---

## Project status (Round 1)

**This repository contains only the static Round 1 frontend mockup and documentation.**

- There is **no backend, no database and no AI/ML code**. No API calls are made.
- All people, doctors, hospitals, reports, shops, orders, vouchers and values shown are **fictional demo data** hardcoded in the `mock/` folder.
- The files in `mock/` are frontend simulations. They return sample data after a short artificial delay so the screens can be demonstrated. Anything you change (profile edits, demo orders, vouchers) is kept only in your own browser's `localStorage`. Nothing is sent anywhere.
- The "AI" features (report analysis, summaries, trend flags, chatbot, voice input) are **simulated** with hardcoded data and scripted replies, to demonstrate the intended user flow. The chatbot picks a pre-written reply by keyword matching. The voice button is a visual demo.
- The SOS flow is a simulation. No call, message or location is sent. In a real emergency, call 999.
- The QR code is decorative and not scannable.
- Backend, database and AI code will be written only after the build phase opens on December 11, 2026, 12:00 PM.

---

## Demo walkthrough

Open the live link (or `index.html`) in a phone-sized window.

**Mother view (default)**

1. Home → tap রিপোর্ট বুঝুন (Understand a report). Watch the simulated analysis, the Bangla explanation and the flagged trend, then tap Add to record.
2. রেকর্ড (Records) → switch between mother and baby (separate Health IDs, linked). View vaccines and growth chart.
3. Records → QR for doctor → try Revoke access.
4. AI সহকারী (chat) → try "পেঁপে খাওয়া যাবে?" or "Can I eat papaya?".
5. শিক্ষা (Learn) → myth vs fact. SOS → simulated emergency flow. বাজার (Shop: shops, offers, orders, vouchers) and মানসিক সুস্থতা (Wellness).

**Clinician view (toggle চিকিৎসক at the top)**

1. Open Rumana Akter → the haemoglobin trend flag now includes the report you just added.
2. Confirm or Dismiss the flag (the clinician decides).
3. নোট (Note) → Structure note → edit → Save to patient record.

Use the বাং / EN toggle to switch language.

---

## Run locally

No install or build step is needed.

```bash
git clone https://github.com/mmaliyatmarouf/jononi-care.git
cd jononi-care
# then open index.html in a browser
```

---

## Files

```
index.html          Page structure
style.css           Styling
app.js              Frontend logic (screens, translation, scripted demo chat)
logo.png            Logo and favicon
LICENSE             MIT License
README.md           This file
mock/
  shop-data.js      Hardcoded sample shops, offers, vouchers and orders
  shop-mock.js      Frontend-only simulation of the shop screens (browser localStorage only)
  profile-mock.js   Frontend-only simulation of the profile screen (browser localStorage only)
  learn-data.js     Hardcoded sample articles for the Learn section
```

---

## AI and third-party tools used (disclosure)

**AI tools**
- **Claude (Anthropic):** used to help write `app.js`, parts of `style.css` and `index.html`, and the files in `mock/`, and to help write this README.
- **ChatGPT (OpenAI):** used to collect and generate the mock-up (sample) data.
- **Canva:** used to create the exterior design for the page.

**Images**
- Logo / images: <WRITE HERE: who made the logo, and whether it is AI-generated. Any image or video made fully by AI must carry a clear label or watermark.>

**Outside APIs, libraries and open-source tools**
- **Google Fonts** (DM Sans, Hind Siliguri, Noto Serif Bengali, SIL Open Font License) are loaded from Google's servers.
- Icons are inline SVG paths defined in `app.js`.
- The Learn section links to public WHO and NHS pages as sources. The article summaries are written for this demo and are educational only, not medical advice.
- **No external AI APIs, libraries or frameworks are used in this prototype.** No data is sent to any server.

---

## Team

**Team name:** Cheledhora

**University:** BRAC University (all members)

1. Maliha Ferdaws (leader)
2. Arnab Saha (member)
3. Rasmiya Rahman Toni (member)
4. Maliyat Binte Marouf (member)

---

## License

Released under the [MIT License](LICENSE).
