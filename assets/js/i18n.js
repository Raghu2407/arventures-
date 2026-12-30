/* ==========================================================================
   A R Ventures — English / ಕನ್ನಡ (Kannada) Language Toggle
   Zero-dependency, reversible DOM translation persisted in localStorage.
   ========================================================================== */

(function () {
  var STORAGE_KEY = 'arv_lang';

  var TITLES = {
    'A R Ventures — Electrical Sales & Services, Old Hubli': 'ಎ ಆರ್ ವೆಂಚರ್ಸ್ — ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸೇಲ್ಸ್ ಮತ್ತು ಸರ್ವೀಸಸ್, ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ',
    'Electrical Products Catalogue — A R Ventures, Old Hubli': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಉತ್ಪನ್ನಗಳ ಪಟ್ಟಿ — ಎ ಆರ್ ವೆಂಚರ್ಸ್, ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ',
    'Electrical Services & Repair Enquiry — A R Ventures, Old Hubli': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸೇವೆ ಮತ್ತು ರಿಪೇರಿ ವಿಚಾರಣೆ — ಎ ಆರ್ ವೆಂಚರ್ಸ್, ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ',
    'About Us — A R Ventures, Old Hubli, Hubballi': 'ನಮ್ಮ ಬಗ್ಗೆ — ಎ ಆರ್ ವೆಂಚರ್ಸ್, ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ',
    'Contact & Visit Us — A R Ventures, Old Hubli': 'ಸಂಪರ್ಕಿಸಿ — ಎ ಆರ್ ವೆಂಚರ್ಸ್, ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ'
  };

  var PLACEHOLDERS = {
    'e.g. 1.5 sq mm wire, 2 coils': 'ಉದಾ: 1.5 sq mm ವೈರ್, 2 ಕಾಯಿಲ್',
    'e.g. ceiling fan not working, switchboard sparking': 'ಉದಾ: ಸೀಲಿಂಗ್ ಫ್ಯಾನ್ ತಿರುಗುತ್ತಿಲ್ಲ, ಸ್ವಿಚ್‌ಬೋರ್ಡ್ ಸ್ಪಾರ್ಕ್ ಆಗುತ್ತಿದೆ',
    'e.g. 2.5 sq mm, 2 coils': 'ಉದಾ: 2.5 sq mm, 2 ಕಾಯಿಲ್',
    'e.g. Rajesh': 'ಉದಾ: ರಾಜೇಶ್'
  };

  var KN = {
    '(optional)': '(ಐಚ್ಛಿಕ)',
    '+ Add to list': '+ ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ',
    '6A / 16A heavy-duty replacements': '6A / 16A ಹೆವಿ-ಡ್ಯೂಟಿ ಬದಲಾವಣೆಗಳು',
    'A Product': 'ಉತ್ಪನ್ನ',
    'A R VENTURES': 'ಎ ಆರ್ ವೆಂಚರ್ಸ್',
    'A R Ventures': 'ಎ ಆರ್ ವೆಂಚರ್ಸ್',
    "A R Ventures is your neighbourhood electrical store in Old Hubli — wires, switches, lighting, fans, MCBs and motors, with service & repair enquiry on WhatsApp. Confirm today's rates before you step out.": 'ಎ ಆರ್ ವೆಂಚರ್ಸ್ ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಯ ನಿಮ್ಮ ನೆಚ್ಚಿನ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಅಂಗಡಿ — ವೈರ್, ಸ್ವಿಚ್, ಲೈಟಿಂಗ್, ಫ್ಯಾನ್, MCB ಮತ್ತು ಮೋಟಾರ್‌ಗಳು, ಜೊತೆಗೆ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸೇವೆ ಮತ್ತು ರಿಪೇರಿ ವಿಚಾರಣೆ. ಮನೆಯಿಂದ ಹೊರಡುವ ಮೊದಲೇ ಇಂದಿನ ದರಗಳನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ.',
    'About': 'ನಮ್ಮ ಬಗ್ಗೆ',
    'About A R Ventures': 'ಎ ಆರ್ ವೆಂಚರ್ಸ್ ಬಗ್ಗೆ',
    'About Us': 'ನಮ್ಮ ಬಗ್ಗೆ',
    'Add Item': 'ಸೇರಿಸಿ',
    'Add every item you need for your home, shop or site work. We format it neatly so you can request rates in a single tap.': 'ನಿಮ್ಮ ಮನೆ, ಅಂಗಡಿ ಅಥವಾ ಸೈಟ್ ಕೆಲಸಕ್ಕೆ ಬೇಕಾದ ಎಲ್ಲಾ ವಸ್ತುಗಳನ್ನು ಸೇರಿಸಿ. ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ದರ ಕೇಳಲು ನಾವು ಪಟ್ಟಿಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ.',
    'Add size, quantity, or the issue you are facing.': 'ಅಳತೆ, ಪ್ರಮಾಣ ಅಥವಾ ನಿಮ್ಮ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸಮಸ್ಯೆಯನ್ನು ಬರೆಯಿರಿ.',
    'Add your detail': 'ನಿಮ್ಮ ವಿವರ ಸೇರಿಸಿ',
    'Address': 'ವಿಳಾಸ',
    'All Categories (7)': 'ಎಲ್ಲಾ ವಿಭಾಗಗಳು (7)',
    'All electrical essentials in one place': 'ಎಲ್ಲಾ ಎಲೆಕ್ಟ್ರಿಕಲ್ ವಸ್ತುಗಳು ಒಂದೇ ಕಡೆ',
    'Ask on WhatsApp': 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ',
    'Ask prices on WhatsApp before you visit. No guesswork and no wasted trips across town.': 'ಬರುವ ಮೊದಲೇ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬೆಲೆ ಕೇಳಿ. ಅಂದಾಜು ಇಲ್ಲ, ಅನಾವಶ್ಯಕ ಓಡಾಟವೂ ಇಲ್ಲ.',
    'Ask rate': 'ದರ ಕೇಳಿ',
    'Ask rates →': 'ದರ ಕೇಳಿ →',
    'Ask sizing help →': 'ಸೈಜಿಂಗ್ ಸಹಾಯ →',
    'Ask us what suits your room size, look and budget.': 'ನಿಮ್ಮ ಕೋಣೆಯ ಅಳತೆ, ವಿನ್ಯಾಸ ಮತ್ತು ಬಜೆಟ್‌ಗೆ ಯಾವುದು ಸರಿ ಎಂದು ನಮ್ಮನ್ನು ಕೇಳಿ.',
    'Based right in Old Hubli, Hubballi — convenient for households, electricians and small contractors.': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಯಲ್ಲೇ ಇರುವುದರಿಂದ ಮನೆಗಳು, ಎಲೆಕ್ಟ್ರಿಷಿಯನ್‌ಗಳು ಮತ್ತು ಸಣ್ಣ ಗುತ್ತಿಗೆದಾರರಿಗೆ ತುಂಬಾ ಅನುಕೂಲ.',
    'Book Service Enquiry': 'ಸೇವೆ ವಿಚಾರಣೆ',
    'Browse Products': 'ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ',
    'Browse by category': 'ವಿಭಾಗದಂತೆ ನೋಡಿ',
    "Browse our core product categories available in Old Hubli. Filter by group, tap to ask today's rate, or combine multiple items into one WhatsApp material list.": 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಯಲ್ಲಿ ಲಭ್ಯವಿರುವ ನಮ್ಮ ಪ್ರಮುಖ ಎಲೆಕ್ಟ್ರಿಕಲ್ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ. ಇಂದಿನ ದರ ಕೇಳಲು ಟ್ಯಾಪ್ ಮಾಡಿ ಅಥವಾ ಹಲವು ವಸ್ತುಗಳನ್ನು ಒಂದೇ ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿಯಲ್ಲಿ ಕಳುಹಿಸಿ.',
    'Browse our full product list or message us directly on WhatsApp.': 'ನಮ್ಮ ಸಂಪೂರ್ಣ ಉತ್ಪನ್ನ ಪಟ್ಟಿಯನ್ನು ನೋಡಿ ಅಥವಾ ನೇರವಾಗಿ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.',
    'Build a material list →': 'ಸಾಮಗ್ರಿ ಪಟ್ಟಿ ಮಾಡಿ →',
    'Building or renovating? Send your requirement list for a combined quotation enquiry.': 'ಮನೆ ಕಟ್ಟುತ್ತಿದ್ದೀರಾ ಅಥವಾ ನವೀಕರಣ ಮಾಡುತ್ತಿದ್ದೀರಾ? ಒಟ್ಟಾರೆ ಕೊಟೇಶನ್‌ಗಾಗಿ ನಿಮ್ಮ ಪಟ್ಟಿ ಕಳುಹಿಸಿ.',
    'Built for straightforward electrical shopping in Old Hubli': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಯಲ್ಲಿ ಸುಲಭ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಖರೀದಿಗಾಗಿ',
    'Business': 'ವ್ಯವಹಾರ',
    'Buy it here. Get it serviced here.': 'ಇಲ್ಲೇ ಖರೀದಿಸಿ. ಇಲ್ಲೇ ಸರ್ವೀಸ್ ಪಡೆಯಿರಿ.',
    'Buy the item and ask about fitting or repair in the same conversation — no running between shops.': 'ವಸ್ತು ಖರೀದಿ ಮತ್ತು ಫಿಟ್ಟಿಂಗ್/ರಿಪೇರಿ ವಿಚಾರಣೆ ಒಂದೇ ಕಡೆ — ಅಂಗಡಿಯಿಂದ ಅಂಗಡಿಗೆ ಓಡಾಡುವ ಅಗತ್ಯವಿಲ್ಲ.',
    'Cable ties, lugs & glands': 'ಕೇಬಲ್ ಟೈ, ಲಗ್ ಮತ್ತು ಗ್ಲ್ಯಾಂಡ್ಸ್',
    'Call / WhatsApp': 'ಕರೆ / ವಾಟ್ಸಾಪ್',
    'Call 83174 69922': 'ಕರೆ 83174 69922',
    'Call Now': 'ಕರೆ ಮಾಡಿ',
    'Call Us': 'ಕರೆ ಮಾಡಿ',
    "Call or WhatsApp before visiting Old Hubli to confirm today's rates, stock availability and shop timings.": 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಗೆ ಬರುವ ಮೊದಲು ಇಂದಿನ ದರ, ಸ್ಟಾಕ್ ಮತ್ತು ಅಂಗಡಿ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಲು ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.',
    'Call or WhatsApp before you visit so we can keep your material ready.': 'ನೀವು ಬರುವ ಮೊದಲು ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ — ನಿಮ್ಮ ಸಾಮಗ್ರಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಇಡುತ್ತೇವೆ.',
    'Call or WhatsApp to confirm': 'ಖಚಿತಪಡಿಸಲು ಕರೆ / ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
    'Can I send a photo of a faulty switchboard or fan for repair enquiry?': 'ರಿಪೇರಿ ವಿಚಾರಣೆಗಾಗಿ ಹಾಳಾದ ಸ್ವಿಚ್‌ಬೋರ್ಡ್ ಅಥವಾ ಫ್ಯಾನ್ ಫೋಟೋ ಕಳುಹಿಸಬಹುದಾ?',
    'Capacitors, rods & speed regulators': 'ಕೆಪಾಸಿಟರ್, ರಾಡ್ ಮತ್ತು ಸ್ಪೀಡ್ ರೆಗ್ಯುಲೇಟರ್',
    'Categories': 'ವಿಭಾಗಗಳು',
    'Category': 'ವಿಭಾಗ',
    'Ceiling fans, table and pedestal fans, exhaust fans and fan accessories.' : 'ಸೀಲಿಂಗ್ ಫ್ಯಾನ್, ಟೇಬಲ್ ಮತ್ತು ಪೆಡೆಸ್ಟಲ್ ಫ್ಯಾನ್, ಎಕ್ಸಾಸ್ಟ್ ಫ್ಯಾನ್ ಮತ್ತು ಫ್ಯಾನ್ ಬಿಡಿಭಾಗಗಳು.',
    "Check today's rates before travelling": 'ಬರುವ ಮೊದಲೇ ಇಂದಿನ ದರ ತಿಳಿಯಿರಿ',
    'Choose a product or service, add a line of detail, and tap send — WhatsApp opens with your message ready.': 'ಉತ್ಪನ್ನ ಅಥವಾ ಸೇವೆಯನ್ನು ಆರಿಸಿ, ಚಿಕ್ಕ ವಿವರ ಬರೆದು ಸೆಂಡ್ ಒತ್ತಿ — ನಿಮ್ಮ ಸಂದೇಶದೊಂದಿಗೆ ವಾಟ್ಸಾಪ್ ತೆರೆಯುತ್ತದೆ.',
    'Choose product or service': 'ಉತ್ಪನ್ನ ಅಥವಾ ಸೇವೆ ಆರಿಸಿ',
    'Choosing LED wattage, warm vs cool white, or fan sweep size for bedrooms, halls and retail counters.': 'ಮಲಗುವ ಕೋಣೆ, ಹಾಲ್ ಮತ್ತು ಅಂಗಡಿಗಳಿಗೆ ಸರಿಯಾದ LED ವ್ಯಾಟ್, ಬಣ್ಣ ಮತ್ತು ಫ್ಯಾನ್ ಅಳತೆ ಆಯ್ಕೆಗೆ ಮಾರ್ಗದರ್ಶನ.',
    'Clear explanations without jargon — pick the right fan, light, switch plate or replacement part confidently.': 'ಸರಳ ಭಾಷೆಯಲ್ಲಿ ಸ್ಪಷ್ಟ ಮಾಹಿತಿ — ಸರಿಯಾದ ಫ್ಯಾನ್, ಲೈಟ್, ಸ್ವಿಚ್ ಪ್ಲೇಟ್ ಅಥವಾ ಬಿಡಿಭಾಗವನ್ನು ವಿಶ್ವಾಸದಿಂದ ಆರಿಸಿ.',
    'Combined quotation enquiries for renovations, lighting upgrades and ongoing electrical maintenance.': 'ನವೀಕರಣ, ಲೈಟಿಂಗ್ ಬದಲಾವಣೆ ಮತ್ತು ನಿರಂತರ ಎಲೆಕ್ಟ್ರಿಕಲ್ ನಿರ್ವಹಣೆಗೆ ಒಟ್ಟಾರೆ ಕೊಟೇಶನ್ ವಿಚಾರಣೆ.',
    'Common questions': 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು',
    'Conduit wiring guidance by load': 'ಲೋಡ್‌ಗೆ ತಕ್ಕಂತೆ ಕಂಡ್ಯೂಟ್ ವೈರಿಂಗ್ ಮಾರ್ಗದರ್ಶನ',
    'Confirm rate & plan': 'ದರ ಮತ್ತು ವಿವರ ಖಚಿತಪಡಿಸಿ',
    'Contact': 'ಸಂಪರ್ಕ',
    'Contact & Visit': 'ಸಂಪರ್ಕ ಮತ್ತು ಭೇಟಿ',
    'Contractor & Bulk Quotes': 'ಗುತ್ತಿಗೆದಾರ ಮತ್ತು ಬಲ್ಕ್ ಕೊಟೇಶನ್',
    'Correct wire sizing, rated MCB protection and properly matched accessories help keep homes and shops safe.': 'ಸರಿಯಾದ ವೈರ್ ಅಳತೆ, MCB ಸುರಕ್ಷತೆ ಮತ್ತು ಉತ್ತಮ ಬಿಡಿಭಾಗಗಳು ಮನೆ ಮತ್ತು ಅಂಗಡಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತವೆ.',
    'Cove strip lights & warm accents': 'ಕೋವ್ ಸ್ಟ್ರಿಪ್ ಲೈಟ್ಸ್ ಮತ್ತು ಅಲಂಕಾರಿಕ ಬೆಳಕು',
    'Cover plates & metal/PVC boxes': 'ಕವರ್ ಪ್ಲೇಟ್‌ಗಳು ಮತ್ತು ಮೆಟಲ್/PVC ಬಾಕ್ಸ್‌ಗಳು',
    'Describe issue →': 'ಸಮಸ್ಯೆ ತಿಳಿಸಿ →',
    'Deshpande Nagar': 'ದೇಶಪಾಂಡೆ ನಗರ',
    'Dharwad': 'ಧಾರವಾಡ',
    'Direct Enquiry': 'ನೇರ ವಿಚಾರಣೆ',
    'Do you accept bulk or contractor requirement lists?': 'ಬಲ್ಕ್ ಅಥವಾ ಗುತ್ತಿಗೆದಾರರ ಸಾಮಗ್ರಿ ಪಟ್ಟಿಯನ್ನು ಸ್ವೀಕರಿಸುತ್ತೀರಾ?',
    'Domestic monoblock water pumps': 'ಮನೆ ಬಳಕೆಯ ಮೊನೊಬ್ಲಾಕ್ ನೀರಿನ ಪಂಪ್‌ಗಳು',
    'Domestic water pump sizing, starter and capacitor checks, and replacement enquiries for homes and small buildings.': 'ಮನೆ ಮತ್ತು ಸಣ್ಣ ಕಟ್ಟಡಗಳಿಗೆ ನೀರಿನ ಪಂಪ್ ಸೈಜಿಂಗ್, ಸ್ಟಾರ್ಟರ್ ಮತ್ತು ಕೆಪಾಸಿಟರ್ ಪರಿಶೀಲನೆ ಹಾಗೂ ಬದಲಾವಣೆ ವಿಚಾರಣೆ.',
    'Easily reachable for local pickup and WhatsApp enquiries from neighbourhoods across Hubballi-Dharwad.': 'ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡದ ಎಲ್ಲಾ ಭಾಗಗಳಿಂದ ಪಿಕ್‌ಅಪ್ ಮತ್ತು ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆಗೆ ಸುಲಭವಾಗಿ ಸಂಪರ್ಕಿಸಬಹುದು.',
    'Easy local pickup for homes & sites': 'ಮನೆ ಮತ್ತು ಸೈಟ್‌ಗಳಿಗೆ ಸುಲಭ ಪಿಕ್‌ಅಪ್',
    'Electrical Catalogue': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಪಟ್ಟಿ',
    'Electrical Product Sales': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಉತ್ಪನ್ನ ಮಾರಾಟ',
    'Electrical Sales & Services': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸೇಲ್ಸ್ ಮತ್ತು ಸರ್ವೀಸಸ್',
    'Electrical Sales & Services · Old Hubli': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸೇಲ್ಸ್ & ಸರ್ವೀಸಸ್ · ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ',
    'Electrical sales, repair enquiries & site supply': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಮಾರಾಟ, ರಿಪೇರಿ ವಿಚಾರಣೆ ಮತ್ತು ಸೈಟ್ ಸಾಮಗ್ರಿ',
    'Electricians & Technicians': 'ಎಲೆಕ್ಟ್ರಿಷಿಯನ್‌ಗಳು ಮತ್ತು ತಂತ್ರಜ್ಞರು',
    'Enquire now →': 'ವಿಚಾರಿಸಿ →',
    'Everyday electrical items for homes and shops — wires, bulbs, switches, fans, tapes, testers and spares ready for quick pickup.': 'ಮನೆ ಮತ್ತು ಅಂಗಡಿಗಳಿಗೆ ದಿನನಿತ್ಯ ಬೇಕಾಗುವ ವೈರ್, ಬಲ್ಬ್, ಸ್ವಿಚ್, ಫ್ಯಾನ್, ಟೇಪ್, ಟೆಸ್ಟರ್ ಮತ್ತು ಬಿಡಿಭಾಗಗಳು.',
    'Everything electrical.': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಬೇಕಾದದ್ದೆಲ್ಲ.',
    'FAQ': 'ಪ್ರಶ್ನೋತ್ತರ',
    'Fan not spinning, LED flickering, switchboard sparking or power tripping? Describe the issue or send a photo on WhatsApp.': 'ಫ್ಯಾನ್ ತಿರುಗುತ್ತಿಲ್ಲವೇ, LED ಮಿನುಗುತ್ತಿದೆಯೇ, ಸ್ವಿಚ್‌ಬೋರ್ಡ್ ಸ್ಪಾರ್ಕ್ ಅಥವಾ ಪವರ್ ಟ್ರಿಪ್ ಆಗುತ್ತಿದೆಯೇ? ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ತಿಳಿಸಿ ಅಥವಾ ಫೋಟೋ ಕಳುಹಿಸಿ.',
    'Fan regulators & bell pushes': 'ಫ್ಯಾನ್ ರೆಗ್ಯುಲೇಟರ್ ಮತ್ತು ಬೆಲ್ ಸ್ವಿಚ್‌ಗಳು',
    'Fan, light, switchboard or tripping MCB issue? Tell us the problem — a photo or short video helps us respond faster.': 'ಫ್ಯಾನ್, ಲೈಟ್, ಸ್ವಿಚ್‌ಬೋರ್ಡ್ ಅಥವಾ MCB ಟ್ರಿಪ್ ಸಮಸ್ಯೆಯೇ? ಫೋಟೋ ಅಥವಾ ಚಿಕ್ಕ ವಿಡಿಯೋ ಕಳುಹಿಸಿದರೆ ಬೇಗ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.',
    'Fans': 'ಫ್ಯಾನ್‌ಗಳು',
    "Fill in what you need and we'll prepare your WhatsApp message automatically.": 'ನಿಮಗೆ ಬೇಕಾದ್ದನ್ನು ಬರೆಯಿರಿ — ನಾವು ನಿಮ್ಮ ವಾಟ್ಸಾಪ್ ಸಂದೇಶವನ್ನು ತಾನಾಗಿಯೇ ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ.',
    'Filter Catalogue': 'ವಿಭಾಗ ಆಯ್ಕೆ',
    'Find us in Old Hubli': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಯಲ್ಲಿ ನಮ್ಮ ಅಂಗಡಿ',
    'Get in touch with A R Ventures': 'ಎ ಆರ್ ವೆಂಚರ್ಸ್ ಸಂಪರ್ಕಿಸಿ',
    'Get rate & availability': 'ದರ ಮತ್ತು ಲಭ್ಯತೆ ತಿಳಿಯಿರಿ',
    'Get suggestions →': 'ಸಲಹೆ ಪಡೆಯಿರಿ →',
    'Gokul Road': 'ಗೋಕುಲ ರಸ್ತೆ',
    'Hand tools, testers, tapes, conduits, fittings and everyday electrical accessories.': 'ಹ್ಯಾಂಡ್ ಟೂಲ್ಸ್, ಟೆಸ್ಟರ್, ಟೇಪ್, ಕಂಡ್ಯೂಟ್, ಫಿಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ದಿನನಿತ್ಯದ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಬಿಡಿಭಾಗಗಳು.',
    'High-speed & BLDC ceiling fans': 'ಹೈ-ಸ್ಪೀಡ್ ಮತ್ತು BLDC ಸೀಲಿಂಗ್ ಫ್ಯಾನ್‌ಗಳು',
    'Home': 'ಮುಖಪುಟ',
    'Home, Shop & Contractor Orders': 'ಮನೆ, ಅಂಗಡಿ ಮತ್ತು ಗುತ್ತಿಗೆದಾರ ಆರ್ಡರ್‌ಗಳು',
    'Homeowners & Families': 'ಮನೆ ಮಾಲೀಕರು ಮತ್ತು ಕುಟುಂಬಗಳು',
    'House wiring wire, flexible cables and service cables for home, shop and site work.': 'ಮನೆ, ಅಂಗಡಿ ಮತ್ತು ಸೈಟ್ ಕೆಲಸಕ್ಕಾಗಿ ಹೌಸ್ ವೈರಿಂಗ್ ವೈರ್, ಫ್ಲೆಕ್ಸಿಬಲ್ ಕೇಬಲ್ ಮತ್ತು ಸರ್ವೀಸ್ ಕೇಬಲ್‌ಗಳು.',
    'How It Works': 'ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
    'How do I check the price of an electrical item before visiting?': 'ಅಂಗಡಿಗೆ ಬರುವ ಮೊದಲು ವಸ್ತುವಿನ ಬೆಲೆಯನ್ನು ಹೇಗೆ ತಿಳಿಯುವುದು?',
    'Hubballi City': 'ಹುಬ್ಬಳ್ಳಿ ನಗರ',
    'I need': 'ನನಗೆ ಬೇಕಾಗಿರುವುದು',
    'Insulated pliers, cutters & screwdrivers': 'ಇನ್ಸುಲೇಟೆಡ್ ಪ್ಲೈಯರ್, ಕಟ್ಟರ್ ಮತ್ತು ಸ್ಕ್ರೂಡ್ರೈವರ್',
    'Isolators, busbars & changeover': 'ಐಸೊಲೇಟರ್, ಬಸ್‌ಬಾರ್ ಮತ್ತು ಚೇಂಜ್‌ಓವರ್',
    'Keshwapur': 'ಕೇಶ್ವಾಪುರ',
    'Kitchen & bathroom exhaust fans': 'ಅಡುಗೆಮನೆ ಮತ್ತು ಬಾತ್‌ರೂಮ್ ಎಕ್ಸಾಸ್ಟ್ ಫ್ಯಾನ್‌ಗಳು',
    'LED Lighting': 'LED ಲೈಟಿಂಗ್',
    'LED bulbs, battens, panel lights and decorative lighting for home and shop.': 'ಮನೆ ಮತ್ತು ಅಂಗಡಿಗಳಿಗೆ LED ಬಲ್ಬ್, ಟ್ಯೂಬ್ ಬ್ಯಾಟನ್, ಪ್ಯಾನಲ್ ಲೈಟ್ ಮತ್ತು ಅಲಂಕಾರಿಕ ಬೆಳಕು.',
    'LED bulbs, tube battens & downlights': 'LED ಬಲ್ಬ್, ಟ್ಯೂಬ್ ಬ್ಯಾಟನ್ ಮತ್ತು ಡೌನ್‌ಲೈಟ್',
    'Lighting': 'ಲೈಟಿಂಗ್',
    'Lighting & Fan Selection': 'ಲೈಟಿಂಗ್ ಮತ್ತು ಫ್ಯಾನ್ ಆಯ್ಕೆ',
    'Lighting & Fans': 'ಲೈಟಿಂಗ್ ಮತ್ತು ಫ್ಯಾನ್',
    'Lighting, fans & switches that make a home feel right.': 'ಮನೆಯನ್ನು ಸುಂದರವಾಗಿಸುವ ಲೈಟಿಂಗ್, ಫ್ಯಾನ್ ಮತ್ತು ಸ್ವಿಚ್‌ಗಳು.',
    'Line testers & digital multimeters': 'ಲೈನ್ ಟೆಸ್ಟರ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಮಲ್ಟಿಮೀಟರ್',
    'Local & easy to reach': 'ಸ್ಥಳೀಯ ಮತ್ತು ಸುಲಭ ಸಂಪರ್ಕ',
    'Local Accessibility': 'ಸ್ಥಳೀಯ ಲಭ್ಯತೆ',
    'Location': 'ಸ್ಥಳ',
    'Looking for something else?': 'ಬೇರೆ ಏನಾದರೂ ಹುಡುಕುತ್ತಿದ್ದೀರಾ?',
    'MCB & DB Boxes': 'MCB & DB ಬಾಕ್ಸ್',
    'MCB & Motors': 'MCB & ಮೋಟಾರ್',
    'MCB & Safety Guidance': 'MCB ಮತ್ತು ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶನ',
    'MCBs, distribution boards and protection devices for safe home wiring.': 'ಸುರಕ್ಷಿತ ಮನೆ ವೈರಿಂಗ್‌ಗಾಗಿ MCB, ಡಿಸ್ಟ್ರಿಬ್ಯೂಷನ್ ಬೋರ್ಡ್ ಮತ್ತು ರಕ್ಷಣಾ ಸಾಧನಗಳು.',
    'Material + service, one place': 'ಸಾಮಗ್ರಿ + ಸೇವೆ, ಒಂದೇ ಕಡೆ',
    'Material List Builder': 'ಸಾಮಗ್ರಿ ಪಟ್ಟಿ ತಯಾರಕ',
    'Material for home wiring, renovation, shop setup and site work. Share your list and confirm rates before pickup.': 'ಮನೆ ವೈರಿಂಗ್, ನವೀಕರಣ, ಅಂಗಡಿ ಮತ್ತು ಸೈಟ್ ಕೆಲಸದ ಸಾಮಗ್ರಿಗಳು. ಬರುವ ಮೊದಲೇ ಪಟ್ಟಿ ಕಳುಹಿಸಿ ದರ ಖಚಿತಪಡಿಸಿ.',
    'Material supply & repair enquiry under one roof': 'ಸಾಮಗ್ರಿ ಪೂರೈಕೆ ಮತ್ತು ರಿಪೇರಿ ವಿಚಾರಣೆ ಒಂದೇ ಸೂರಿನಡಿ',
    'Message or call': 'ಸಂದೇಶ ಅಥವಾ ಕರೆ ಮಾಡಿ',
    'Message us — we reply on WhatsApp.': 'ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ — ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಉತ್ತರಿಸುತ್ತೇವೆ.',
    'Modular switches & power sockets': 'ಮಾಡ್ಯುಲರ್ ಸ್ವಿಚ್‌ಗಳು ಮತ್ತು ಪವರ್ ಸಾಕೆಟ್‌ಗಳು',
    'Modular switches, sockets, plates and boards for new wiring and replacements.': 'ಹೊಸ ವೈರಿಂಗ್ ಮತ್ತು ಬದಲಾವಣೆಗಾಗಿ ಮಾಡ್ಯುಲರ್ ಸ್ವಿಚ್, ಸಾಕೆಟ್, ಪ್ಲೇಟ್ ಮತ್ತು ಬೋರ್ಡ್‌ಗಳು.',
    'Motor & Pump Support': 'ಮೋಟಾರ್ ಮತ್ತು ಪಂಪ್ ಸಹಾಯ',
    'Motors & Pumps': 'ಮೋಟಾರ್ ಮತ್ತು ಪಂಪ್‌ಗಳು',
    'Multi-core flexible cables': 'ಮಲ್ಟಿ-ಕೋರ್ ಫ್ಲೆಕ್ಸಿಬಲ್ ಕೇಬಲ್‌ಗಳು',
    'Navanagar': 'ನವನಗರ',
    'Need a rate or a repair?': 'ದರ ಬೇಕೇ ಅಥವಾ ರಿಪೇರಿಯೇ?',
    'Need rates or a quick repair check?': 'ದರಗಳು ಅಥವಾ ರಿಪೇರಿ ಪರಿಶೀಲನೆ ಬೇಕೇ?',
    'No items added yet. Add an item on the left to build your WhatsApp list.': 'ಇನ್ನೂ ಯಾವುದೇ ವಸ್ತು ಸೇರಿಸಿಲ್ಲ. ವಾಟ್ಸಾಪ್ ಪಟ್ಟಿ ಮಾಡಲು ಎಡಭಾಗದಿಂದ ವಸ್ತು ಸೇರಿಸಿ.',
    'Old Hubli': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ',
    'Old Hubli · Hubballi': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ · ಹುಬ್ಬಳ್ಳಿ',
    'Old Hubli, Hubballi': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ, ಹುಬ್ಬಳ್ಳಿ',
    'Old Hubli, Hubballi, Karnataka': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ, ಹುಬ್ಬಳ್ಳಿ, ಕರ್ನಾಟಕ',
    'One number for both product purchase and service & repair enquiry. Share a quick note or photo on WhatsApp and we will guide you.': 'ಉತ್ಪನ್ನ ಖರೀದಿ ಮತ್ತು ಸೇವೆ/ರಿಪೇರಿ ವಿಚಾರಣೆಗೆ ಒಂದೇ ನಂಬರ್. ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿವರ ಅಥವಾ ಫೋಟೋ ಕಳುಹಿಸಿ, ನಾವು ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತೇವೆ.',
    'One reliable stop for homes, electricians & shops': 'ಮನೆ, ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಮತ್ತು ಅಂಗಡಿಗಳಿಗೆ ನಂಬಿಕಸ್ತ ತಾಣ',
    'One shop.': 'ಒಂದೇ ಅಂಗಡಿ.',
    'Open in Google Maps': 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
    'Open in Google Maps →': 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ →',
    'Opens WhatsApp to +91 83174 69922 with your message ready to send.': 'ನಿಮ್ಮ ಸಂದೇಶದೊಂದಿಗೆ +91 83174 69922 ಗೆ ವಾಟ್ಸಾಪ್ ತೆರೆಯುತ್ತದೆ.',
    'Opens chat with +91 83174 69922 — attach photos or lists if helpful.': '+91 83174 69922 ಚಾಟ್ ತೆರೆಯುತ್ತದೆ — ಅಗತ್ಯವಿದ್ದರೆ ಫೋಟೋ ಅಥವಾ ಪಟ್ಟಿ ಲಗತ್ತಿಸಿ.',
    'Other electrical item': 'ಇತರೆ ಎಲೆಕ್ಟ್ರಿಕಲ್ ವಸ್ತು',
    'Our Approach': 'ನಮ್ಮ ವಿಧಾನ',
    'Overhead tank lifting pumps': 'ಓವರ್‌ಹೆಡ್ ಟ್ಯಾಂಕ್ ಲಿಫ್ಟಿಂಗ್ ಪಂಪ್‌ಗಳು',
    'PVC tapes, conduits & bends': 'PVC ಟೇಪ್, ಕಂಡ್ಯೂಟ್ ಮತ್ತು ಬೆಂಡ್‌ಗಳು',
    'Pages': 'ಪುಟಗಳು',
    'Phone & WhatsApp': 'ಫೋನ್ ಮತ್ತು ವಾಟ್ಸಾಪ್',
    'Pick a category, or switch to Service / Repair.': 'ವಿಭಾಗ ಆರಿಸಿ ಅಥವಾ ಸೇವೆ / ರಿಪೇರಿ ಆಯ್ಕೆಮಾಡಿ.',
    'Pick up or proceed': 'ಪಿಕ್‌ಅಪ್ ಅಥವಾ ಮುಂದುವರಿಯಿರಿ',
    'Practical guidance on wires & MCBs': 'ವೈರ್ ಮತ್ತು MCB ಬಗ್ಗೆ ಸರಳ ಮಾರ್ಗದರ್ಶನ',
    'Practical support for homes, shops & sites': 'ಮನೆ, ಅಂಗಡಿ ಮತ್ತು ಸೈಟ್‌ಗಳಿಗೆ ಉತ್ತಮ ಬೆಂಬಲ',
    'Product Categories': 'ಉತ್ಪನ್ನ ವಿಭಾಗಗಳು',
    'Product sales': 'ಉತ್ಪನ್ನ ಮಾರಾಟ',
    'Products': 'ಉತ್ಪನ್ನಗಳು',
    'Protection': 'ಸುರಕ್ಷತೆ',
    'Quick Enquiry': 'ತ್ವರಿತ ವಿಚಾರಣೆ',
    'Quick WhatsApp Quotes': 'ವೇಗದ ವಾಟ್ಸಾಪ್ ದರ',
    'RCCB / ELCB shock protection': 'RCCB / ELCB ಶಾಕ್ ಸುರಕ್ಷತೆ',
    'Rates before you travel': 'ಬರುವ ಮೊದಲೇ ದರ ತಿಳಿಯಿರಿ',
    'Rates on WhatsApp': 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ದರಗಳು',
    'Reach Us': 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
    'Recessed & surface ceiling panels': 'ರಿಸೆಸ್ಡ್ ಮತ್ತು ಸರ್ಫೇಸ್ ಸೀಲಿಂಗ್ ಪ್ಯಾನಲ್‌ಗಳು',
    "Renovating a house, office or shop? Share your electrician's material list for a combined quotation before ordering.": 'ಮನೆ, ಕಚೇರಿ ಅಥವಾ ಅಂಗಡಿ ನವೀಕರಣ ಮಾಡುತ್ತಿದ್ದೀರಾ? ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಪಟ್ಟಿಯನ್ನು ಕಳುಹಿಸಿ ಕೊಟೇಶನ್ ಪಡೆಯಿರಿ.',
    'Reply directly on WhatsApp': 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನೇರ ಉತ್ತರ',
    'Request bulk quote →': 'ಬಲ್ಕ್ ಕೊಟೇಶನ್ ಕೇಳಿ →',
    'Request quote →': 'ಕೊಟೇಶನ್ ಕೇಳಿ →',
    'Retail Material Supply': 'ಚಿಲ್ಲರೆ ಸಾಮಗ್ರಿ ಪೂರೈಕೆ',
    'Right Size & Rating': 'ಸರಿಯಾದ ಅಳತೆ ಮತ್ತು ರೇಟಿಂಗ್',
    'Right size, right rating': 'ಸರಿಯಾದ ಅಳತೆ, ಸರಿಯಾದ ರೇಟಿಂಗ್',
    'Rooted in Old Hubli with direct communication — call or message the same number every time.': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಯಲ್ಲೇ ನೇರ ಸಂಪರ್ಕ — ಪ್ರತಿ ಬಾರಿಯೂ ಒಂದೇ ನಂಬರ್‌ಗೆ ಕರೆ ಅಥವಾ ಸಂದೇಶ.',
    'SPN & TPN distribution boards': 'SPN ಮತ್ತು TPN ಡಿಸ್ಟ್ರಿಬ್ಯೂಷನ್ ಬೋರ್ಡ್‌ಗಳು',
    'Safety First': 'ಸುರಕ್ಷತೆ ಮೊದಲು',
    'Sales & Services': 'ಸೇಲ್ಸ್ & ಸರ್ವೀಸಸ್',
    'See repair services →': 'ರಿಪೇರಿ ಸೇವೆಗಳನ್ನು ನೋಡಿ →',
    'Select enquiry type': 'ವಿಚಾರಣೆ ಪ್ರಕಾರ ಆರಿಸಿ',
    'Selecting the right wire gauge, MCB rating or distribution board size helps avoid overheating and nuisance tripping.': 'ಸರಿಯಾದ ವೈರ್ ಗೇಜ್, MCB ರೇಟಿಂಗ್ ಮತ್ತು DB ಬೋರ್ಡ್ ಆರಿಸಿದರೆ ಓವರ್‌ಹೀಟಿಂಗ್ ಮತ್ತು ಟ್ರಿಪ್ ತಪ್ಪಿಸಬಹುದು.',
    'Send Full List on WhatsApp': 'ಸಂಪೂರ್ಣ ಪಟ್ಟಿಯನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ',
    'Send a message on WhatsApp': 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ',
    'Send an enquiry in 10 seconds': '10 ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
    'Send multiple items in one WhatsApp message': 'ಹಲವು ವಸ್ತುಗಳನ್ನು ಒಂದೇ ವಾಟ್ಸಾಪ್ ಸಂದೇಶದಲ್ಲಿ ಕಳುಹಿಸಿ',
    'Send on WhatsApp': 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ',
    'Send us the item name, size, or quantity on WhatsApp (+91 83174 69922) or use the Material List Builder on our Products page. We reply with current rates and availability before you travel.': 'ವಾಟ್ಸಾಪ್ (+91 83174 69922) ಮೂಲಕ ವಸ್ತುವಿನ ಹೆಸರು, ಅಳತೆ ಅಥವಾ ಪ್ರಮಾಣ ಕಳುಹಿಸಿ ಅಥವಾ ಉತ್ಪನ್ನ ಪುಟದ ಪಟ್ಟಿ ತಯಾರಕ ಬಳಸಿ. ನೀವು ಬರುವ ಮೊದಲೇ ದರ ಮತ್ತು ಲಭ್ಯತೆ ತಿಳಿಸುತ್ತೇವೆ.',
    'Send your list or describe the issue on WhatsApp before visiting Old Hubli — we reply directly.': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಗೆ ಬರುವ ಮೊದಲು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪಟ್ಟಿ ಅಥವಾ ಸಮಸ್ಯೆಯನ್ನು ಕಳುಹಿಸಿ — ನೇರವಾಗಿ ಉತ್ತರಿಸುತ್ತೇವೆ.',
    'Send your site list ahead on WhatsApp so availability and rates are confirmed before pickup.': 'ಸೈಟ್ ಪಟ್ಟಿಯನ್ನು ಮುಂಚಿತವಾಗಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ — ಪಿಕ್‌ಅಪ್ ಮೊದಲೇ ಸ್ಟಾಕ್ ಮತ್ತು ದರ ಖಚಿತವಾಗಿರುತ್ತದೆ.',
    'Service & Repair': 'ಸೇವೆ ಮತ್ತು ರಿಪೇರಿ',
    'Service & Repair Enquiry': 'ಸೇವೆ ಮತ್ತು ರಿಪೇರಿ ವಿಚಾರಣೆ',
    'Service & repair enquiry': 'ಸೇವೆ ಮತ್ತು ರಿಪೇರಿ ವಿಚಾರಣೆ',
    'Service & submersible cables': 'ಸರ್ವೀಸ್ ಮತ್ತು ಸಬ್‌ಮರ್ಸಿಬಲ್ ಕೇಬಲ್‌ಗಳು',
    'Service / Repair': 'ಸೇವೆ / ರಿಪೇರಿ',
    'Service Area': 'ಸೇವಾ ಪ್ರದೇಶ',
    'Services': 'ಸೇವೆಗಳು',
    'Serving Old Hubli & across Hubballi': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ ಮತ್ತು ಇಡೀ ಹುಬ್ಬಳ್ಳಿಯಲ್ಲಿ ಸೇವೆ',
    'Share your detail': 'ವಿವರ ಹಂಚಿಕೊಳ್ಳಿ',
    'Share your material list or a brief description/photo of the electrical issue on WhatsApp.': 'ನಿಮ್ಮ ಸಾಮಗ್ರಿ ಪಟ್ಟಿ ಅಥವಾ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸಮಸ್ಯೆಯ ವಿವರ/ಫೋಟೋವನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ.',
    'Shop & outdoor flood lighting': 'ಅಂಗಡಿ ಮತ್ತು ಹೊರಾಂಗಣ ಫ್ಲಡ್ ಲೈಟಿಂಗ್',
    'Shop Timings': 'ಅಂಗಡಿ ಸಮಯ',
    'Shops & Small Contractors': 'ಅಂಗಡಿಗಳು ಮತ್ತು ಸಣ್ಣ ಗುತ್ತಿಗೆದಾರರು',
    'Simple 3-step process': 'ಸರಳ 3-ಹಂತದ ವಿಧಾನ',
    'Single & double pole MCBs (6A–63A)': 'ಸಿಂಗಲ್ ಮತ್ತು ಡಬಲ್ ಪೋಲ್ MCB (6A–63A)',
    'Single-core FR / FRLS house wiring coils': 'ಸಿಂಗಲ್-ಕೋರ್ FR / FRLS ಹೌಸ್ ವೈರಿಂಗ್ ಕಾಯಿಲ್',
    'Size / Qty / Note': 'ಅಳತೆ / ಪ್ರಮಾಣ / ಟಿಪ್ಪಣಿ',
    'Skip to main content': 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ',
    'Something else': 'ಬೇರೆ ವಸ್ತು',
    'Starters, floats & capacitors': 'ಸ್ಟಾರ್ಟರ್, ಫ್ಲೋಟ್ ಮತ್ತು ಕೆಪಾಸಿಟರ್',
    'Stock and sizes change daily — confirm exact specifications and current rates on WhatsApp.': 'ಸ್ಟಾಕ್ ಮತ್ತು ಅಳತೆಗಳು ಪ್ರತಿದಿನ ಬದಲಾಗುತ್ತವೆ — ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಿಖರ ವಿವರ ಮತ್ತು ದರ ಖಚಿತಪಡಿಸಿ.',
    'Submersible pump enquiries': 'ಸಬ್‌ಮರ್ಸಿಬಲ್ ಪಂಪ್ ವಿಚಾರಣೆಗಳು',
    'Switch between a product rate enquiry or a service/repair request.': 'ಉತ್ಪನ್ನ ದರ ವಿಚಾರಣೆ ಅಥವಾ ಸೇವೆ/ರಿಪೇರಿ ವಿನಂತಿ ಆರಿಸಿ.',
    'Switches & Sockets': 'ಸ್ವಿಚ್ ಮತ್ತು ಸಾಕೆಟ್',
    'Table, wall & pedestal fans': 'ಟೇಬಲ್, ವಾಲ್ ಮತ್ತು ಪೆಡೆಸ್ಟಲ್ ಫ್ಯಾನ್‌ಗಳು',
    "Tap any category to ask today's rates and availability on WhatsApp, or open the full catalogue to build a combined material list.": 'ಇಂದಿನ ದರ ಮತ್ತು ಲಭ್ಯತೆ ಕೇಳಲು ಯಾವುದೇ ವಿಭಾಗದ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ ಅಥವಾ ಪೂರ್ಣ ಪಟ್ಟಿ ತೆರೆಯಿರಿ.',
    'Tip: You can also click': 'ಸಲಹೆ: ಮೇಲಿನ ಯಾವುದೇ ಕಾರ್ಡ್‌ನಲ್ಲಿ',
    'Tools': 'ಟೂಲ್ಸ್',
    'Tools & Accessories': 'ಟೂಲ್ಸ್ ಮತ್ತು ಬಿಡಿಭಾಗಗಳು',
    'Transparent Rates': 'ಪಾರದರ್ಶಕ ದರಗಳು',
    'Unkal': 'ಉಣಕಲ್',
    'Unsure which wire gauge or MCB rating fits your load? Ask us for straightforward guidance.': 'ನಿಮ್ಮ ಲೋಡ್‌ಗೆ ಯಾವ ವೈರ್ ಗೇಜ್ ಅಥವಾ MCB ಸರಿ ಎಂದು ಗೊತ್ತಿಲ್ಲವೇ? ನಮ್ಮನ್ನು ಕೇಳಿ.',
    'Vidyanagar': 'ವಿದ್ಯಾನಗರ',
    'View Full Catalogue →': 'ಸಂಪೂರ್ಣ ಪಟ್ಟಿ ನೋಡಿ →',
    'Visit & Contact': 'ಭೇಟಿ ಮತ್ತು ಸಂಪರ್ಕ',
    'Visit Old Hubli to collect your packed order smoothly without waiting or extra trips.': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಗೆ ಭೇಟಿ ನೀಡಿ ಕಾಯದೆ ನಿಮ್ಮ ಸಿದ್ಧಪಡಿಸಿದ ಆರ್ಡರ್ ತೆಗೆದುಕೊಳ್ಳಿ.',
    'Visit Us': 'ಭೇಟಿ ನೀಡಿ',
    'Water pumps and motors for home and small commercial use — ask for sizes.': 'ಮನೆ ಮತ್ತು ಸಣ್ಣ ವಾಣಿಜ್ಯ ಬಳಕೆಗೆ ನೀರಿನ ಪಂಪ್ ಮತ್ತು ಮೋಟಾರ್‌ಗಳು — ಅಳತೆಗಾಗಿ ಕೇಳಿ.',
    'We Deal In': 'ನಮ್ಮಲ್ಲಿ ಲಭ್ಯವಿರುವುದು',
    'We are located in Old Hubli and serve customers across Hubballi and nearby Dharwad areas. Call or WhatsApp to confirm shop timings and stock pickup.': 'ನಾವು ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಯಲ್ಲಿದ್ದು, ಇಡೀ ಹುಬ್ಬಳ್ಳಿ ಮತ್ತು ಧಾರವಾಡ ಭಾಗದ ಗ್ರಾಹಕರಿಗೆ ಸೇವೆ ನೀಡುತ್ತೇವೆ. ಸಮಯ ಮತ್ತು ಪಿಕ್‌ಅಪ್‌ಗಾಗಿ ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.',
    'We believe buying electrical material or asking about a repair should be clear, local and hassle-free — right rates, honest guidance and fast WhatsApp replies.': 'ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸಾಮಗ್ರಿ ಖರೀದಿ ಅಥವಾ ರಿಪೇರಿ ವಿಚಾರಣೆ ಸರಳ, ಸ್ಥಳೀಯ ಮತ್ತು ಚಿಂತೆರಹಿತವಾಗಿರಬೇಕು — ಸರಿಯಾದ ದರ, ಪ್ರಾಮಾಣಿಕ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ವೇಗದ ವಾಟ್ಸಾಪ್ ಉತ್ತರ.',
    'We reply on WhatsApp. Confirm first, then visit or arrange pickup.': 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಉತ್ತರಿಸುತ್ತೇವೆ. ಮೊದಲು ಖಚಿತಪಡಿಸಿ, ನಂತರ ಭೇಟಿ ನೀಡಿ.',
    'We reply with product availability, current rates, or the right guidance for your repair need.': 'ಉತ್ಪನ್ನ ಲಭ್ಯತೆ, ಇಂದಿನ ದರ ಅಥವಾ ರಿಪೇರಿ ಮಾರ್ಗದರ್ಶನವನ್ನು ನಾವು ತಿಳಿಸುತ್ತೇವೆ.',
    'What We Handle': 'ನಾವು ನೀಡುವ ಸೇವೆಗಳು',
    'What areas do you serve?': 'ಯಾವ ಪ್ರದೇಶಗಳಿಗೆ ಸೇವೆ ನೀಡುತ್ತೀರಿ?',
    'What matters to us': 'ನಮ್ಮ ಪ್ರಾಮುಖ್ಯತೆಗಳು',
    'What we deal in': 'ನಮ್ಮಲ್ಲಿ ಏನೇನು ಸಿಗುತ್ತದೆ',
    'WhatsApp': 'ವಾಟ್ಸಾಪ್',
    'WhatsApp Enquiry': 'ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ',
    'WhatsApp Enquiry →': 'ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ →',
    'WhatsApp your list, confirm rate and stock, then drop in only to collect. Saves time and trips.': 'ಪಟ್ಟಿಯನ್ನು ವಾಟ್ಸಾಪ್ ಮಾಡಿ, ದರ ಮತ್ತು ಸ್ಟಾಕ್ ಖಚಿತಪಡಿಸಿ, ಕೇವಲ ತೆಗೆದುಕೊಳ್ಳಲು ಬನ್ನಿ.',
    'Whether you are replacing one switch at home, fixing a tripping MCB board, or sourcing material for a full renovation in Old Hubli, start with one WhatsApp message.': 'ಮನೆಯಲ್ಲಿ ಒಂದು ಸ್ವಿಚ್ ಬದಲಾವಣೆಯಾಗಲಿ, MCB ಟ್ರಿಪ್ ಸಮಸ್ಯೆಯಾಗಲಿ ಅಥವಾ ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಯಲ್ಲಿ ಪೂರ್ಣ ನವೀಕರಣದ ಸಾಮಗ್ರಿಯಾಗಲಿ — ಒಂದೇ ವಾಟ್ಸಾಪ್ ಸಂದೇಶದಿಂದ ಶುರು ಮಾಡಿ.',
    'Whether you need a single LED bulb, a coil of house wiring cable, or a complete switchboard setup, A R Ventures keeps everyday electrical sales and service enquiries connected under one phone number.': 'ಒಂದು LED ಬಲ್ಬ್ ಇರಲಿ, ಹೌಸ್ ವೈರಿಂಗ್ ಕಾಯಿಲ್ ಇರಲಿ ಅಥವಾ ಪೂರ್ಣ ಸ್ವಿಚ್‌ಬೋರ್ಡ್ ಸೆಟ್‌ಅಪ್ ಇರಲಿ — ಎ ಆರ್ ವೆಂಚರ್ಸ್‌ನಲ್ಲಿ ಮಾರಾಟ ಮತ್ತು ಸೇವಾ ವಿಚಾರಣೆ ಒಂದೇ ನಂಬರ್‌ನಲ್ಲಿ ಲಭ್ಯ.',
    'Who We Serve': 'ಯಾರಿಗೆ ಸೇವೆ ನೀಡುತ್ತೇವೆ',
    'Why A R Ventures': 'ಏಕೆ ಎ ಆರ್ ವೆಂಚರ್ಸ್',
    'Wire size, quantity, or what stopped working — one line is plenty.': 'ವೈರ್ ಅಳತೆ, ಪ್ರಮಾಣ ಅಥವಾ ಏನು ಹಾಳಾಗಿದೆ — ಒಂದು ಸಾಲು ಸಾಕು.',
    'Wires & Cables': 'ವೈರ್ ಮತ್ತು ಕೇಬಲ್',
    'Wires & Switches': 'ವೈರ್ ಮತ್ತು ಸ್ವಿಚ್',
    'Wiring': 'ವೈರಿಂಗ್',
    'Yes. Homeowners building or renovating, shopkeepers, electricians and contractors can send their full material list on WhatsApp for a combined quotation enquiry.': 'ಹೌದು. ಮನೆ ಕಟ್ಟುವವರು, ಅಂಗಡಿಯವರು, ಎಲೆಕ್ಟ್ರಿಷಿಯನ್‌ಗಳು ಮತ್ತು ಗುತ್ತಿಗೆದಾರರು ತಮ್ಮ ಪೂರ್ಣ ಪಟ್ಟಿಯನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ ಕೊಟೇಶನ್ ಪಡೆಯಬಹುದು.',
    'Yes. Sharing a clear photo or short video on WhatsApp helps us understand the fault faster and guide you on the next step or required replacement parts.': 'ಹೌದು. ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸ್ಪಷ್ಟ ಫೋಟೋ ಅಥವಾ ಚಿಕ್ಕ ವಿಡಿಯೋ ಕಳುಹಿಸಿದರೆ ಸಮಸ್ಯೆ ಬೇಗ ಅರ್ಥವಾಗಿ ಸರಿಯಾದ ಸಲಹೆ ನೀಡಬಹುದು.',
    'Your Old Hubli electrical partner': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಯ ನಿಮ್ಮ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸಂಗಾತಿ',
    'Your detail': 'ನಿಮ್ಮ ವಿವರ',
    'Your enquiry list': 'ನಿಮ್ಮ ವಿಚಾರಣೆ ಪಟ್ಟಿ',
    'Your name': 'ನಿಮ್ಮ ಹೆಸರು',
    'Your neighbourhood electrical store in Old Hubli, Hubballi. Wires, switches, LED lighting, fans, MCBs, motors, pumps, tools and repair enquiries on WhatsApp.': 'ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿಯ ನಿಮ್ಮ ನೆಚ್ಚಿನ ಎಲೆಕ್ಟ್ರಿಕಲ್ ಅಂಗಡಿ. ವೈರ್, ಸ್ವಿಚ್, LED ಲೈಟಿಂಗ್, ಫ್ಯಾನ್, MCB, ಮೋಟಾರ್, ಪಂಪ್, ಟೂಲ್ಸ್ ಮತ್ತು ರಿಪೇರಿ ವಿಚಾರಣೆಗಳು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ.',
    'on any category card above to drop it straight into your list.': 'ಕ್ಲಿಕ್ ಮಾಡಿ ನೇರವಾಗಿ ನಿಮ್ಮ ಪಟ್ಟಿಗೆ ಸೇರಿಸಬಹುದು.',
    '© 2026 A R Ventures, Old Hubli. All rights reserved.': '© 2026 ಎ ಆರ್ ವೆಂಚರ್ಸ್, ಹಳೆಯ ಹುಬ್ಬಳ್ಳಿ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
    'Remove': 'ತೆಗೆಯಿರಿ'
  };

  var origTextNodes = new Map();
  var origPlaceholders = new Map();
  var origTitle = document.title;

  function norm(s) {
    return (s || '').replace(/\s+/g, ' ').trim();
  }

  function snapshot() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.parentElement) return NodeFilter.FILTER_REJECT;
        var tag = node.parentElement.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || tag === 'NOSCRIPT') {
          return NodeFilter.FILTER_REJECT;
        }
        if (node.parentElement.closest('#langToggle')) return NodeFilter.FILTER_REJECT;
        var v = norm(node.nodeValue);
        if (!v || !KN[v]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) {
      if (!origTextNodes.has(n)) {
        origTextNodes.set(n, n.nodeValue);
      }
    }
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(function (el) {
      if (!origPlaceholders.has(el)) {
        origPlaceholders.set(el, el.getAttribute('placeholder'));
      }
    });
  }

  function applyLang(lang) {
    var isKn = lang === 'kn';
    document.documentElement.lang = isKn ? 'kn' : 'en';
    snapshot();

    origTextNodes.forEach(function (orig, node) {
      if (!node.isConnected) return;
      var trimmed = norm(orig);
      if (isKn && KN[trimmed]) {
        var lead = orig.match(/^\s*/)[0];
        var trail = orig.match(/\s*$/)[0];
        node.nodeValue = lead + KN[trimmed] + trail;
      } else {
        node.nodeValue = orig;
      }
    });

    origPlaceholders.forEach(function (orig, el) {
      if (!el.isConnected) return;
      el.setAttribute('placeholder', (isKn && PLACEHOLDERS[orig]) ? PLACEHOLDERS[orig] : orig);
    });

    if (isKn && TITLES[origTitle]) {
      document.title = TITLES[origTitle];
    } else {
      document.title = origTitle;
    }

    var toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.textContent = isKn ? 'EN' : 'ಕನ್ನಡ';
      toggle.setAttribute('aria-label', isKn ? 'Switch site to English' : 'ಸೈಟ್ ಅನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಿ');
      toggle.setAttribute('aria-pressed', isKn ? 'true' : 'false');
    }

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    window.dispatchEvent(new CustomEvent('arv:langchange', { detail: { lang: lang } }));
  }

  function currentLang() {
    try { return localStorage.getItem(STORAGE_KEY) || 'en'; } catch (e) { return 'en'; }
  }

  window.ARV_I18N = {
    getLang: currentLang,
    setLang: applyLang,
    t: function (en) { return currentLang() === 'kn' && KN[en] ? KN[en] : en; },
    placeholder: function (en) { return currentLang() === 'kn' && PLACEHOLDERS[en] ? PLACEHOLDERS[en] : en; }
  };

  function init() {
    var toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        applyLang(currentLang() === 'kn' ? 'en' : 'kn');
      });
    }
    var saved = currentLang();
    if (saved === 'kn') {
      applyLang('kn');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
