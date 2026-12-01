# WeAct Global Website — Required Client Information & Go-Live Checklist

Prepared by **Jayant Systems** for **WeAct Global Solutions (OPC) Pvt. Ltd.** (`weactglobal.com`).  
All 7 website routes, forms, UTM attribution tracking, DPDP Act 2023 compliance, and corporate credentials are built and verified locally. The items below are the **exact inputs, written approvals, and credentials required from Neeraj Juneja / Jayant** before pointing `weactglobal.com` live.

---

## 1. Mandatory Sign-Offs Before Publishing Live

| # | Item | Current Status on Site | Required from Neeraj |
|---|---|---|---|
| 1 | **Public office address** | Using registered address from Company Profile PDF: `1/51, Third Floor, WHS Kirti Nagar Industrial Area, Kirti Nagar Furniture Market, New Delhi 110015` | Confirm whether to keep Kirti Nagar registered address, or show Moti Nagar / Rohini office instead. |
| 2 | **Enquiry delivery email** | Configured as `neeraj@weactglobal.com` | Confirm this inbox receives enquiries and is checked daily. |
| 3 | **WhatsApp & Call number** | Configured as `+91 98992 07285` (`wa.me/919899207285`) | Confirm this is the exact WhatsApp Business / phone number for leads. |
| 4 | **Baseline proof figures sign-off** | Published from Company Profile PDF: `3,200+` trained field staff, `585+` cities, `10,000+` PIN codes, `1M+` verifications delivered, `ISO 9001:2015` certified, `48-72 hour` turnaround (per SLA). | Confirm in writing that all 6 figures are approved for public website use. |
| 5 | **Regional coverage zones** | Showing `North Zone`, `South Zone`, and `East Zone` (matching Company Profile Page 3). | Confirm whether **West / Central India** (e.g. Mumbai, Pune, Ahmedabad, Indore) should also be listed as a primary zone, and confirm exact hub cities for each zone. |

---

## 2. Written Permissions Required Before Adding Optional Social Proof

**Strict rule currently enforced:** Zero client names, logos, testimonials, or contextual performance percentages appear on the public website today. Add them **only** after written approval is received for each item:

- [ ] **Client names & logos (written approval per client):** IndiaFirst Life Insurance, Future Generali Life, Rubix Data Sciences, Dun & Bradstreet, Runpaisa, IndusInd Bank, Bank of Maharashtra, TATA Communications, KEI, Dr. Reddy's, G-Track, Cenit Advisory, Aramex, DHL.
- [ ] **Client testimonials (written consent from the named individuals/companies):**
  - Samir Modi (Co-Founder & CFO, Rubix Data Sciences)
  - Shashank (Director, Thronepe & Runpaisa)
- [ ] **Contextual performance metrics (written approval + required context note):**
  - `98%` SLA adherence
  - `78%` verifications under 24-hour TAT
  - `95%` client satisfaction score
  - `9,000+` monthly support calls (TATA Communications)

---

## 3. Visual & Brand Assets to Upgrade Stand-In Media

Currently, the site uses 3 editorial stand-in photographs (`public/images/field-verification.jpg`, `public/images/merchant-audit.jpg`, `public/images/field-it-engineer.jpg`) and a raster `.jpg` logo (`public/weact-logo.jpg`).

- [ ] **High-resolution vector logo (`.svg` or transparent `.png`):** Replaces the small `public/weact-logo.jpg` so the header and footer brand mark render razor-sharp on retina screens.
- [ ] **Real WeAct field photography (optional but strongly recommended for B2B trust):**
  - 1 photo of a WeAct field executive / team (replaces `public/images/field-verification.jpg`)
  - 1 photo of an audit / merchant inspection or office desk (replaces `public/images/merchant-audit.jpg`)
  - 1 photo of an onsite IT support engineer (replaces `public/images/field-it-engineer.jpg`)
- [ ] **Final Vendor Empanelment PDF:** Currently wired to `public/WeAct_Global_Company_Profile_Vendor_Empanelment.pdf` (5-page profile sent on 22 Nov). Confirm this is the final version to distribute publicly behind the `/company-profile` gate form (note: page 4 of that PDF lists client names & testimonials — confirm Neeraj wants those inside the downloadable PDF).
- [ ] **ISO 9001:2015 Certificate scan / number (optional):** If Neeraj wants procurement teams to verify certificate validity directly.

---

## 4. Technical & Analytics Credentials for Go-Live (Netlify + DNS)

| # | Credential / Access | Purpose | Owner |
|---|---|---|---|
| 1 | **Domain DNS access for `weactglobal.com`** (registrar login or DNS manager contact) | Point `weactglobal.com` and `www.weactglobal.com` to Netlify with automatic HTTPS | Neeraj |
| 2 | **Netlify deployment & Forms notification email** | Enables Netlify Forms CSV exportable **enquiry log** (for 10% commission tracking) + instant email alerts on every submission | Jayant |
| 3 | **Resend API Key (`RESEND_API_KEY`) + verified sending domain (`enquiries@weactglobal.com`)** *(optional backup to Netlify Forms)* | Enables direct transactional email delivery from `/api/enquiry` | Jayant |
| 4 | **Google Analytics 4 Measurement ID (`NEXT_PUBLIC_GA4_ID`)** | Tracks `form_submit`, `profile_download`, `whatsapp_click`, `call_click` | Jayant |
| 5 | **LinkedIn Insight Tag Partner ID (`NEXT_PUBLIC_LINKEDIN_PARTNER_ID`)** | Tracks LinkedIn campaign attribution alongside first-touch UTM tags | Jayant / LinkedIn Partner |
| 6 | **LinkedIn UTM Tracking Sheet** | Maps `utm_source=linkedin`, `utm_medium`, `utm_campaign=wk01..wk06`, `utm_content` back to Netlify's enquiry log | Jayant / LinkedIn Partner |

---

## 5. Commercial & Operational Gate Items (Internal — Jayant)

- [ ] Advance payment received (`WAJS/2026-27/001` — ₹15,000) and written WhatsApp confirmation of the 10% performance commission terms.
- [ ] LinkedIn partner access to Neeraj's personal profile and `linkedin.com/company/weact-global` (and deactivation of duplicate company page `we-act-global-solutions-pvt-ltd`).
- [ ] End-to-end live test on `weactglobal.com` after Netlify deploy: visit tagged UTM URL → browse 2 pages → submit enquiry → confirm email arrives within 1 minute and all UTM columns appear in Netlify Forms CSV export.
