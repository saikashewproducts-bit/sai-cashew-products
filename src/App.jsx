import React, { useEffect, useMemo, useState } from 'react';
import { Menu, X, MessageCircle, ArrowUpRight, Leaf, ShieldCheck, PackageCheck, Truck, MapPin, Phone, Mail, ChevronDown, ChevronLeft, ChevronRight, Sun, Moon } from 'lucide-react';
import { createGoogleFormEntries, GOOGLE_FORM_RESPONSE_TARGET, GOOGLE_FORM_RESPONSE_URL } from './googleFormSubmission.js';

// IMPORTANT: Replace this with the business WhatsApp number in international format.
// India example: 919876543210 (country code + number, no +, spaces or dashes).
const WHATSAPP_NUMBER = '919323713583';
const BUSINESS_LOCATION_URL = 'https://maps.app.goo.gl/SN6ELjpBGxPfFsAz5';
const BUSINESS_LOCATION_MAP_EMBED_URL = 'https://maps.google.com/maps?q=17.4954629%2C73.3885526&z=15&output=embed';
const imageUrl = path => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
const packagingPhoto = imageUrl('/images/products/originals/packaging.jpeg');
const roastedKharaPhoto = imageUrl('/images/products/originals/roasted-khara.jpeg');
const periPeriPhoto = imageUrl('/images/products/originals/peri-peri.jpeg');
const assortmentPhoto = imageUrl('/images/products/assortment/assortment-tray.png');

const products = [
  {
    id: 'whole-w320', name: 'Whole Cashews W320', category: 'Classic', description: 'A versatile everyday favourite with a naturally rich, creamy bite.',
    images: [
      packagingPhoto,
      imageUrl('/images/products/whole-cashews/whole-cashews-01.jpg'),
      imageUrl('/images/products/whole-cashews/whole-cashews-02.jpg'),
      assortmentPhoto
    ],
    tag: 'Bestseller'
  },
  {
    id: 'premium-w240', name: 'Premium Cashews W240', category: 'Premium', description: 'Larger kernels selected for a satisfying crunch and premium finish.',
    images: [
      packagingPhoto,
      imageUrl('/images/products/premium-cashews/premium-cashews-01.jpg'),
      imageUrl('/images/products/premium-cashews/premium-cashews-02.jpg'),
      assortmentPhoto
    ],
    tag: 'Premium pick'
  },
  {
    id: 'roasted-salted', name: 'Roasted & Salted', category: 'Flavoured', description: 'Gently roasted and lightly salted for a savoury, crunchy snack.',
    images: [
      roastedKharaPhoto,
      imageUrl('/images/products/roasted-salted-cashews/roasted-salted-cashews-01.jpg'),
      imageUrl('/images/products/roasted-salted-cashews/roasted-salted-cashews-02.jpg'),
      assortmentPhoto
    ],
    tag: 'Snack favourite'
  },
  {
    id: 'masala', name: 'Masala Cashews', category: 'Flavoured', description: 'A bold, flavourful twist for snack time and get-togethers.',
    images: [
      packagingPhoto,
      imageUrl('/images/products/masala-cashews/masala-cashews-01.jpg'),
      imageUrl('/images/products/garam-masala-cashews/garam-masala-cashews-01.jpg'),
      assortmentPhoto
    ],
    tag: 'Spicy favourite'
  },
  {
    id: 'garam-masala', name: 'Garam Masala Cashews', category: 'Flavoured', description: 'A savoury cashew snack seasoned with garam masala.',
    images: [
      packagingPhoto,
      imageUrl('/images/products/garam-masala-cashews/garam-masala-cashews-01.jpg'),
      imageUrl('/images/products/masala-cashews/masala-cashews-01.jpg'),
      assortmentPhoto
    ],
    tag: 'Spiced favourite'
  },
  {
    id: 'peri-peri', name: 'Peri Peri Cashews', category: 'Flavoured', description: 'A bold peri peri flavour for a lively, savoury snack.',
    images: [
      periPeriPhoto,
      imageUrl('/images/products/peri-peri-cashews/peri-peri-cashews-01.jpg'),
      packagingPhoto,
      assortmentPhoto
    ],
    tag: 'Spicy favourite'
  },
  {
    id: 'pudina-mirchi', name: 'Pudina Mirchi Cashews', category: 'Flavoured', description: 'A refreshing mint and chilli flavour in every crunchy bite.',
    images: [
      packagingPhoto,
      imageUrl('/images/products/pudina-mirchi-cashews/pudina-mirchi-cashews-01.jpg'),
      imageUrl('/images/products/masala-cashews/masala-cashews-01.jpg'),
      assortmentPhoto
    ],
    tag: 'Fresh favourite'
  },
  {
    id: 'kaju-modak', name: 'Kaju Modak', category: 'Special', description: 'Kaju Modak is available in packaging. Ask us about pack options and availability.',
    images: [
      packagingPhoto,
      imageUrl('/images/products/kaju-modak/kaju-modak-01.png'),
      imageUrl('/images/products/kaju-modak/kaju-modak-02.png'),
      assortmentPhoto
    ],
    tag: 'Special treat'
  },
  {
    id: 'cashew-splits', name: 'Cashew Splits', category: 'Cooking', description: 'Great for sweets, gravies, baking and everyday cooking.',
    images: [
      packagingPhoto,
      imageUrl('/images/products/cashew-splits/cashew-splits-01.jpg'),
      imageUrl('/images/products/cashew-splits/cashew-splits-02.jpg'),
      assortmentPhoto
    ],
    tag: 'Kitchen essential'
  },
  {
    id: 'cashew-pieces', name: 'Cashew Pieces', category: 'Cooking', description: 'Convenient pieces for kheer, biryani, desserts and recipes.',
    images: [
      packagingPhoto,
      imageUrl('/images/products/cashew-pieces/cashew-pieces-01.jpg'),
      imageUrl('/images/products/cashew-pieces/cashew-pieces-02.jpg'),
      assortmentPhoto
    ],
    tag: 'Great for recipes'
  }
];

const categories = ['All', 'Classic', 'Premium', 'Flavoured', 'Cooking', 'Special'];
const packSizes = ['250 g', '500 g', '1 kg', '5 kg', '10 kg', 'custom'];
const farmPhotos = [
  { image: imageUrl('/images/farm-processing/originals/cashew-tree.jpeg'), titleKey: 'farmOrchardTitle', copyKey: 'farmOrchardCopy', altKey: 'farmOrchardAlt' },
  { image: imageUrl('/images/farm-processing/cashew-orchard.png'), titleKey: 'farmOrchardTitle', copyKey: 'farmOrchardCopy', altKey: 'farmOrchardAlt' },
  { image: imageUrl('/images/farm-processing/cashew-blossoms.png'), titleKey: 'farmBlossomsTitle', copyKey: 'farmBlossomsCopy', altKey: 'farmBlossomsAlt' },
  { image: imageUrl('/images/farm-processing/originals/cashew-fruit.jpeg'), titleKey: 'farmFruitTitle', copyKey: 'farmFruitCopy', altKey: 'farmFruitAlt' },
  { image: imageUrl('/images/farm-processing/cashew-fruit.png'), titleKey: 'farmFruitTitle', copyKey: 'farmFruitCopy', altKey: 'farmFruitAlt' },
  { image: imageUrl('/images/farm-processing/cashew-processing.png'), titleKey: 'farmProcessingTitle', copyKey: 'farmProcessingCopy', altKey: 'farmProcessingAlt' }
];

