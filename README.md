# Shri Sai Cashew Products — Frontend

A responsive React + Vite storefront with a cream, forest-green and gold bright theme, an optional dark mode and a WhatsApp enquiry/order flow.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Offers spreadsheet (local development)
When the local dev server starts, it creates `local-data\offers.xlsx` in the project folder. Submitting the offers form appends the submission time, name, contact number, email, address and consent status to the `Offers` worksheet. The form requires consent and saves only on this computer; the development server blocks direct web access to the spreadsheet.

Keep the workbook closed in Excel while entries are being submitted. To choose another local workbook path, set `OFFERS_WORKBOOK_PATH` in the terminal before running `npm run dev`. The local form writes only to this workbook. The local offers API is available only through the development server and must not be exposed publicly.

## GitHub Pages offers form and Google Forms
On GitHub Pages, the custom storefront form submits the answers to the public Google Form in a hidden frame, so visitors stay on the website. The form must allow responses from anyone with its link and keep the required Name, Email, Contact Number, Address, and consent questions.

The Google Forms `formResponse` endpoint is not an official submission API. The site cannot read Google's cross-origin response, so it does not display a success confirmation for production submissions. A request-start error is shown if the site cannot start the submission, but the site cannot confirm that a response was accepted or recorded.

Responses appear in the spreadsheet linked from the form editor's **Responses → View in Sheets**. The spreadsheet's own sharing settings control who can read customer details; do not make it public. The field IDs are mapped in `src\googleFormSubmission.js`; if questions are deleted and recreated or the form is replaced, update those IDs.

The current GitHub Pages form does not use the Cloudflare Worker or require GitHub secrets and variables. The Worker files remain in the repository as a separate backend implementation. Local development continues to save to `local-data\offers.xlsx` and does not submit to Google Forms.

## Product and farm photos
The homepage banner and supplied original photos are in `public\images`:
- `logo.png` — brand logo used in the header and footer.
- `cashew-brand-banner.jpeg` — previous homepage hero banner.
- `owner\gopinath-gurav.jpeg` — owner portrait in the contact section.
- `banners\owner-delivery-banner.jpeg` and `banners\banner2.jpeg` — displayed below the owner portrait.
- `products\originals\packaging.jpeg`, `roasted-khara.jpeg` and `peri-peri.jpeg` — supplied product photos shown in the product galleries.
- `products\whole-cashews`, `products\premium-cashews`, `products\roasted-salted-cashews`, `products\masala-cashews`, `products\garam-masala-cashews`, `products\peri-peri-cashews`, `products\pudina-mirchi-cashews`, `products\kaju-modak`, `products\cashew-splits` and `products\cashew-pieces` — previous product gallery photos, shown alongside the supplied originals.
- `farm-processing\originals` — supplied farm photos; the previous farm and processing photos are also shown in the farm section.

The farm section includes the supplied photos plus earlier farm and processing photos. Product galleries rotate through both the supplied product photos and earlier gallery images.

## Before publishing — confirm these details
- Confirm `WHATSAPP_NUMBER` in `src/App.jsx` is your full Indian number with country code and no plus sign.
- Prices are shared with customers on WhatsApp; the order selector supports 250 g through 10 kg and custom quantities.
- Confirm delivery locations, courier charges, estimated delivery time, return/refund and payment policies.
- Add any social links you want to show in the contact section.

## WhatsApp flow
Each product's order button opens WhatsApp with the product name, selected pack size and a request to confirm price, availability and shipping. The footer map and contact location link use the supplied Google Maps location. The delivery PIN form is an enquiry helper only; it does not calculate live courier rates.

## Build for deployment
Run `npm run build`. Deploy the generated `dist` folder to Vercel, Netlify or another static host.
