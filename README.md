# VJ GST & Tax Consultancy website

A responsive, static website starter designed for GitHub Pages.

## Included
- Responsive black, gold and cream visual identity
- Services: GST registration & filing, ITR, accounting & bookkeeping, MSME/Udyam and TDS compliance
- GST estimate calculator
- WhatsApp enquiry form
- FAQ, local service areas and SEO metadata
- No build tools or paid hosting required

## 1. Personalise before publishing

Open `config.js` and replace the placeholders:

```js
window.VJ_SITE_CONFIG = {
  whatsappNumber: "919677880651", // country code + number, digits only
  phoneDisplay: "+91 96778 80651",
  email: "vj.gst.tax@gmail.com"
};
```

Also review `index.html` and update:
- The About section with accurate details about the practitioner and experience.
- Contact/service availability and any business address you want to publish.
- Any service descriptions that do not match the services actually offered.
- Add a real logo, profile photo, testimonials and credentials only when verified and authorised.

Do not publish an unverified GST Practitioner enrolment claim, professional qualification, client testimonial, office address or guarantee.

## 2. Test locally

Open `index.html` in a modern browser. Test:
- Navigation on mobile width
- GST calculator values
- Every service enquiry link
- WhatsApp form after configuring the number
- Phone and email display

The enquiry form opens a pre-filled WhatsApp message. It does not store submissions in a database. Do not ask clients to send PAN/Aadhaar scans, bank details, passwords or OTPs through the form.

## 3. Publish with GitHub Pages (free)

1. Sign in to GitHub and create a **public** repository named `vj-gst-tax-consultancy` (or another available name).
2. Upload all files and folders from this package to the repository root. Keep `index.html` at the root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for the deployment to finish. GitHub will show the published URL in the Pages section.

For a project repository, the address will usually look like:
`https://YOUR-GITHUB-USERNAME.github.io/vj-gst-tax-consultancy/`

GitHub Pages sites on GitHub Free require a public repository. Treat everything committed to the repository as public, and never upload client documents or private business records.

Official guide: https://docs.github.com/en/pages/quickstart

## 4. Important launch checklist

- [ ] Replace WhatsApp, phone and email placeholders.
- [ ] Confirm the correct legal/business name and service scope.
- [ ] Add verified practitioner details only if applicable.
- [ ] Confirm professional fees and what each fee includes before publishing prices.
- [ ] Add a privacy notice and a real business contact method.
- [ ] Check all text and links on a phone.
- [ ] Add a real canonical website URL and sitemap once the final GitHub Pages URL is known.
- [ ] Test WhatsApp enquiry end-to-end.

## Notes
This is a static informational website, not a GST filing system, tax calculator for filing, client portal or document storage platform. The GST calculator is only an arithmetic estimate. Confirm the applicable tax rate and treatment for each transaction independently. Udyam registration on the official government portal is free; disclose any optional professional assistance fee separately.


## Current contact configuration
- WhatsApp: +91 96778 80651
- Email: vj.gst.tax@gmail.com
- Provider presentation: Individual GST and tax practitioner

Before publishing, ensure any use of the formal title “GST Practitioner” accurately reflects applicable GST enrolment/authorisation and your current professional status.


## Update log (27 Dec 2026)
- GST calculator updated to GST 2.0 rates in force from 22 Sep 2025: 0%, 0.25%, 1.5%, 3%, 5%, 18%, 40% (12% and 28% removed).
- Added inclusive/exclusive mode and CGST/SGST split.
- Added assets/favicon.svg; added phone and email to structured data.
- Removed LICENSE-NOTES.txt (not needed in a public repo).

## Still to do after you know your live URL
- Add `<link rel="canonical" href="YOUR-URL">` and `og:url` in index.html.
- Add sitemap.xml and a `Sitemap:` line in robots.txt.
- Add a privacy notice and set up a Google Business Profile.