const copy = {
  en: {
    announcement: 'HANDPICKED QUALITY ✦ FRESHLY PACKED ✦ DELIVERY ACROSS INDIA — CONFIRM AVAILABILITY',
    home: 'Home', shop: 'Shop', story: 'Our Story', farm: 'Farm & processing', delivery: 'Delivery', contact: 'Contact',
    orderWhatsapp: 'Order on WhatsApp', language: 'Language', themeLight: 'Light mode', themeDark: 'Dark mode',
    heroBannerAlt: 'Shri Sai Cashew Products original homepage banner with its logo, cashews and FSSAI details.',
    heroEyebrow: 'THE ART OF GOOD TASTE', heroOne: 'The finest', heroTwo: 'cashews,', heroThree: 'naturally.',
    heroCopy: 'Carefully selected. Freshly packed. A little luxury in every handful.',
    explore: 'Explore our collection', heroNote: 'QUALITY YOU CAN TASTE · CARE YOU CAN TRUST',
    stamp: 'PURE QUALITY', est: 'EST. WITH CARE', about: 'A LITTLE ABOUT US',
    introTitle: 'Good things begin with good ingredients.',
    introCopy: 'At Shri Sai Cashew Products, we believe that every kernel should bring freshness, flavour and quality to your table. Explore our selection of classic, premium and flavoured cashews, packed with care.',
    collection: 'THE COLLECTION', selection: 'Our cashew selection', selectionSub: 'Find your favourite way to enjoy cashews.',
    farmEyebrow: 'OUR FARM & PROCESSING', farmTitle: 'From the orchard to your table.',
    farmCopy: 'Original farm photos alongside earlier farm and processing images show cashew trees, fruit and preparation.',
    farmOrchardTitle: 'Young cashews on the tree', farmOrchardCopy: 'A close look at cashew nuts growing directly on our trees.',
    farmOrchardAlt: 'Young cashew nuts growing on a tree.',
    farmBlossomsTitle: 'Cashew orchard', farmBlossomsCopy: 'A view of the cashew orchard where the crop grows.',
    farmBlossomsAlt: 'Cashew trees growing in an orchard.',
    farmFruitTitle: 'The cashew fruit', farmFruitCopy: 'The cashew fruit and the nut attached to it are shown here on the tree.',
    farmFruitAlt: 'A ripe cashew apple with its attached nut among green leaves.',
    farmProcessingTitle: 'Cashew processing', farmProcessingCopy: 'A look at cashews prepared for sorting and packing.',
    farmProcessingAlt: 'Cashew nuts arranged during processing.',
    assortmentAlt: 'Packaged cashews and dry fruits from Shri Sai Cashew Products.',
    previousImage: 'Previous photo', nextImage: 'Next photo', brandSlogan: 'शुद्धतेची चव कोकणची ओळख',
    filterLabel: 'Filter products', choosePack: 'Choose pack size',
    enquireOrder: 'Enquire & order', priceNote: 'Packs are available from 250 g up to 10 kg, with custom quantities on request. We will share the price and confirm availability on WhatsApp.',
    customPack: 'Custom quantity', customPackLabel: 'Enter your preferred quantity',
    customPackPlaceholder: 'For example, 750 g or 12 kg',
    promiseQuality: 'Quality selected', promiseQualityCopy: 'Carefully chosen cashews', promisePacked: 'Freshly packed',
    promisePackedCopy: 'Packed with attention and care', promiseSecure: 'Secure packaging',
    promiseSecureCopy: 'Protected for the journey', promiseDelivery: 'Doorstep delivery', promiseDeliveryCopy: 'Delivery options on request',
    fromStore: 'FROM OUR STORE TO YOUR DOOR', deliveryTitle: 'Delivery, made simple.',
    deliveryCopy: 'Delivery charges depend on your location, order weight and courier availability. We confirm the shipping charge and estimated delivery timeline with you on WhatsApp before you place your order.',
    checkPin: 'Check delivery availability', pinPlaceholder: 'Enter 6-digit PIN code', check: 'Check',
    invalidPin: 'Please enter a valid 6-digit PIN code.',
    pinThanks: 'Thanks! Ask us on WhatsApp to confirm delivery availability and charges for',
    askShipping: 'Ask us about shipping', waPlaceOrder: 'Hello! I would like to place an order with Shri Sai Cashew Products.',
    waShipping: 'Hello! Please share delivery charges and estimated delivery time for my location.',
    waContact: 'Hello Shri Sai Cashew Products! I have an enquiry.',
    waGeneral: 'Hello! I would like to know more about Shri Sai Cashew Products.',
    waOrderIntro: 'Hello Shri Sai Cashew Products! I would like to order:',
    waProduct: 'Product', waPack: 'Pack size',
    waConfirm: 'Please confirm availability, final price and delivery charges.',
    contactEyebrow: "LET'S TALK CASHEWS",
    contactTitle: 'Your next favourite snack is a message away.',
    contactLead: 'For orders, bulk enquiries, product details or delivery questions, reach out to us directly.',
    ownerEyebrow: 'OWNER DETAILS', ownerName: 'Gopinath Gurav',
    ownerRole: 'Owner, Shri Sai Cashew Products',
    ownerCopy: 'For orders and product enquiries, contact the owner directly.',
    ownerPhotoAlt: 'Portrait of Gopinath Gurav, owner of Shri Sai Cashew Products.',
    ownerBannerAlt: 'Owner and delivery banner for Shri Sai Cashew Products.',
    productBannerAlt: 'Shri Sai Cashew Products banner showing the packaged cashew range.',
    chatOrder: 'Chat with us to order', phoneLabel: 'PHONE', phoneValue: '+91 93237 13583',
    secondPhoneLabel: 'ALTERNATE PHONE', secondPhoneValue: '+91 87798 87190',
    emailLabel: 'EMAIL', locationLabel: 'LOCATION', locationValue: 'Kaundhar Tamhane, Guravwadi, Chiplun, Ratnagiri, Maharashtra, India',
    footerTagline: 'Thoughtfully selected. Beautifully packed. Shared with care.',
    mapTitle: 'Find us in Kaundhar Tamhane', openMap: 'Open location in Google Maps',
    footerEnd: 'Made for the love of good cashews.', chat: 'Chat with us',
    withCare: 'WITH CARE', rightsReserved: 'All rights reserved.',
    offersEyebrow: 'STAY IN THE LOOP', offersTitle: 'Get offers and updates.',
    offersCopyLocal: 'Sign up to receive new product, offer and store updates. Your details are saved to the local Excel workbook on this computer.',
    offersCopy: 'Sign up for product, offer and store updates. Your details are submitted to our Google Form and its linked response sheet.',
    name: 'Full name', phone: 'Contact number', email: 'Email address', address: 'Address',
    consent: 'I consent to sharing these details with Shri Sai Cashew Products for offers and updates, and storing them in its private offers spreadsheet.',
    submitOffers: 'Save details for offers', savingOffers: 'Saving…',
    privacyNoteLocal: 'Submitting saves your details in local-data/offers.xlsx inside this project. They are not sent to WhatsApp or uploaded online.',
    offersSaved: 'Your details were saved to the offers spreadsheet.',
    saveFailed: 'Could not save your details.',
    sendingOffers: 'Sending…',
    googleFormSubmitFailed: 'Could not start the Google Forms submission.',
    offersNotConfigured: 'The online offers form is not configured yet. Please contact the store on WhatsApp.',
    productWhole: 'Whole Cashews W320', descWhole: 'A versatile everyday favourite with a naturally rich, creamy bite.',
    productPremium: 'Premium Cashews W240', descPremium: 'Larger kernels selected for a satisfying crunch and premium finish.',
    productRoasted: 'Roasted & Salted', descRoasted: 'Gently roasted and lightly salted for a savoury, crunchy snack.',
    productMasala: 'Masala Cashews', descMasala: 'A bold, flavourful twist for snack time and get-togethers.',
    productGaramMasala: 'Garam Masala Cashews', descGaramMasala: 'A savoury cashew snack seasoned with garam masala.',
    productPeriPeri: 'Peri Peri Cashews', descPeriPeri: 'A bold peri peri flavour for a lively, savoury snack.',
    productPudinaMirchi: 'Pudina Mirchi Cashews', descPudinaMirchi: 'A refreshing mint and chilli flavour in every crunchy bite.',
    productKajuModak: 'Kaju Modak', descKajuModak: 'Kaju Modak is available in packs. Ask us about pack options and availability.',
    productSplits: 'Cashew Splits', descSplits: 'Great for sweets, gravies, baking and everyday cooking.',
    productPieces: 'Cashew Pieces', descPieces: 'Convenient pieces for kheer, biryani, desserts and recipes.',
    tagBest: 'Bestseller', tagPremium: 'Premium pick', tagSnack: 'Snack favourite',
    tagSpicy: 'Spicy favourite', tagSpiced: 'Spiced favourite', tagFresh: 'Fresh favourite', tagSpecial: 'Special treat',
    tagKitchen: 'Kitchen essential', tagRecipe: 'Great for recipes',
    catAll: 'All', catClassic: 'Classic', catPremium: 'Premium', catFlavoured: 'Flavoured', catCooking: 'Cooking', catSpecial: 'Special'
  },
  hi: {
    announcement: 'चुनिंदा गुणवत्ता ✦ ताज़गी से पैक ✦ पूरे भारत में डिलीवरी — उपलब्धता की पुष्टि करें',
    home: 'होम', shop: 'उत्पाद', story: 'हमारी कहानी', farm: 'बागान और प्रसंस्करण', delivery: 'डिलीवरी', contact: 'संपर्क',
    orderWhatsapp: 'WhatsApp पर ऑर्डर करें', language: 'भाषा', themeLight: 'लाइट मोड', themeDark: 'डार्क मोड',
    heroBannerAlt: 'श्री साई काजू प्रोडक्ट्स का लोगो, काजू और FSSAI जानकारी वाला मूल होमपेज बैनर।',
    heroEyebrow: 'स्वाद की कला', heroOne: 'बेहतरीन', heroTwo: 'काजू,', heroThree: 'कुदरती।',
    heroCopy: 'ध्यान से चुने गए और ताज़गी बनाए रखते हुए पैक किए गए। हर मुट्ठी में खास स्वाद।',
    explore: 'हमारे उत्पाद देखें', heroNote: 'स्वाद में गुणवत्ता · भरोसे में देखभाल',
    stamp: 'शुद्ध गुणवत्ता', est: 'देखभाल से तैयार', about: 'हमारे बारे में',
    introTitle: 'अच्छी चीज़ों की शुरुआत अच्छी सामग्री से होती है।',
    introCopy: 'श्री साई काजू प्रोडक्ट्स में हमारा विश्वास है कि हर दाना ताज़ा, स्वादिष्ट और बेहतरीन गुणवत्ता वाला हो। हमारे क्लासिक, प्रीमियम और फ्लेवर्ड काजू देखिए—हर पैक सावधानी से तैयार किया जाता है।',
    collection: 'हमारा संग्रह', selection: 'हमारे काजू', selectionSub: 'काजू का अपना पसंदीदा स्वाद चुनें।',
    farmEyebrow: 'हमारा काजू बागान और प्रसंस्करण', farmTitle: 'बागान से आपकी थाली तक।',
    farmCopy: 'हमारे असली बागान के साथ पुराने बागान और प्रसंस्करण चित्रों में पेड़, फल और काजू तैयार करने की झलक।',
    farmOrchardTitle: 'पेड़ पर उगते काजू', farmOrchardCopy: 'हमारे पेड़ों पर सीधे उगते काजू की नज़दीकी तस्वीर।',
    farmOrchardAlt: 'पेड़ पर उगते छोटे काजू।',
    farmBlossomsTitle: 'काजू का बागान', farmBlossomsCopy: 'काजू की फसल उगाने वाले बागान का दृश्य।',
    farmBlossomsAlt: 'बागान में उगते काजू के पेड़।',
    farmFruitTitle: 'काजू का फल',         farmFruitCopy: 'इस तस्वीर में पेड़ पर काजू का फल और उससे जुड़ा काजू, दोनों दिखाई देते हैं।',
    farmFruitAlt: 'हरे पत्तों के बीच पेड़ पर लगा काजू का फल और उससे जुड़ा काजू।',
    farmProcessingTitle: 'काजू प्रसंस्करण', farmProcessingCopy: 'छँटाई और पैकिंग के लिए तैयार किए गए काजू की झलक।',
    farmProcessingAlt: 'प्रसंस्करण के दौरान सजाए गए काजू।',
    assortmentAlt: 'श्री साई काजू प्रोडक्ट्स के पैक किए गए काजू और ड्राई फ्रूट्स।',
    previousImage: 'पिछली तस्वीर', nextImage: 'अगली तस्वीर', brandSlogan: 'शुद्धतेची चव कोकणची ओळख',
    filterLabel: 'उत्पाद छाँटें', choosePack: 'पैक का आकार चुनें',
    enquireOrder: 'पूछें और ऑर्डर करें', priceNote: '250 ग्राम से 10 किलो तक के पैक उपलब्ध हैं। ज़रूरत के अनुसार दूसरी मात्रा भी मँगाई जा सकती है। कीमत WhatsApp पर बताएँगे और उपलब्धता की पुष्टि करेंगे।',
    customPack: 'अपनी मात्रा चुनें', customPackLabel: 'अपनी पसंद की मात्रा दर्ज करें',
    customPackPlaceholder: 'जैसे, 750 ग्राम या 12 किलो',
    promiseQuality: 'चुनिंदा काजू', promiseQualityCopy: 'ध्यान से चुने गए काजू', promisePacked: 'ताज़ा पैकिंग',
    promisePackedCopy: 'ध्यान और देखभाल से पैक किए गए', promiseSecure: 'सुरक्षित पैकेजिंग',
    promiseSecureCopy: 'सफ़र के लिए सुरक्षित', promiseDelivery: 'घर तक डिलीवरी', promiseDeliveryCopy: 'डिलीवरी विकल्प पूछें',
    fromStore: 'हमारी दुकान से आपके घर तक', deliveryTitle: 'आसान डिलीवरी।',
    deliveryCopy: 'डिलीवरी शुल्क आपके स्थान, ऑर्डर के वज़न और कूरियर की उपलब्धता पर निर्भर करता है। ऑर्डर लेने से पहले हम WhatsApp पर शुल्क और अनुमानित डिलीवरी समय की पुष्टि करेंगे।',
    checkPin: 'डिलीवरी उपलब्धता जाँचें', pinPlaceholder: '6 अंकों का PIN कोड डालें', check: 'जाँचें',
    invalidPin: 'कृपया 6 अंकों का मान्य PIN कोड दर्ज करें।',
    pinThanks: 'धन्यवाद! इस PIN कोड पर डिलीवरी की उपलब्धता और शुल्क जानने के लिए हमें WhatsApp पर संदेश भेजें:',
    askShipping: 'शिपिंग के बारे में पूछें',
    waPlaceOrder: 'नमस्ते! मैं श्री साई काजू प्रोडक्ट्स से ऑर्डर करना चाहता/चाहती हूँ।',
    waShipping: 'नमस्ते! कृपया मेरे स्थान के लिए डिलीवरी शुल्क और अनुमानित समय बताएँ।',
    waContact: 'नमस्ते श्री साई काजू प्रोडक्ट्स! मुझे कुछ जानकारी चाहिए।',
    waGeneral: 'नमस्ते! मैं श्री साई काजू प्रोडक्ट्स के बारे में और जानना चाहता/चाहती हूँ।',
    waOrderIntro: 'नमस्ते श्री साई काजू प्रोडक्ट्स! मैं यह ऑर्डर करना चाहता/चाहती हूँ:',
    waProduct: 'उत्पाद', waPack: 'पैक का आकार',
    waConfirm: 'कृपया उपलब्धता, अंतिम कीमत और डिलीवरी शुल्क की पुष्टि करें।',
    contactEyebrow: 'काजू के बारे में बात करें',
    contactTitle: 'आपका अगला पसंदीदा स्नैक बस एक संदेश दूर है।',
    contactLead: 'ऑर्डर, थोक पूछताछ, उत्पाद की जानकारी या डिलीवरी के सवालों के लिए हमसे संपर्क करें।',
    ownerEyebrow: 'मालिक का परिचय', ownerName: 'गोपीनाथ गुरव',
    ownerRole: 'श्री साई काजू प्रोडक्ट्स के मालिक',
    ownerCopy: 'ऑर्डर और उत्पादों की जानकारी के लिए सीधे मालिक से संपर्क करें।',
    ownerPhotoAlt: 'श्री साई काजू प्रोडक्ट्स के मालिक गोपीनाथ गुरव का चित्र।',
    ownerBannerAlt: 'श्री साई काजू प्रोडक्ट्स के मालिक और डिलीवरी का बैनर।',
    productBannerAlt: 'श्री साई काजू प्रोडक्ट्स के पैक किए गए काजू की किस्मों का बैनर।',
    chatOrder: 'ऑर्डर के लिए चैट करें', phoneLabel: 'फ़ोन', phoneValue: '+91 93237 13583',
    secondPhoneLabel: 'वैकल्पिक फ़ोन', secondPhoneValue: '+91 87798 87190',
    emailLabel: 'ईमेल', locationLabel: 'पता', locationValue: 'कौंधर ताम्हणे, गुरववाडी, चिपळूण, रत्नागिरी, महाराष्ट्र, भारत',
    footerTagline: 'हमारे काजू ध्यान से चुने जाते हैं, खूबसूरती से पैक किए जाते हैं और अपनत्व के साथ आप तक पहुँचाए जाते हैं।',
    mapTitle: 'कौंधर ताम्हणे में हमसे मिलें', openMap: 'Google Maps में स्थान खोलें',
    footerEnd: 'अच्छे काजू का आनंद लें।', chat: 'हमसे चैट करें',
    withCare: 'सावधानी से', rightsReserved: 'सर्वाधिकार सुरक्षित।',
    offersEyebrow: 'अपडेट पाते रहें', offersTitle: 'ऑफ़र और नई जानकारी पाएँ।',
    offersCopyLocal: 'नए उत्पादों, ऑफ़र और दुकान की जानकारी पाने के लिए फ़ॉर्म भरें। आपकी जानकारी इस कंप्यूटर की स्थानीय Excel शीट में सहेजी जाएगी।',
    offersCopy: 'नए उत्पादों, ऑफ़र और दुकान की जानकारी के लिए फ़ॉर्म भरें। आपकी जानकारी स्टोर के Google फ़ॉर्म और उससे जुड़ी शीट में भेजी जाएगी।',
    name: 'पूरा नाम', phone: 'संपर्क नंबर', email: 'ईमेल पता', address: 'पता',
    consent: 'मैं ऑफ़र और अपडेट पाने के लिए यह जानकारी श्री साई काजू प्रोडक्ट्स के साथ साझा करने और उनकी निजी ऑफ़र शीट में सहेजने की सहमति देता/देती हूँ।',
    submitOffers: 'ऑफ़र के लिए जानकारी सहेजें', savingOffers: 'सहेजा जा रहा है…',
    privacyNoteLocal: 'भेजने पर जानकारी इस प्रोजेक्ट की local-data/offers.xlsx फ़ाइल में सहेजी जाएगी। यह WhatsApp पर नहीं भेजी जाएगी और न ही ऑनलाइन अपलोड होगी।',
    offersSaved: 'आपकी जानकारी ऑफ़र स्प्रेडशीट में सहेज दी गई है।',
    saveFailed: 'जानकारी सहेजी नहीं जा सकी।',
    sendingOffers: 'भेजा जा रहा है…',
    googleFormSubmitFailed: 'Google फ़ॉर्म सबमिशन शुरू नहीं हो सका।',
    offersNotConfigured: 'ऑनलाइन ऑफ़र फ़ॉर्म अभी सेट नहीं है। कृपया WhatsApp पर स्टोर से संपर्क करें।',
    productWhole: 'साबुत काजू W320', descWhole: 'रोज़ाना के लिए बेहतरीन—भरपूर और मलाईदार स्वाद के साथ।',
    productPremium: 'प्रीमियम काजू W240', descPremium: 'बेहतरीन कुरकुरे स्वाद के लिए चुने गए बड़े दाने।',
    productRoasted: 'भुने और नमकीन', descRoasted: 'हल्के भुने और नमक के साथ तैयार, स्वादिष्ट व कुरकुरे काजू।',
    productMasala: 'मसाला काजू', descMasala: 'नाश्ते और दोस्तों के साथ समय बिताने के लिए चटपटा स्वाद।',
    productGaramMasala: 'गरम मसाला काजू', descGaramMasala: 'गरम मसाले के स्वाद वाले नमकीन काजू।',
    productPeriPeri: 'पेरी-पेरी काजू', descPeriPeri: 'चटपटे पेरी-पेरी स्वाद वाले कुरकुरे काजू।',
    productPudinaMirchi: 'पुदीना-मिर्च काजू', descPudinaMirchi: 'पुदीने और मिर्च के स्वाद वाले कुरकुरे काजू।',
    productKajuModak: 'काजू मोदक', descKajuModak: 'काजू मोदक पैक में उपलब्ध है। पैक के विकल्पों और उपलब्धता के लिए हमसे पूछें।',
    productSplits: 'काजू के आधे टुकड़े', descSplits: 'मिठाइयों, ग्रेवी, बेकिंग और रोज़मर्रा के व्यंजनों के लिए बढ़िया।',
    productPieces: 'काजू के टुकड़े', descPieces: 'खीर, बिरयानी, मिठाई और व्यंजनों के लिए।',
    tagBest: 'सबसे पसंदीदा', tagPremium: 'प्रीमियम चयन', tagSnack: 'लोकप्रिय स्नैक',
    tagSpicy: 'मसालेदार पसंद', tagSpiced: 'मसालेदार पसंद', tagFresh: 'ताज़ा स्वाद', tagSpecial: 'खास मिठाई',
    tagKitchen: 'रसोई का साथी', tagRecipe: 'व्यंजनों के लिए बढ़िया',
    catAll: 'सभी', catClassic: 'क्लासिक', catPremium: 'प्रीमियम', catFlavoured: 'स्वाद वाले', catCooking: 'खाना पकाने के लिए', catSpecial: 'विशेष उत्पाद'
  },
  mr: {
    announcement: 'निवडक गुणवत्ता ✦ ताजेपणा जपून पॅक केलेले ✦ संपूर्ण भारतात डिलिव्हरी — उपलब्धता तपासा',
    home: 'मुख्यपृष्ठ', shop: 'उत्पादने', story: 'आमची कहाणी', farm: 'बाग आणि प्रक्रिया', delivery: 'डिलिव्हरी', contact: 'संपर्क',
    orderWhatsapp: 'WhatsApp वर ऑर्डर करा', language: 'भाषा', themeLight: 'लाईट मोड', themeDark: 'डार्क मोड',
    heroBannerAlt: 'श्री साई काजू प्रॉडक्ट्सचा लोगो, काजू आणि FSSAI माहितीसह मूळ होमपेज बॅनर.',
    heroEyebrow: 'चवीची कला', heroOne: 'उत्तम', heroTwo: 'काजू,', heroThree: 'नैसर्गिक.',
    heroCopy: 'काळजीपूर्वक निवडलेले आणि ताजेपणा टिकवून पॅक केलेले. प्रत्येक घासात खास चव.',
    explore: 'आमची उत्पादने पाहा', heroNote: 'चवीत गुणवत्ता · विश्वासात काळजी',
    stamp: 'शुद्ध गुणवत्ता', est: 'काळजीपूर्वक तयार', about: 'आमच्याविषयी',
    introTitle: 'चांगल्या गोष्टींची सुरुवात चांगल्या घटकांपासून होते.',
    introCopy: 'श्री साई काजू प्रॉडक्ट्समध्ये प्रत्येक काजू ताजा, चवदार आणि दर्जेदार असावा, असा आमचा विश्वास आहे. काळजीपूर्वक पॅक केलेले क्लासिक, प्रीमियम आणि वेगवेगळ्या चवींचे काजू पाहा.',
    collection: 'आमचा संग्रह', selection: 'आमचे काजू', selectionSub: 'काजूचा तुमचा आवडता प्रकार निवडा.',
    farmEyebrow: 'आमची काजूची बाग आणि प्रक्रिया', farmTitle: 'बागेपासून तुमच्या ताटापर्यंत.',
    farmCopy: 'आमच्या मूळ बागेच्या छायाचित्रांसह आधीची बाग आणि प्रक्रिया छायाचित्रे—झाडे, फळे आणि काजू तयार करण्याची झलक.',
    farmOrchardTitle: 'झाडावरील काजू', farmOrchardCopy: 'आमच्या झाडांवर थेट वाढणाऱ्या काजूंचे जवळून घेतलेले छायाचित्र.',
    farmOrchardAlt: 'झाडावर वाढणारे लहान काजू.',
    farmBlossomsTitle: 'काजूची बाग', farmBlossomsCopy: 'काजूचे पीक वाढणाऱ्या बागेचे दृश्य.',
    farmBlossomsAlt: 'बागेत वाढणारी काजूची झाडे.',
    farmFruitTitle: 'काजूचे फळ', farmFruitCopy: 'या छायाचित्रात झाडावरील काजूचे फळ आणि त्याला जोडलेला काजू दिसतात.',
    farmFruitAlt: 'हिरव्या पानांमध्ये काजूला जोडलेले पिकलेले फळ.',
    farmProcessingTitle: 'काजू प्रक्रिया', farmProcessingCopy: 'निवड आणि पॅकिंगसाठी तयार केलेल्या काजूंची झलक.',
    farmProcessingAlt: 'प्रक्रियेदरम्यान मांडलेले काजू.',
    assortmentAlt: 'श्री साई काजू प्रॉडक्ट्सचे पॅकबंद काजू आणि ड्राय फ्रूट्स.',
    previousImage: 'मागील फोटो', nextImage: 'पुढील फोटो', brandSlogan: 'शुद्धतेची चव कोकणची ओळख',
    filterLabel: 'उत्पादने निवडा', choosePack: 'पॅकचा आकार निवडा',
    enquireOrder: 'चौकशी आणि ऑर्डर', priceNote: '२५० ग्रॅमपासून १० किलोपर्यंतचे पॅक उपलब्ध आहेत. गरजेनुसार इतर प्रमाणातही ऑर्डर देता येते. किंमत WhatsApp वर कळवू आणि उपलब्धतेची पुष्टी करू.',
    customPack: 'तुमच्या गरजेनुसार प्रमाण', customPackLabel: 'हवे असलेले प्रमाण लिहा',
    customPackPlaceholder: 'उदा. ७५० ग्रॅम किंवा १२ किलो',
    promiseQuality: 'निवडक दर्जा', promiseQualityCopy: 'काळजीपूर्वक निवडलेले काजू', promisePacked: 'ताजेपणा जपून पॅक',
    promisePackedCopy: 'काळजीपूर्वक पॅक केलेले', promiseSecure: 'सुरक्षित पॅकेजिंग',
    promiseSecureCopy: 'प्रवासासाठी सुरक्षित', promiseDelivery: 'घरपोच डिलिव्हरी', promiseDeliveryCopy: 'डिलिव्हरीसाठी विचारा',
    fromStore: 'आमच्या दुकानातून तुमच्या दारापर्यंत',     deliveryTitle: 'डिलिव्हरी आता सोपी.',
    deliveryCopy: 'डिलिव्हरी शुल्क तुमचे ठिकाण, ऑर्डरचे वजन आणि कुरिअरच्या उपलब्धतेवर अवलंबून असते. ऑर्डर निश्चित करण्यापूर्वी WhatsApp वर डिलिव्हरी शुल्क आणि अंदाजे वेळ कळवू.',
    checkPin: 'डिलिव्हरी उपलब्धता तपासा', pinPlaceholder: '६ अंकी PIN कोड टाका', check: 'तपासा',
    invalidPin: 'कृपया वैध ६ अंकी PIN कोड टाका.',
    pinThanks: 'धन्यवाद! या PIN कोडवर डिलिव्हरी उपलब्ध आहे का आणि शुल्क किती आहे, हे WhatsApp वर विचारा:',
    askShipping: 'शिपिंगबद्दल विचारा',
    waPlaceOrder: 'नमस्कार! मला श्री साई काजू प्रॉडक्ट्सकडून ऑर्डर द्यायची आहे.',
    waShipping: 'नमस्कार! कृपया माझ्या ठिकाणासाठी डिलिव्हरी शुल्क आणि अंदाजे वेळ सांगा.',
    waContact: 'नमस्कार श्री साई काजू प्रॉडक्ट्स! मला एक चौकशी करायची आहे.',
    waGeneral: 'नमस्कार! मला श्री साई काजू प्रॉडक्ट्सबद्दल अधिक माहिती हवी आहे.',
    waOrderIntro: 'नमस्कार श्री साई काजू प्रॉडक्ट्स! मला ही ऑर्डर द्यायची आहे:',
    waProduct: 'उत्पादन', waPack: 'पॅकचे वजन',
    waConfirm: 'कृपया उपलब्धता, अंतिम किंमत आणि डिलिव्हरी शुल्क निश्चित करा.',
    contactEyebrow: 'काजूबद्दल बोलूया',
    contactTitle: 'तुमचा पुढचा आवडता स्नॅक—फक्त एका संदेशाच्या अंतरावर!',
    contactLead: 'ऑर्डर, घाऊक चौकशी, उत्पादनांची माहिती किंवा डिलिव्हरीच्या प्रश्नांसाठी आमच्याशी संपर्क साधा.',
    ownerEyebrow: 'मालकाची माहिती', ownerName: 'गोपीनाथ गुरव',
    ownerRole: 'श्री साई काजू प्रॉडक्ट्सचे मालक',
    ownerCopy: 'ऑर्डर आणि उत्पादनांच्या माहितीसाठी मालकाशी थेट संपर्क साधा.',
    ownerPhotoAlt: 'श्री साई काजू प्रॉडक्ट्सचे मालक गोपीनाथ गुरव यांचे छायाचित्र.',
    ownerBannerAlt: 'श्री साई काजू प्रॉडक्ट्सचे मालक आणि डिलिव्हरीचे बॅनर.',
    productBannerAlt: 'श्री साई काजू प्रॉडक्ट्सच्या पॅकबंद काजूंच्या प्रकारांचे बॅनर.',
    chatOrder: 'ऑर्डरसाठी चॅट करा', phoneLabel: 'फोन', phoneValue: '+91 93237 13583',
    secondPhoneLabel: 'पर्यायी फोन', secondPhoneValue: '+91 87798 87190',
    emailLabel: 'ईमेल', locationLabel: 'पत्ता', locationValue: 'कौंधर ताम्हणे, गुरववाडी, चिपळूण, रत्नागिरी, महाराष्ट्र, भारत',
    footerTagline: 'आमचे काजू काळजीपूर्वक निवडले जातात, आकर्षकपणे पॅक केले जातात आणि आपुलकीने तुमच्यापर्यंत पोहोचवले जातात.',
    mapTitle: 'कौंधर ताम्हणे येथे आमचे ठिकाण', openMap: 'Google Maps वर ठिकाण उघडा',
    footerEnd: 'उत्तम काजूचा मनापासून आनंद घ्या.', chat: 'आमच्याशी चॅट करा',
    withCare: 'काळजीपूर्वक', rightsReserved: 'सर्व हक्क राखीव.',
    offersEyebrow: 'नवीन माहिती मिळवा', offersTitle: 'ऑफर्स आणि अपडेट्स मिळवा.',
    offersCopyLocal: 'नवीन उत्पादने, ऑफर्स आणि दुकानाच्या अपडेट्ससाठी हा फॉर्म भरा. तुमची माहिती या संगणकावरील स्थानिक Excel शीटमध्ये साठवली जाईल.',
    offersCopy: 'नवीन उत्पादने, ऑफर्स आणि दुकानाच्या अपडेट्ससाठी फॉर्म भरा. तुमची माहिती स्टोअरच्या Google फॉर्म आणि त्याच्याशी जोडलेल्या शीटमध्ये पाठवली जाईल.',
    name: 'पूर्ण नाव', phone: 'संपर्क क्रमांक', email: 'ईमेल पत्ता', address: 'पत्ता',
    consent: 'ऑफर्स आणि अपडेट्ससाठी ही माहिती श्री साई काजू प्रॉडक्ट्ससोबत शेअर करून त्यांच्या खासगी ऑफर्स शीटमध्ये साठवण्यास मी संमती देतो/देते.',
    submitOffers: 'ऑफर्ससाठी माहिती साठवा', savingOffers: 'साठवत आहे…',
    privacyNoteLocal: 'सबमिट केल्यावर माहिती या प्रकल्पातील local-data/offers.xlsx फाइलमध्ये साठवली जाईल. ती WhatsApp वर पाठवली जाणार नाही किंवा ऑनलाइन अपलोड केली जाणार नाही.',
    offersSaved: 'तुमची माहिती ऑफर्स स्प्रेडशीटमध्ये साठवली आहे.',
    saveFailed: 'तुमची माहिती साठवता आली नाही.',
    sendingOffers: 'पाठवत आहे…',
    googleFormSubmitFailed: 'Google फॉर्म सबमिशन सुरू करता आले नाही.',
    offersNotConfigured: 'ऑनलाइन ऑफर्स फॉर्म अजून सेट केलेला नाही. कृपया WhatsApp वर स्टोअरशी संपर्क साधा.',
    productWhole: 'अखंड काजू W320', descWhole: 'रोजच्या वापरासाठी उत्तम—नैसर्गिकरीत्या समृद्ध आणि मलईदार चव.',
    productPremium: 'प्रीमियम काजू W240', descPremium: 'उत्तम कुरकुरीतपणा आणि दर्जासाठी निवडलेले मोठे दाणे.',
    productRoasted: 'भाजलेले आणि खारवलेले', descRoasted: 'हलके भाजलेले, खारट आणि कुरकुरीत काजू.',
    productMasala: 'मसाला काजू', descMasala: 'स्नॅकसाठी आणि मित्रमैत्रिणींच्या भेटीगाठींसाठी झणझणीत चव.',
    productGaramMasala: 'गरम मसाला काजू', descGaramMasala: 'गरम मसाल्याची चव असलेले खमंग काजू.',
    productPeriPeri: 'पेरी-पेरी काजू', descPeriPeri: 'झणझणीत पेरी-पेरी चवीचे कुरकुरीत काजू.',
    productPudinaMirchi: 'पुदिना-मिरची काजू', descPudinaMirchi: 'पुदिना आणि मिरचीच्या चवीचे कुरकुरीत काजू.',
    productKajuModak: 'काजू मोदक', descKajuModak: 'काजू मोदक पॅकमध्ये उपलब्ध आहेत. पॅकचे पर्याय आणि उपलब्धतेसाठी संपर्क साधा.',
    productSplits: 'काजूचे तुकडे', descSplits: 'मिठाई, ग्रेव्ही, बेकिंग आणि रोजच्या स्वयंपाकासाठी उपयुक्त.',
    productPieces: 'काजूचे छोटे तुकडे', descPieces: 'खीर, बिर्याणी, गोड पदार्थ आणि इतर पाककृतींसाठी.',
    tagBest: 'सर्वाधिक पसंती', tagPremium: 'प्रीमियम निवड', tagSnack: 'लोकप्रिय स्नॅक',
    tagSpicy: 'तिखट आवडणाऱ्यांसाठी', tagSpiced: 'मसालेदार आवड', tagFresh: 'ताज्या चवीचा', tagSpecial: 'खास गोड पदार्थ',
    tagKitchen: 'स्वयंपाकासाठी उपयुक्त', tagRecipe: 'पाककृतींसाठी उत्तम',
    catAll: 'सर्व', catClassic: 'क्लासिक', catPremium: 'प्रीमियम', catFlavoured: 'वेगवेगळ्या चवींचे', catCooking: 'स्वयंपाकासाठी', catSpecial: 'विशेष पदार्थ'
  }
};

