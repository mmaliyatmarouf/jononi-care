# জননী Care (jononi-care)
AI assisted Maternal and Newborn Health Optimizer 

Built for Aethermind 2026 – The National Innovation Challenge (BRAC University Computer Club).

Category: Medical & Healthcare

SDG alignment: Target 3

Live prototype: [https://mmaliyatmarouf.github.io/jononi-care/]

# What this is?
Pregnancy and early-childhood health data in Bangladesh is scattered across clinics, labs and paper. A mother's record and her baby's record are rarely connected, and test reports are hard for families to understand.

জননী Care is a connected mother-and-baby health record with clinician-reviewed AI support, designed Bangla-first. (AI supports clinicians. It does not diagnose.)

# Project status (Round 1)
This repository currently contains only the static Round 1 frontend mockup and documentation.

There is no backend, no database and no AI/ML code. No API calls are made.

All people, doctors, hospitals, reports and values shown are fictional demo data.

The "AI" features (report analysis, summaries, trend flags, chatbot, voice input) are simulated with hardcoded data and scripted responses to demonstrate the intended user flow.

The QR code is decorative and not scannable.

# Demo walkthrough

Open the live link (or index.html) in a phone-sized window.

Mother view (default)

1. Home → tap রিপোর্ট বুঝুন (Understand a report). Watch the simulated analysis, the Bangla explanation and the flagged trend, then tap Add to record.
2. রেকর্ড (Records) → switch between mother and baby (separate Health IDs, linked). View vaccines and growth chart.
3. Records → QR for doctor → try Revoke access.
4. AI সহকারী (chat) → try "পেঁপে খাওয়া যাবে?" or "Can I eat papaya?".
5. শিক্ষা (Learn) → myth vs fact. SOS → simulated emergency flow. বাজার (Shop) and মানসিক সুস্থতা (Wellness).

Clinician view (toggle চিকিৎসক at the top)

1. Open Rumana Akter → the haemoglobin trend flag now includes the report you just added.
2. Confirm or Dismiss the flag (clinician decides).
3. নোট (Note) → Structure note → edit → Save to patient record.

Use the বাং / EN toggle to switch language.

Runs locally.

git clone [https://github.com/mmaliyatmarouf/jononi-care.git]

cd [jononi-care]

open index.html in a browser

# Files: 

index.html: Page structure

style.css: Styling

app.js: Frontend logic and hardcoded demo data

logo.png: Logo and favicon

LICENSE: MIT License

# AI and third-party tools used (disclosure)
Claude (Anthropic) was used to help write app.js and parts of style.css and index.html.

Canva was used to create an exterior design for the page.

chatgpt was used to collect the mock-up data.

Logo / images: 

Google Fonts (DM Sans, Hind Siliguri, Noto Serif Bengali) are loaded from Google's servers.

Icons are inline SVG paths defined in app.js.

No external AI APIs, libraries or frameworks are used in this prototype.

# Team
Name:  Cheledhora

University: BRAC University	(all members)

1. Maliha Ferdaws        (leader)
2. Arnab Saha            (member)
3. Rasmiya Rahman Toni   (member)
4. Maliyat Binte Marouf (member)


# License

Released under the MIT License.