const productCopyKeys = {
  'whole-w320': ['productWhole', 'descWhole', 'tagBest'],
  'premium-w240': ['productPremium', 'descPremium', 'tagPremium'],
  'roasted-salted': ['productRoasted', 'descRoasted', 'tagSnack'],
  masala: ['productMasala', 'descMasala', 'tagSpicy'],
  'garam-masala': ['productGaramMasala', 'descGaramMasala', 'tagSpiced'],
  'peri-peri': ['productPeriPeri', 'descPeriPeri', 'tagSpicy'],
  'pudina-mirchi': ['productPudinaMirchi', 'descPudinaMirchi', 'tagFresh'],
  'kaju-modak': ['productKajuModak', 'descKajuModak', 'tagSpecial'],
  'cashew-splits': ['productSplits', 'descSplits', 'tagKitchen'],
  'cashew-pieces': ['productPieces', 'descPieces', 'tagRecipe']
};
const categoryCopyKeys = { All: 'catAll', Classic: 'catClassic', Premium: 'catPremium', Flavoured: 'catFlavoured', Cooking: 'catCooking', Special: 'catSpecial' };

function whatsappLink(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function orderProduct(product, packSize, language) {
  const text = copy[language] || copy.en;
  const message = `${text.waOrderIntro}\n${text.waProduct}: ${product.name}\n${text.waPack}: ${packSize}\n${text.waConfirm}`;
  if (WHATSAPP_NUMBER.includes('X')) {
    alert('Please add your WhatsApp number in src/App.jsx first (WHATSAPP_NUMBER).');
    return;
  }
  window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
}

function ProductSlideshow({ images, alt, previousLabel, nextLabel, loading = 'lazy' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const intervalId = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % images.length);
    }, 5000);
    return () => window.clearInterval(intervalId);
  }, [images.length, paused]);

  const changeImage = direction => {
    setActiveIndex(index => (index + direction + images.length) % images.length);
  };

  return (
    <div
      className="product-slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <img className="gallery-photo" key={images[activeIndex]} src={images[activeIndex]} alt={alt} loading={loading} />
      {images.length > 1 && (
        <div className="gallery-controls">
          <button type="button" aria-label={previousLabel} onClick={() => changeImage(-1)}><ChevronLeft size={17} /></button>
          <span>{activeIndex + 1} / {images.length}</span>
          <button type="button" aria-label={nextLabel} onClick={() => changeImage(1)}><ChevronRight size={17} /></button>
        </div>
      )}
    </div>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [weights, setWeights] = useState({});
  const [customQuantities, setCustomQuantities] = useState({});
  const [mobileOpen, setMobileOpen] = useState(false);
  const [deliveryPin, setDeliveryPin] = useState('');
  const [pinMessage, setPinMessage] = useState('');
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const [offersMessage, setOffersMessage] = useState('');
  const [offersSubmitting, setOffersSubmitting] = useState(false);
  const localOffers = import.meta.env.DEV;
  const offersConfigured = localOffers || Boolean(GOOGLE_FORM_RESPONSE_URL);
  const t = key => copy[language][key] || copy.en[key] || key;

  const visibleProducts = useMemo(() => activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory), [activeCategory]);

  const generalWhatsApp = (messageKey = 'waGeneral') => {
    if (WHATSAPP_NUMBER.includes('X')) {
      alert('Please add your WhatsApp number in src/App.jsx first (WHATSAPP_NUMBER).');
      return;
    }
    window.open(whatsappLink(t(messageKey)), '_blank', 'noopener,noreferrer');
  };

  const checkDelivery = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(deliveryPin)) {
      setPinMessage(t('invalidPin'));
      return;
    }
    setPinMessage(`${t('pinThanks')} ${deliveryPin}.`);
  };

  return (
    <div className="site-shell" data-theme={theme} lang={language}>
      <div className="announcement"><span>{t('announcement')}</span></div>
      <header className="header">
        <a className="brand" href="#home" aria-label="Shri Sai Cashew Products home">
          <img className="brand-logo" src={imageUrl('/images/logo.png')} alt="" />
        </a>
        <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X /> : <Menu />}</button>
        <nav className={mobileOpen ? 'nav open' : 'nav'}>
          <a href="#home" onClick={() => setMobileOpen(false)}>{t('home')}</a><a href="#shop" onClick={() => setMobileOpen(false)}>{t('shop')}</a>
          <a href="#about" onClick={() => setMobileOpen(false)}>{t('story')}</a><a href="#farm" onClick={() => setMobileOpen(false)}>{t('farm')}</a><a href="#delivery" onClick={() => setMobileOpen(false)}>{t('delivery')}</a><a href="#contact" onClick={() => setMobileOpen(false)}>{t('contact')}</a>
        </nav>
        <div className="header-actions">
          <label className="language-control"><span>{t('language')}</span><select value={language} onChange={e => setLanguage(e.target.value)} aria-label={t('language')}><option value="en">English</option><option value="mr">मराठी</option><option value="hi">हिन्दी</option></select></label>
          <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-pressed={theme === 'light'} aria-label={theme === 'dark' ? t('themeLight') : t('themeDark')} title={theme === 'dark' ? t('themeLight') : t('themeDark')}>{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <button className="header-cta" onClick={() => generalWhatsApp('waPlaceOrder')}>
            <MessageCircle size={17} /> {t('orderWhatsapp')}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <img className="hero-banner" src={imageUrl('/images/cashew-brand-banner.jpeg')} alt={t('heroBannerAlt')} />
          <div className="slogan-slider" role="region" aria-label={t('brandSlogan')}>
            <div className="slogan-track" aria-hidden="true">
              <div className="slogan-group"><img src={imageUrl('/images/logo.png')} alt="" /><span>{t('brandSlogan')}</span><img src={imageUrl('/images/logo.png')} alt="" /></div>
              <div className="slogan-group"><img src={imageUrl('/images/logo.png')} alt="" /><span>{t('brandSlogan')}</span><img src={imageUrl('/images/logo.png')} alt="" /></div>
            </div>
          </div>
          <div className="hero-content">
            <p className="eyebrow"><span /> {t('heroEyebrow')} <span /></p>
            <h1>{t('heroOne')} <em>{t('heroTwo')}</em> {t('heroThree')}</h1>
            <p className="hero-copy">{t('heroCopy')}</p>
            <a className="gold-button" href="#shop">{t('explore')} <ArrowUpRight size={18} /></a>
            <p className="hero-note">{t('heroNote')}</p>
          </div>
        </section>

        <section className="intro section-wrap" id="about">
          <p className="eyebrow gold-text">{t('about')}</p>
          <h2>{t('introTitle')}</h2>
          <p>{t('introCopy')}</p>
          <div className="intro-rule"><span>✦</span></div>
        </section>

        <section className="farm-section section-wrap" id="farm">
          <div className="farm-heading">
            <p className="eyebrow gold-text">{t('farmEyebrow')}</p>
            <h2>{t('farmTitle')}</h2>
            <p>{t('farmCopy')}</p>
          </div>
          <div className="farm-grid">
            {farmPhotos.map((photo, index) => (
              <article className="farm-card" key={photo.image}>
                <img src={photo.image} alt={t(photo.altKey)} loading="lazy" />
                <div className="farm-card-copy">
                  <span className="farm-step">0{index + 1}</span>
                  <h3>{t(photo.titleKey)}</h3>
                  <p>{t(photo.copyKey)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="shop-section section-wrap" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow gold-text">{t('collection')}</p><h2>{t('selection')}</h2></div>
            <div className="collection-aside"><img src={assortmentPhoto} alt={t('assortmentAlt')} loading="lazy" /><p>{t('selectionSub')}</p></div>
          </div>
          <div className="filters" role="group" aria-label={t('filterLabel')}>
            {categories.map(c => <button key={c} className={activeCategory === c ? 'filter active' : 'filter'} onClick={() => setActiveCategory(c)}>{t(categoryCopyKeys[c])}</button>)}
          </div>
          <div className="product-grid">
            {visibleProducts.map((p, i) => {
              const weight = weights[p.id] || '500 g';
              const [nameKey, descriptionKey, tagKey] = productCopyKeys[p.id];
              return <article className="product-card" key={p.id}>
                <div className="product-photo"><ProductSlideshow images={p.images} alt={t(nameKey)} previousLabel={t('previousImage')} nextLabel={t('nextImage')} loading={p.id === 'pudina-mirchi' ? 'eager' : 'lazy'} /><span className="product-tag">{t(tagKey)}</span><span className="product-index">{String(i + 1).padStart(2, '0')}</span></div>
                <div className="product-info"><p className="product-category">{t(categoryCopyKeys[p.category])}</p><h3>{t(nameKey)}</h3><p className="product-description">{t(descriptionKey)}</p>
                  <div className="product-bottom"><label htmlFor={`weight-${p.id}`}>{t('choosePack')}</label><div className="select-wrap"><select id={`weight-${p.id}`} value={weight} onChange={e => setWeights({...weights, [p.id]: e.target.value})}>{packSizes.map(size => <option key={size} value={size}>{size === 'custom' ? t('customPack') : size}</option>)}</select><ChevronDown size={15}/></div></div>
                  {weight === 'custom' && <label className="custom-pack-field" htmlFor={`custom-pack-${p.id}`}>{t('customPackLabel')}<input id={`custom-pack-${p.id}`} value={customQuantities[p.id] || ''} onChange={e => setCustomQuantities({...customQuantities, [p.id]: e.target.value})} placeholder={t('customPackPlaceholder')} required /></label>}
                  <button className="order-button" disabled={weight === 'custom' && !customQuantities[p.id]?.trim()} onClick={() => orderProduct({...p, name: t(nameKey)}, weight === 'custom' ? customQuantities[p.id].trim() : weight, language)}><MessageCircle size={17}/> {t('enquireOrder')} <ArrowUpRight size={16}/></button>
                </div>
              </article>;
            })}
          </div>
          <p className="price-note">{t('priceNote')}</p>
        </section>

        <section className="promise">
          <div className="promise-item"><Leaf/><div><h3>{t('promiseQuality')}</h3><p>{t('promiseQualityCopy')}</p></div></div>
          <div className="promise-item"><PackageCheck/><div><h3>{t('promisePacked')}</h3><p>{t('promisePackedCopy')}</p></div></div>
          <div className="promise-item"><ShieldCheck/><div><h3>{t('promiseSecure')}</h3><p>{t('promiseSecureCopy')}</p></div></div>
          <div className="promise-item"><Truck/><div><h3>{t('promiseDelivery')}</h3><p>{t('promiseDeliveryCopy')}</p></div></div>
        </section>

        <section className="delivery-section section-wrap" id="delivery">
          <div className="delivery-art"><Truck size={58}/><span>{t('delivery').toUpperCase()}<br/>{t('withCare')}</span></div>
          <div className="delivery-copy"><p className="eyebrow gold-text">{t('fromStore')}</p><h2>{t('deliveryTitle')}</h2><p>{t('deliveryCopy')}</p>
            <form className="pin-form" onSubmit={checkDelivery}><label htmlFor="pin">{t('checkPin')}</label><div><input id="pin" inputMode="numeric" maxLength="6" placeholder={t('pinPlaceholder')} value={deliveryPin} onChange={e => setDeliveryPin(e.target.value.replace(/\D/g,''))}/><button type="submit">{t('check')} <ArrowUpRight size={16}/></button></div>{pinMessage && <small>{pinMessage}</small>}</form>
            <button className="text-link" onClick={() => generalWhatsApp('waShipping')}>{t('askShipping')} <ArrowUpRight size={16}/></button>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="owner-details">
            <div className="owner-profile">
              <img className="owner-portrait" src={imageUrl('/images/owner/gopinath-gurav.jpeg')} alt={t('ownerPhotoAlt')} loading="lazy" />
              <div className="owner-profile-copy">
                <p className="eyebrow gold-text">{t('ownerEyebrow')}</p>
                <h2>{t('ownerName')}</h2>
                <p className="owner-role">{t('ownerRole')}</p>
                <p className="contact-lead">{t('ownerCopy')}</p>
              </div>
            </div>
            <div className="owner-banner-grid">
              <a href={imageUrl('/images/banners/owner-delivery-banner.jpeg')} target="_blank" rel="noreferrer" aria-label={t('ownerBannerAlt')}>
                <img src={imageUrl('/images/banners/owner-delivery-banner.jpeg')} alt={t('ownerBannerAlt')} loading="lazy" />
              </a>
              <a href={imageUrl('/images/banners/banner2.jpeg')} target="_blank" rel="noreferrer" aria-label={t('productBannerAlt')}>
                <img src={imageUrl('/images/banners/banner2.jpeg')} alt={t('productBannerAlt')} loading="lazy" />
              </a>
            </div>
          </div>
          <div className="contact-panel">
            <div className="contact-panel-heading"><p className="eyebrow gold-text">{t('contactEyebrow')}</p><h3>{t('contactTitle')}</h3><p>{t('contactLead')}</p></div>
            <button className="contact-row" onClick={() => generalWhatsApp('waContact')}><span className="contact-icon"><MessageCircle/></span><span><small>WHATSAPP</small><strong>{t('chatOrder')}</strong></span><ArrowUpRight/></button>
            <a className="contact-row" href="tel:+919323713583"><span className="contact-icon"><Phone/></span><span><small>{t('phoneLabel')}</small><strong>{t('phoneValue')}</strong></span><ArrowUpRight/></a>
            <a className="contact-row" href="tel:+918779887190"><span className="contact-icon"><Phone/></span><span><small>{t('secondPhoneLabel')}</small><strong>{t('secondPhoneValue')}</strong></span><ArrowUpRight/></a>
            <a className="contact-row" href="mailto:gopinathgurav870@gmail.com"><span className="contact-icon"><Mail/></span><span><small>{t('emailLabel')}</small><strong>gopinathgurav870@gmail.com</strong></span><ArrowUpRight/></a>
            <a className="contact-row" href={BUSINESS_LOCATION_URL} target="_blank" rel="noreferrer"><span className="contact-icon"><MapPin/></span><span><small>{t('locationLabel')}</small><strong>{t('locationValue')}</strong></span><ArrowUpRight/></a>
          </div>
        </section>

        <section className="offers-section section-wrap" id="offers">
          <div className="offers-copy"><p className="eyebrow gold-text">{t('offersEyebrow')}</p><h2>{t('offersTitle')}</h2><p>{t(localOffers ? 'offersCopyLocal' : 'offersCopy')}</p></div>
          <form className="offers-form" onSubmit={async e => {
            e.preventDefault();
            if (!offersConfigured) {
              setOffersMessage(t('offersNotConfigured'));
              return;
            }
            const form = e.currentTarget;
            const formData = new FormData(form);
            const submission = {
              name: formData.get('name'),
              phone: formData.get('phone'),
              email: formData.get('email'),
              address: formData.get('address'),
              consent: formData.get('consent') === 'on'
            };
            setOffersSubmitting(true);
            setOffersMessage('');
            try {
              if (localOffers) {
                const response = await fetch('/api/offers', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(submission)
                });
                const result = await response.json();
                if (!response.ok) {
                  throw new Error(result.error || 'The local offers spreadsheet rejected this entry.');
                }
                setOffersMessage(t('offersSaved'));
                form.reset();
              } else {
                if (!document.querySelector(`iframe[name="${GOOGLE_FORM_RESPONSE_TARGET}"]`)) {
                  throw new Error('The background form target is unavailable.');
                }
                const googleForm = document.createElement('form');
                googleForm.method = 'POST';
                googleForm.action = GOOGLE_FORM_RESPONSE_URL;
                googleForm.target = GOOGLE_FORM_RESPONSE_TARGET;
                googleForm.acceptCharset = 'UTF-8';
                for (const [name, value] of createGoogleFormEntries(submission)) {
                  const input = document.createElement('input');
                  input.type = 'hidden';
                  input.name = name;
                  input.value = value;
                  googleForm.appendChild(input);
                }
                document.body.appendChild(googleForm);
                try {
                  googleForm.submit();
                } finally {
                  googleForm.remove();
                }
              }
            } catch (error) {
              const message = error instanceof Error ? error.message : 'Unknown save error.';
              const errorLabel = localOffers ? t('saveFailed') : t('googleFormSubmitFailed');
              setOffersMessage(`${errorLabel} ${message}`);
            } finally {
              setOffersSubmitting(false);
            }
          }}>
            {!localOffers && !offersConfigured && <p className="offers-status" role="alert">{t('offersNotConfigured')}</p>}
            <label>{t('name')}<input name="name" autoComplete="name" required /></label>
            <label>{t('phone')}<input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength="20" required /></label>
            <label>{t('email')}<input name="email" type="email" autoComplete="email" required /></label>
            <label>{t('address')}<textarea name="address" autoComplete="street-address" rows="3" required /></label>
            <label className="offers-consent"><input name="consent" type="checkbox" required /><span>{t('consent')}</span></label>
            <button className="order-button" type="submit" disabled={offersSubmitting || !offersConfigured}><PackageCheck size={17}/>{offersSubmitting ? t(localOffers ? 'savingOffers' : 'sendingOffers') : t('submitOffers')}</button>
            {offersMessage && <p className="offers-status" role="status">{offersMessage}</p>}
            {localOffers && <p className="privacy-note">{t('privacyNoteLocal')}</p>}
          </form>
          {!localOffers && <iframe className="google-form-target" name={GOOGLE_FORM_RESPONSE_TARGET} title="Google Forms response" tabIndex="-1" aria-hidden="true" />}
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home" aria-label="Shri Sai Cashew Products home"><img className="brand-logo" src={imageUrl('/images/logo.png')} alt="" /></a><div className="footer-slogan"><img src={imageUrl('/images/logo.png')} alt="" /><span>{t('brandSlogan')}</span><img src={imageUrl('/images/logo.png')} alt="" /></div><div className="footer-map"><h2>{t('mapTitle')}</h2><iframe title={t('mapTitle')} src={BUSINESS_LOCATION_MAP_EMBED_URL} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a href={BUSINESS_LOCATION_URL} target="_blank" rel="noreferrer"><MapPin size={16}/>{t('openMap')}<ArrowUpRight size={15}/></a></div><p>{t('footerTagline')}</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Shri Sai Cashew Products. {t('rightsReserved')}</span><span>{t('footerEnd')}</span></div></footer>
      <button className="floating-wa" aria-label={t('chat')} onClick={() => generalWhatsApp('waGeneral')}><MessageCircle/><span>{t('chat')}</span></button>
    </div>
  );
}

export default App;

