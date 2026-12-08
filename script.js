/* ==========================================================================
   PADMASHREE BOOKS & FANCY STORE — Official Website Interactive Script
   Pure classic JavaScript (zero dependencies, works over file:// & any server)
   ========================================================================== */

(function () {
  'use strict';

  var BUSINESS = {
    brandName: 'PADMASHREE BOOKS & FANCY STORE',
    contacts: {
      general: { display: '+91 8548981111', digits: '918548981111', wa: 'https://wa.me/918548981111' },
      secondary: { display: '+91 7483562220', digits: '917483562220', wa: 'https://wa.me/917483562220' },
      wedding: { display: '+91 7411892415', digits: '917411892415', wa: 'https://wa.me/917411892415' }
    }
  };

  var HERO_SLIDES = [
    {
      id: 'bridal',
      image: './images/hero-bridal.jpg',
      objectPosition: 'object-[78%_20%]',
      label: { en: 'Bridal & Silk Bangles', kn: 'ವಧುವಿನ & ಮದುವೆ ಬಳೆಗಳು' },
      caption: {
        en: 'Ceremonial Glass Bangles & Wedding Styling',
        kn: 'ಶುಭ ಮದುವೆ ಸಮಾರಂಭಗಳಿಗೆ ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು'
      }
    },
    {
      id: 'bangles',
      image: './images/traditional-glass-bangles.jpg',
      objectPosition: 'object-center',
      label: { en: 'Glass Bangles', kn: 'ಗಾಜಿನ ಬಳೆಗಳು' },
      caption: {
        en: 'Auspicious Reds, Emerald Greens & Gold Accents',
        kn: 'ಶುಭ ಕೆಂಪು, ಹಸಿರು ಮತ್ತು ಬಂಗಾರದ ಬಣ್ಣದ ಬಳೆಗಳು'
      }
    },
    {
      id: 'books',
      image: './images/books-stationery.jpg',
      objectPosition: 'object-center',
      label: { en: 'Books & Stationery', kn: 'ಪುಸ್ತಕ & ಸ್ಟೇಷನರಿ' },
      caption: {
        en: 'Books, Notebooks, Pens, Art & Office Essentials',
        kn: 'ಪುಸ್ತಕಗಳು, ನೋಟ್‌ಬುಕ್‌ಗಳು, ಪೆನ್ ಮತ್ತು ಶಾಲಾ ಸ್ಟೇಷನರಿ'
      }
    },
    {
      id: 'fancy',
      image: './images/fancy-accessories.jpg',
      objectPosition: 'object-center',
      label: { en: 'Fancy & Beauty', kn: 'ಫ್ಯಾನ್ಸಿ & ಸೌಂದರ್ಯ' },
      caption: {
        en: 'Festive Ornaments, Accessories & Everyday Style',
        kn: 'ಹಬ್ಬದ ಫ್ಯಾನ್ಸಿ ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳು ಮತ್ತು ಸೌಂದರ್ಯ ಸಾಮಗ್ರಿಗಳು'
      }
    }
  ];

  var HERO_TILE_LABELS = {
    en: { '1': 'Glass Bangles', '2': 'Books & Stationery', '3': 'Fancy & Bridal' },
    kn: { '1': 'ಗಾಜಿನ ಬಳೆಗಳು', '2': 'ಪುಸ್ತಕ & ಸ್ಟೇಷನರಿ', '3': 'ಫ್ಯಾನ್ಸಿ & ಮದುವೆ' }
  };

  var COLLECTIONS = {
    'traditional-bangles': {
      number: '01',
      image: './images/traditional-glass-bangles.jpg',
      objectPosition: 'object-center',
      contactTarget: 'general',
      en: {
        title: 'Traditional Glass Bangles',
        shortDescription:
          'Discover colourful traditional glass bangles in beautiful combinations for everyday elegance and special occasions.',
        editorialNote:
          'Celebrated for their luminous sheen and delicate chime, our traditional glass bangle selections span classic auspicious reds and emerald greens to rich maroon, mustard, teal and festive gold-accented pairings.',
        highlights: [
          'Classic red, emerald green, royal maroon and multicoloured glass bangles',
          'Gold-accented and stone-detailed festive bangle pairings',
          'Coordinated everyday and festive sets in varied sizes'
        ],
        whatsappPrefill:
          'Hello PADMASHREE BOOKS & FANCY STORE, I would like to enquire about Traditional Glass Bangles.'
      },
      kn: {
        title: 'ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು',
        shortDescription:
          'ದೈನಂದಿನ ಸೊಬಗು ಮತ್ತು ವಿಶೇಷ ಸಮಾರಂಭಗಳಿಗೆ ಸುಂದರ ಸಂಯೋಜನೆಗಳಲ್ಲಿ ಬಣ್ಣಬಣ್ಣದ ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
        editorialNote:
          'ಶುಭ ಕೆಂಪು, ಹಸಿರು, ರಾಯಲ್ ಮೆರೂನ್, ಹಳದಿ ಮತ್ತು ಬಂಗಾರದ ವಿನ್ಯಾಸದ ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳ ಮನಮೋಹಕ ಸಂಗ್ರಹ.',
        highlights: [
          'ಶುಭ ಕೆಂಪು, ಹಸಿರು, ಮೆರೂನ್ ಮತ್ತು ಬಹುವರ್ಣದ ಗಾಜಿನ ಬಳೆಗಳು',
          'ಬಂಗಾರದ ಮತ್ತು ಸ್ಟೋನ್ ವಿನ್ಯಾಸದ ಹಬ್ಬದ ಬಳೆ ಸಂಯೋಜನೆಗಳು',
          'ದೈನಂದಿನ ಹಾಗೂ ಶುಭ ಸಮಾರಂಭಗಳಿಗೆ ಹೊಂದಿಕೊಳ್ಳುವ ಗಾತ್ರಗಳು'
        ],
        whatsappPrefill:
          'ನಮಸ್ಕಾರ PADMASHREE BOOKS & FANCY STORE, ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.'
      }
    },
    'bridal-bangles': {
      number: '02',
      image: './images/bridal-wedding-bangles.jpg',
      objectPosition: 'object-[center_20%]',
      contactTarget: 'wedding',
      en: {
        title: 'Bridal & Wedding Bangles',
        shortDescription:
          'Explore beautiful bangle combinations for brides, weddings and memorable celebrations.',
        editorialNote:
          'Thoughtfully paired to complement silk sarees and ceremonial jewellery, our bridal glass bangle collections bring colour and grace to weddings, engagements, Haldi, Mehendi and auspicious family ceremonies—with bangle-wearing assistance available on enquiry.',
        highlights: [
          'Bridal glass bangle combinations tailored to silk saree palettes',
          'Ceremonial bangle arrangements for family guests and relatives',
          'Dedicated bangle-wearing assistance for marriage ceremonies'
        ],
        whatsappPrefill:
          'Hello PADMASHREE BOOKS & FANCY STORE, I would like to enquire about Bridal & Wedding Bangles.'
      },
      kn: {
        title: 'ವಧುವಿನ & ಮದುವೆ ಬಳೆಗಳು',
        shortDescription:
          'ವಧುಗಳಿಗೆ, ಮದುವೆಗಳಿಗೆ ಮತ್ತು ಸ್ಮರಣೀಯ ಸಂಭ್ರಮಗಳಿಗೆ ಸುಂದರವಾದ ಬಳೆ ಸಂಯೋಜನೆಗಳನ್ನು ನೋಡಿ.',
        editorialNote:
          'ರೇಷ್ಮೆ ಸೀರೆಗಳು ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಆಭರಣಗಳಿಗೆ ಮೆರುಗು ನೀಡುವ ವಧುವಿನ ಗಾಜಿನ ಬಳೆಗಳ ಸಂಗ್ರಹ. ಮದುವೆ ಸಮಾರಂಭಗಳಿಗೆ ಬಳೆ ತೊಡಿಸುವ ಸೇವೆಯೂ ಲಭ್ಯವಿದೆ.',
        highlights: [
          'ರೇಷ್ಮೆ ಸೀರೆಗೆ ಹೊಂದಿಕೊಳ್ಳುವ ವಧುವಿನ ಗಾಜಿನ ಬಳೆಗಳ ಸೆಟ್‌ಗಳು',
          'ಮದುವೆ, ನಿಶ್ಚಿತಾರ್ಥ, ಅರಿಶಿಣ ಮತ್ತು ಮೆಹಂದಿ ಸಮಾರಂಭಗಳಿಗೆ ಬಳೆ ವ್ಯವಸ್ಥೆ',
          'ನಮ್ಮಲ್ಲಿ ಮದುವೆ ಸಮಾರಂಭಗಳಿಗೆ ಬಳೆ ತೊಡಿಸಲಾಗುವುದು'
        ],
        whatsappPrefill:
          'ನಮಸ್ಕಾರ PADMASHREE BOOKS & FANCY STORE, ವಧುವಿನ ಮತ್ತು ಮದುವೆ ಬಳೆಗಳ ಬಗ್ಗೆ ವಿಚಾರಿಸಬೇಕಾಗಿದೆ.'
      }
    },
    'fancy-accessories': {
      number: '03',
      image: './images/fancy-accessories.jpg',
      objectPosition: 'object-center',
      contactTarget: 'general',
      en: {
        title: 'Fancy Accessories',
        shortDescription: 'Explore an assortment of fancy accessories and decorative essentials.',
        editorialNote:
          'From traditional festive ornaments and decorative hair accessories to tasteful everyday adornments, browse curated accents designed to complete both ethnic and contemporary looks.',
        highlights: [
          'Traditional jhumkas, ear ornaments and festive hair accessories',
          'Decorative accessories and pouches for celebrations',
          'Everyday fancy essentials for all age groups'
        ],
        whatsappPrefill:
          'Hello PADMASHREE BOOKS & FANCY STORE, I would like to enquire about Fancy Accessories.'
      },
      kn: {
        title: 'ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು',
        shortDescription: 'ಆಕರ್ಷಕ ಫ್ಯಾನ್ಸಿ ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳು ಮತ್ತು ಶೃಂಗಾರ ಸಾಮಗ್ರಿಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
        editorialNote:
          'ಸಾಂಪ್ರದಾಯಿಕ ಜುಮಕಿಗಳು, ಅಲಂಕಾರಿಕ ಹೇರ್ ಪಿನ್‌ಗಳು, ಪೋಟ್ಲಿ ಬ್ಯಾಗ್‌ಗಳು ಮತ್ತು ಹಬ್ಬದ ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳ ಆಯ್ದ ಸಂಗ್ರಹ.',
        highlights: [
          'ಸಾಂಪ್ರದಾಯಿಕ ಜುಮಕಿಗಳು ಮತ್ತು ಅಲಂಕಾರಿಕ ಹೇರ್ ಆಕ್ಸೆಸರೀಸ್',
          'ಶುಭ ಸಮಾರಂಭಗಳಿಗೆ ಸೂಕ್ತವಾದ ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು',
          'ಎಲ್ಲಾ ವಯೋಮಾನದವರಿಗೆ ದೈನಂದಿನ ಫ್ಯಾನ್ಸಿ ಸಂಗ್ರಹ'
        ],
        whatsappPrefill:
          'ನಮಸ್ಕಾರ PADMASHREE BOOKS & FANCY STORE, ಫ್ಯಾನ್ಸಿ ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.'
      }
    },
    'books-stationery': {
      number: '04',
      image: './images/books-stationery.jpg',
      objectPosition: 'object-center',
      contactTarget: 'general',
      en: {
        title: 'Books & Stationery',
        shortDescription: 'Discover books and stationery essentials for learning, writing and everyday needs.',
        editorialNote:
          'A dependable neighborhood destination in Yelahanka New Town for students, readers and professionals—bringing together books, notebooks, pens, art materials and crisp office stationery.',
        highlights: [
          'Books, colourful notebooks and ruled writing journals',
          'School stationery, pens, pencils and drawing art supplies',
          'Practical desk and office stationery essentials'
        ],
        whatsappPrefill:
          'Hello PADMASHREE BOOKS & FANCY STORE, I would like to enquire about Books & Stationery.'
      },
      kn: {
        title: 'ಪುಸ್ತಕಗಳು & ಸ್ಟೇಷನರಿ',
        shortDescription:
          'ಕಲಿಕೆ, ಬರವಣಿಗೆ ಮತ್ತು ದೈನಂದಿನ ಅಗತ್ಯಗಳಿಗೆ ಪುಸ್ತಕಗಳು ಮತ್ತು ಸ್ಟೇಷನರಿ ಸಾಮಗ್ರಿಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಿ.',
        editorialNote:
          'ವಿದ್ಯಾರ್ಥಿಗಳು, ಓದುಗರು ಮತ್ತು ಕಚೇರಿ ಅಗತ್ಯಗಳಿಗೆ ಪುಸ್ತಕಗಳು, ನೋಟ್‌ಬುಕ್‌ಗಳು, ಪೆನ್, ಪೆನ್ಸಿಲ್ ಮತ್ತು ಚಿತ್ರಕಲಾ ಸಾಮಗ್ರಿಗಳು.',
        highlights: [
          'ಪುಸ್ತಕಗಳು ಮತ್ತು ಬಣ್ಣಬಣ್ಣದ ನೋಟ್‌ಬುಕ್‌ಗಳು',
          'ಶಾಲಾ ಸ್ಟೇಷನರಿ, ಪೆನ್, ಪೆನ್ಸಿಲ್ ಮತ್ತು ಆರ್ಟ್ ಸಾಮಗ್ರಿಗಳು',
          'ಕಚೇರಿ ಮತ್ತು ದೈನಂದಿನ ಬರವಣಿಗೆಯ ಅಗತ್ಯ ವಸ್ತುಗಳು'
        ],
        whatsappPrefill:
          'ನಮಸ್ಕಾರ PADMASHREE BOOKS & FANCY STORE, ಪುಸ್ತಕಗಳು ಮತ್ತು ಸ್ಟೇಷನರಿ ಬಗ್ಗೆ ವಿಚಾರಿಸಬೇಕಾಗಿದೆ.'
      }
    },
    'beauty-fashion': {
      number: '05',
      image: './images/beauty-essentials.jpg',
      objectPosition: 'object-center',
      contactTarget: 'general',
      en: {
        title: 'Beauty & Fashion Essentials',
        shortDescription: 'Explore selected beauty and fashion accessories for everyday style.',
        editorialNote:
          'Carefully curated beauty and personal styling essentials—from traditional bindis and classic eye-care staples to hair adornments and mirrors for effortless daily elegance.',
        highlights: [
          'Traditional bindis, mirrors and personal grooming accents',
          'Everyday beauty essentials for festive and daily wear',
          'Tasteful fashion accessories for effortless styling'
        ],
        whatsappPrefill:
          'Hello PADMASHREE BOOKS & FANCY STORE, I would like to enquire about Beauty & Fashion Essentials.'
      },
      kn: {
        title: 'ಸೌಂದರ್ಯ & ಫ್ಯಾಷನ್ ಅಗತ್ಯಗಳು',
        shortDescription: 'ದೈನಂದಿನ ಶೈಲಿಗಾಗಿ ಆಯ್ದ ಸೌಂದರ್ಯ ಮತ್ತು ಫ್ಯಾಷನ್ ವಸ್ತುಗಳನ್ನು ನೋಡಿ.',
        editorialNote:
          'ಸಾಂಪ್ರದಾಯಿಕ ಬಿಂದಿಗಳು, ಕನ್ನಡಿಗಳು, ಕಾಜಲ್ ಮತ್ತು ದೈನಂದಿನ ಶೃಂಗಾರದ ಆಯ್ದ ಸೌಂದರ್ಯ ಹಾಗೂ ಫ್ಯಾಷನ್ ವಸ್ತುಗಳು.',
        highlights: [
          'ಸಾಂಪ್ರದಾಯಿಕ ಬಿಂದಿ, ಕನ್ನಡಿ ಮತ್ತು ದೈನಂದಿನ ಶೃಂಗಾರ ಸಾಮಗ್ರಿಗಳು',
          'ಹಬ್ಬ ಮತ್ತು ದೈನಂದಿನ ಬಳಕೆಗೆ ಸೌಂದರ್ಯ ವಸ್ತುಗಳು',
          'ಆಕರ್ಷಕ ಹೇರ್ ಕ್ಲಿಪ್‌ಗಳು ಮತ್ತು ಫ್ಯಾಷನ್ ಆಕ್ಸೆಸರೀಸ್'
        ],
        whatsappPrefill:
          'ನಮಸ್ಕಾರ PADMASHREE BOOKS & FANCY STORE, ಸೌಂದರ್ಯ ಮತ್ತು ಫ್ಯಾಷನ್ ವಸ್ತುಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.'
      }
    }
  };

  var GALLERY_ITEMS = [
    {
      id: 'gal-bridal-ceremony',
      category: 'bridal',
      image: './images/bridal-wedding-bangles.jpg',
      contactTarget: 'wedding',
      en: {
        categoryLabel: 'Bridal & Wedding',
        title: 'Ceremonial Bridal Bangle Styling',
        caption: 'Auspicious emerald green, vermilion red and antique gold glass bangles worn for a traditional marriage ceremony.'
      },
      kn: {
        categoryLabel: 'ಮದುವೆ & ವಧು',
        title: 'ಮದುವೆ ಸಮಾರಂಭದ ಬಳೆ ಶೃಂಗಾರ',
        caption: 'ಸಾಂಪ್ರದಾಯಿಕ ವಿವಾಹ ಸಮಾರಂಭದಲ್ಲಿ ವಧುವಿಗೆ ತೊಡಿಸುವ ಹಸಿರು, ಕೆಂಪು ಮತ್ತು ಬಂಗಾರದ ಗಾಜಿನ ಬಳೆಗಳು.'
      }
    },
    {
      id: 'gal-traditional-bangles',
      category: 'bangles',
      image: './images/traditional-glass-bangles.jpg',
      contactTarget: 'general',
      en: {
        categoryLabel: 'Glass Bangles',
        title: 'Traditional Glass Bangle Palette',
        caption: 'Luminous glass bangles in festive red, green, royal maroon, teal and gold-accented finishes.'
      },
      kn: {
        categoryLabel: 'ಗಾಜಿನ ಬಳೆಗಳು',
        title: 'ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳ ವರ್ಣಮಯ ಸಂಗ್ರಹ',
        caption: 'ಕೆಂಪು, ಹಸಿರು, ರಾಯಲ್ ಮೆರೂನ್, ಹಳದಿ ಮತ್ತು ಬಂಗಾರದ ವಿನ್ಯಾಸದ ಗಾಜಿನ ಬಳೆಗಳು.'
      }
    },
    {
      id: 'gal-hero-editorial',
      category: 'bridal',
      image: './images/hero-bridal.jpg',
      contactTarget: 'wedding',
      en: {
        categoryLabel: 'Bridal & Wedding',
        title: 'Bridal Silk & Glass Bangle Ensemble',
        caption: 'Classic wine-burgundy silk paired with stacked red, green and gold-trimmed traditional glass bangles.'
      },
      kn: {
        categoryLabel: 'ಮದುವೆ & ವಧು',
        title: 'ರೇಷ್ಮೆ ಸೀರೆ ಮತ್ತು ಗಾಜಿನ ಬಳೆಗಳ ಸೊಬಗು',
        caption: 'ರೇಷ್ಮೆ ಸೀರೆಗೆ ಮೆರುಗು ನೀಡುವ ಸಾಂಪ್ರದಾಯಿಕ ಕೆಂಪು, ಹಸಿರು ಮತ್ತು ಬಂಗಾರದ ಬಳೆಗಳ ಜೋಡಣೆ.'
      }
    },
    {
      id: 'gal-fancy-accessories',
      category: 'fancy',
      image: './images/fancy-accessories.jpg',
      contactTarget: 'general',
      en: {
        categoryLabel: 'Fancy & Beauty',
        title: 'Ornate Fancy Accessories',
        caption: 'Decorative jhumkas, festive hairpins and embroidered silk potli accents curated for celebrations.'
      },
      kn: {
        categoryLabel: 'ಫ್ಯಾನ್ಸಿ & ಸೌಂದರ್ಯ',
        title: 'ಆಕರ್ಷಕ ಫ್ಯಾನ್ಸಿ ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳು',
        caption: 'ಸಾಂಪ್ರದಾಯಿಕ ಜುಮಕಿಗಳು, ಹೇರ್ ಪಿನ್‌ಗಳು ಮತ್ತು ಹಬ್ಬದ ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳು.'
      }
    },
    {
      id: 'gal-books-stationery',
      category: 'books',
      image: './images/books-stationery.jpg',
      contactTarget: 'general',
      en: {
        categoryLabel: 'Books & Stationery',
        title: 'Books, Notebooks & Stationery',
        caption: 'Books, colourful notebooks, pens, pencils and everyday school & office stationery in Yelahanka New Town.'
      },
      kn: {
        categoryLabel: 'ಪುಸ್ತಕ & ಸ್ಟೇಷನರಿ',
        title: 'ಪುಸ್ತಕಗಳು ಮತ್ತು ಸ್ಟೇಷನರಿ',
        caption: 'ಯಲಹಂಕ ನ್ಯೂ ಟೌನ್‌ನಲ್ಲಿ ಶಾಲೆ, ಕಚೇರಿ ಮತ್ತು ಓದಿಗೆ ಬೇಕಾದ ಪುಸ್ತಕಗಳು ಹಾಗೂ ಸ್ಟೇಷನರಿ.'
      }
    },
    {
      id: 'gal-beauty-essentials',
      category: 'fancy',
      image: './images/beauty-essentials.jpg',
      contactTarget: 'general',
      en: {
        categoryLabel: 'Fancy & Beauty',
        title: 'Beauty & Fashion Essentials',
        caption: 'Selected everyday beauty accessories, traditional bindis, mirrors and personal styling accents.'
      },
      kn: {
        categoryLabel: 'ಫ್ಯಾನ್ಸಿ & ಸೌಂದರ್ಯ',
        title: 'ಸೌಂದರ್ಯ ಮತ್ತು ಫ್ಯಾಷನ್ ಅಗತ್ಯಗಳು',
        caption: 'ದೈನಂದಿನ ಬಳಕೆಗೆ ಸೂಕ್ತವಾದ ಬಿಂದಿಗಳು, ಕನ್ನಡಿ ಮತ್ತು ಸೌಂದರ್ಯ ಶೃಂಗಾರ ಸಾಮಗ್ರಿಗಳು.'
      }
    }
  ];

  var I18N = {
    en: {
      'nav.home': 'Home',
      'nav.about': 'About Us',
      'nav.collections': 'Collections',
      'nav.bridal': 'Bridal & Wedding',
      'nav.gallery': 'Gallery',
      'nav.contact': 'Contact',
      'nav.contactCta': 'Contact',
      'hero.locationLine': 'Yelahanka New Town · Bengaluru',
      'hero.tagline': 'Tradition, Beauty & Elegance',
      'hero.description':
        'Discover beautiful traditional glass bangles, bridal accessories, fancy collections, books and stationery — bringing together everyday essentials and special-occasion elegance under one roof.',
      'hero.primaryCta': 'Explore Our Collections',
      'hero.secondaryCta': 'Wedding & Function Enquiry',
      'strip.bangles': 'Traditional Glass Bangles',
      'strip.bridal': 'Bridal & Wedding Bangles',
      'strip.books': 'Books & Stationery',
      'strip.fancy': 'Fancy Accessories',
      'strip.beauty': 'Beauty Essentials',
      'about.eyebrow': 'About the Store',
      'about.heading': 'A World of Tradition, Beauty & Everyday Essentials',
      'about.p0':
        'Welcome to PADMASHREE BOOKS & FANCY STORE, your destination for traditional bangles, fancy accessories, bridal collections, books and stationery in Yelahanka New Town, Bengaluru.',
      'about.p1': 'We bring together a variety of traditional and everyday products under one roof.',
      'about.p2':
        'From colourful glass bangles and beautiful bridal bangle combinations to books, stationery and fancy accessories, explore collections for different tastes, needs and occasions.',
      'about.p3':
        'We also welcome enquiries for bangles for weddings, marriage ceremonies and special family functions.',
      'about.imageCaption':
        'Traditional glass bangles curated in auspicious shades of vermilion red, emerald green, royal maroon and antique gold.',
      'about.addressLabel': 'Opp. Hoyasala Stadium · Yelahanka New Town, Bengaluru',
      'collections.eyebrow': 'Shop by Collections',
      'collections.heading': 'Curated Across Tradition & Everyday Living',
      'collections.subheading':
        'Explore our five signature retail departments—from traditional glass and bridal bangles to fancy accessories, books, stationery and everyday beauty essentials.',
      'collections.exploreCta': 'Explore',
      'collections.whatsappCta': 'WhatsApp Enquiry',
      'collections.modalHighlightsTitle': 'What You Can Explore In-Store',
      'wedding.eyebrow': 'Special Wedding & Marriage Function Services',
      'wedding.heading': 'Make Every Wedding More Beautiful',
      'wedding.supportingHeading': 'Beautiful Bangles for Your Special Celebrations',
      'wedding.kannadaMottoMeaning': 'Bangle-wearing assistance is available for marriage ceremonies.',
      'wedding.p0': 'Celebrate your special moments with beautiful traditional bangles.',
      'wedding.p1':
        'PADMASHREE BOOKS & FANCY STORE welcomes enquiries for bangles for weddings, bridal occasions, marriage ceremonies and other special family functions.',
      'wedding.p2':
        'Whether you are preparing for a wedding or organising a traditional celebration, contact us to discuss your bangle requirements.',
      'wedding.p3':
        'We also provide bangle-wearing assistance for marriage ceremonies and special occasions. Contact us to discuss the arrangements.',
      'wedding.serviceFeatureTitle': 'Bangle Arrangements & Bangle-Wearing Assistance for Wedding Functions',
      'wedding.serviceFeatureNote':
        'Discuss preferred colours, saree matching, guest quantities and ceremonial bangle-wearing arrangements directly with our wedding desk.',
      'wedding.dedicatedNumberLabel': 'Dedicated Wedding & Bangle Function Enquiry Desk',
      'wedding.primaryCta': 'Enquire for Wedding Bangles',
      'wedding.whatsappCta': 'WhatsApp for Wedding Enquiries',
      'form.eyebrow': 'Wedding & Function Enquiry',
      'form.heading': 'Plan Your Wedding Bangle Enquiry',
      'form.subheading':
        'Share your occasion details and requirements. Our team will connect with you through WhatsApp.',
      'form.dedicatedDeskNote': 'Enquiries go directly to our dedicated wedding WhatsApp number: +91 7411892415',
      'form.requiredTag': 'Required',
      'form.optionalTag': 'Optional',
      'form.submitCta': 'Send Enquiry on WhatsApp',
      'form.fields.fullName.label': 'Full Name',
      'form.fields.fullName.placeholder': 'Enter your full name',
      'form.fields.contactNumber.label': 'WhatsApp / Contact Number',
      'form.fields.contactNumber.placeholder': 'e.g. +91 98XXXXXXXX',
      'form.fields.address.label': 'Full Address',
      'form.fields.address.placeholder': 'House/Flat no., street, locality',
      'form.fields.city.label': 'City',
      'form.fields.city.placeholder': 'e.g. Bengaluru',
      'form.fields.eventType.label': 'Event Type',
      'form.fields.eventDate.label': 'Event Date',
      'form.fields.eventVenue.label': 'Event Venue / Location',
      'form.fields.eventVenue.placeholder': 'Convention hall, home or locality',
      'form.fields.expectedGuests.label': 'Expected Number of Guests',
      'form.fields.expectedGuests.placeholder': 'e.g. 150',
      'form.fields.bangleQuantity.label': 'Approximate Bangle Quantity / Sets Required',
      'form.fields.bangleQuantity.placeholder': 'e.g. 25 sets or 10 dozen',
      'form.fields.preferredColours.label': 'Preferred Bangle Colours',
      'form.fields.preferredColours.placeholder': 'e.g. Bridal red, emerald green, maroon & gold',
      'form.fields.additionalRequirements.label': 'Additional Requirements',
      'form.fields.additionalRequirements.placeholder':
        'Mention bangle-wearing assistance, saree colour matching or any specific notes',
      'form.fields.consent': 'I agree to share my contact details for this enquiry.',
      'form.openingNotice.title': 'Opening WhatsApp with Your Pre-Filled Enquiry',
      'form.openingNotice.description':
        'Your formatted enquiry has been prepared for PADMASHREE BOOKS & FANCY STORE (+91 7411892415). Please press Send inside WhatsApp to complete your message.',
      'form.openingNotice.openDirectlyCta': 'Open WhatsApp Now',
      'form.openingNotice.editAgainCta': 'Edit Details',
      'gallery.eyebrow': 'Visual Gallery',
      'gallery.heading': 'A Closer Look at Our World',
      'gallery.subheading':
        'Explore traditional glass bangles, bridal styling, festive fancy accessories, beauty essentials and books & stationery.',
      'gallery.enquireImageCta': 'Enquire About This Collection',
      'whyChoose.eyebrow': 'Why Choose Padmashree',
      'whyChoose.heading': 'Thoughtful Retail in Yelahanka New Town',
      'whyChoose.f0.title': 'Traditional Collections',
      'whyChoose.f0.desc': 'Discover traditional bangles and beautiful accessories.',
      'whyChoose.f1.title': 'Wedding & Function Enquiries',
      'whyChoose.f1.desc': 'Contact us for bangle requirements for weddings and special occasions.',
      'whyChoose.f2.title': 'Multiple Categories Under One Roof',
      'whyChoose.f2.desc': 'Explore bangles, fancy accessories, books and stationery.',
      'whyChoose.f3.title': 'Personalised Enquiries',
      'whyChoose.f3.desc': 'Connect directly with our store for product and event enquiries.',
      'location.eyebrow': 'Location',
      'location.heading': 'Visit PADMASHREE BOOKS & FANCY STORE',
      'location.addressHeading': 'Store Address',
      'location.cityLabel': 'Bengaluru, Karnataka, India',
      'location.directionsCta': 'Get Directions',
      'location.mapsNote':
        'Located opposite Hoyasala Stadium on KHB 60 Feet Road, Bus Stand Road, Yelahanka New Town. Use the button above to open Google Maps directions.',
      'location.callStoreCta': 'Call Store',
      'contact.eyebrow': 'Contact Us',
      'contact.heading': 'We Would Love to Hear From You',
      'contact.subheading':
        'Reach out directly by phone or WhatsApp for everyday store enquiries or dedicated wedding and bangle-function arrangements.',
      'contact.callCta': 'Call Now',
      'contact.whatsappCta': 'WhatsApp',
      'contact.c0.title': 'General Store Enquiries',
      'contact.c0.subtitle': 'Bangles, fancy accessories, books & stationery enquiries.',
      'contact.c1.title': 'Additional Store Contact',
      'contact.c1.subtitle': 'Alternative store contact for product and visit assistance.',
      'contact.c2.title': 'Wedding & Bangle Function Enquiries',
      'contact.c2.subtitle': 'Dedicated contact for weddings, bridal sets & bangle-wearing assistance.',
      'footer.tagline': 'Tradition, Beauty & Elegance.',
      'footer.navigationHeading': 'Explore',
      'footer.contactsHeading': 'Direct Contacts',
      'footer.visitHeading': 'Visit Our Store',
      'footer.directionsLink': 'Google Maps Directions',
      'footer.weddingNote': 'Wedding & Bangle Function Desk',
      'floatingWhatsapp.panelTitle': 'Connect on WhatsApp',
      'floatingWhatsapp.panelSubtitle': 'Choose a store desk to start a chat',
      'floatingWhatsapp.o0': 'General Store Enquiry',
      'floatingWhatsapp.o1': 'Additional Store Contact',
      'floatingWhatsapp.o2': 'Wedding & Bangle Enquiry'
    },
    kn: {
      'nav.home': 'ಮುಖಪುಟ',
      'nav.about': 'ನಮ್ಮ ಬಗ್ಗೆ',
      'nav.collections': 'ಸಂಗ್ರಹಗಳು',
      'nav.bridal': 'ಮದುವೆ & ಬಳೆ ಸೇವೆ',
      'nav.gallery': 'ಗ್ಯಾಲರಿ',
      'nav.contact': 'ಸಂಪರ್ಕಿಸಿ',
      'nav.contactCta': 'ಸಂಪರ್ಕಿಸಿ',
      'hero.locationLine': 'ಯಲಹಂಕ ನ್ಯೂ ಟೌನ್ · ಬೆಂಗಳೂರು',
      'hero.tagline': 'ಸಂಪ್ರದಾಯ, ಸೌಂದರ್ಯ ಮತ್ತು ಸೊಬಗು',
      'hero.description':
        'ಸುಂದರವಾದ ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು, ವಧುವಿನ ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳು, ಫ್ಯಾನ್ಸಿ ಸಂಗ್ರಹಗಳು, ಪುಸ್ತಕಗಳು ಮತ್ತು ಸ್ಟೇಷನರಿ — ದೈನಂದಿನ ಅಗತ್ಯಗಳು ಮತ್ತು ಶುಭ ಸಮಾರಂಭಗಳ ಸೊಬಗು ಒಂದೇ ಸೂರಿನಡಿ.',
      'hero.primaryCta': 'ನಮ್ಮ ಸಂಗ್ರಹಗಳನ್ನು ನೋಡಿ',
      'hero.secondaryCta': 'ಮದುವೆ & ಸಮಾರಂಭ ವಿಚಾರಣೆ',
      'strip.bangles': 'ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು',
      'strip.bridal': 'ವಧುವಿನ & ಮದುವೆ ಬಳೆಗಳು',
      'strip.books': 'ಪುಸ್ತಕಗಳು & ಸ್ಟೇಷನರಿ',
      'strip.fancy': 'ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು',
      'strip.beauty': 'ಸೌಂದರ್ಯ ಅಗತ್ಯಗಳು',
      'about.eyebrow': 'ಅಂಗಡಿಯ ಪರಿಚಯ',
      'about.heading': 'ಸಂಪ್ರದಾಯ, ಸೌಂದರ್ಯ ಮತ್ತು ದೈನಂದಿನ ಅಗತ್ಯಗಳ ಲೋಕ',
      'about.p0':
        'ಬೆಂಗಳೂರಿನ ಯಲಹಂಕ ನ್ಯೂ ಟೌನ್‌ನಲ್ಲಿರುವ PADMASHREE BOOKS & FANCY STORE ಗೆ ಸುಸ್ವಾಗತ — ಸಾಂಪ್ರದಾಯಿಕ ಬಳೆಗಳು, ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು, ವಧುವಿನ ಸಂಗ್ರಹಗಳು, ಪುಸ್ತಕಗಳು ಮತ್ತು ಸ್ಟೇಷನರಿಗಾಗಿ ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ ತಾಣ.',
      'about.p1': 'ನಾವು ವೈವಿಧ್ಯಮಯ ಸಾಂಪ್ರದಾಯಿಕ ಮತ್ತು ದೈನಂದಿನ ಉತ್ಪನ್ನಗಳನ್ನು ಒಂದೇ ಸೂರಿನಡಿ ತರುತ್ತೇವೆ.',
      'about.p2':
        'ಬಣ್ಣಬಣ್ಣದ ಗಾಜಿನ ಬಳೆಗಳು ಮತ್ತು ಮನಮೋಹಕ ವಧುವಿನ ಬಳೆ ಸಂಯೋಜನೆಗಳಿಂದ ಹಿಡಿದು ಪುಸ್ತಕಗಳು, ಸ್ಟೇಷನರಿ ಮತ್ತು ಫ್ಯಾನ್ಸಿ ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳವರೆಗೆ ವಿವಿಧ ಅಭಿರುಚಿ ಮತ್ತು ಸಂದರ್ಭಗಳಿಗೆ ಸೂಕ್ತವಾದ ಸಂಗ್ರಹಗಳನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು.',
      'about.p3':
        'ಮದುವೆಗಳು, ವಿವಾಹ ಸಮಾರಂಭಗಳು ಮತ್ತು ವಿಶೇಷ ಕೌಟುಂಬಿಕ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಬಳೆಗಳ ಕುರಿತು ವಿಚಾರಣೆಗಳನ್ನು ನಾವು ಆತ್ಮೀಯವಾಗಿ ಸ್ವಾಗತಿಸುತ್ತೇವೆ.',
      'about.imageCaption':
        'ಶುಭ ಕೆಂಪು, ಹಸಿರು, ಮೆರೂನ್ ಮತ್ತು ಬಂಗಾರದ ಬಣ್ಣದ ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳ ಸುಂದರ ಸಂಗ್ರಹ.',
      'about.addressLabel': 'ಹೊಯ್ಸಳ ಸ್ಟೇಡಿಯಂ ಎದುರು · ಯಲಹಂಕ ನ್ಯೂ ಟೌನ್, ಬೆಂಗಳೂರು',
      'collections.eyebrow': 'ವಿಭಾಗಗಳ ಪ್ರಕಾರ ನೋಡಿ',
      'collections.heading': 'ಸಂಪ್ರದಾಯ ಮತ್ತು ದೈನಂದಿನ ಅಗತ್ಯಗಳ ಸಂಗ್ರಹಗಳು',
      'collections.subheading':
        'ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು ಮತ್ತು ವಧುವಿನ ಸಂಗ್ರಹಗಳಿಂದ ಹಿಡಿದು ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು, ಪುಸ್ತಕಗಳು, ಸ್ಟೇಷನರಿ ಮತ್ತು ಸೌಂದರ್ಯ ವರ್ಧಕಗಳವರೆಗೆ ನಮ್ಮ ಐದು ಪ್ರಮುಖ ವಿಭಾಗಗಳನ್ನು ವೀಕ್ಷಿಸಿ.',
      'collections.exploreCta': 'ವಿವರ ನೋಡಿ',
      'collections.whatsappCta': 'ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ',
      'collections.modalHighlightsTitle': 'ಅಂಗಡಿಯಲ್ಲಿ ಲಭ್ಯವಿರುವ ವಿವರಗಳು',
      'wedding.eyebrow': 'ವಿಶೇಷ ಮದುವೆ ಮತ್ತು ವಿವಾಹ ಸಮಾರಂಭ ಸೇವೆಗಳು',
      'wedding.heading': 'ಪ್ರತಿ ಮದುವೆಯನ್ನು ಇನ್ನಷ್ಟು ಸುಂದರವಾಗಿಸಿ',
      'wedding.supportingHeading': 'ನಿಮ್ಮ ಶುಭ ಸಮಾರಂಭಗಳಿಗೆ ಮನಮೋಹಕ ಬಳೆಗಳು',
      'wedding.kannadaMottoMeaning': 'ಮದುವೆ ಸಮಾರಂಭಗಳು ಮತ್ತು ವಿಶೇಷ ಶುಭ ಕಾರ್ಯಗಳಿಗೆ ಬಳೆ ತೊಡಿಸುವ ಸೇವೆ ಲಭ್ಯವಿದೆ.',
      'wedding.p0': 'ನಿಮ್ಮ ವಿಶೇಷ ಶುಭ ಕ್ಷಣಗಳನ್ನು ಸುಂದರವಾದ ಸಾಂಪ್ರದಾಯಿಕ ಬಳೆಗಳೊಂದಿಗೆ ಆಚರಿಸಿ.',
      'wedding.p1':
        'PADMASHREE BOOKS & FANCY STORE ಮದುವೆಗಳು, ವಧುವಿನ ಶೃಂಗಾರ, ವಿವಾಹ ಸಮಾರಂಭಗಳು ಮತ್ತು ಇತರ ಕೌಟುಂಬಿಕ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಬಳೆಗಳ ವಿಚಾರಣೆಗಳನ್ನು ಸ್ವಾಗತಿಸುತ್ತದೆ.',
      'wedding.p2':
        'ನೀವು ಮದುವೆಗೆ ಸಿದ್ಧತೆ ನಡೆಸುತ್ತಿರಲಿ ಅಥವಾ ಸಾಂಪ್ರದಾಯಿಕ ಸಮಾರಂಭವನ್ನು ಆಯೋಜಿಸುತ್ತಿರಲಿ, ನಿಮ್ಮ ಬಳೆ ಅಗತ್ಯಗಳನ್ನು ಚರ್ಚಿಸಲು ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      'wedding.p3':
        'ನಮ್ಮಲ್ಲಿ ಮದುವೆ ಸಮಾರಂಭಗಳಿಗೆ ಮತ್ತು ವಿಶೇಷ ಸಂದರ್ಭಗಳಿಗೆ ಬಳೆ ತೊಡಿಸುವ ಸೇವೆಯೂ ಲಭ್ಯವಿದೆ. ವ್ಯವಸ್ಥೆಗಳ ಕುರಿತು ಚರ್ಚಿಸಲು ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      'wedding.serviceFeatureTitle': 'ಮದುವೆ ಸಮಾರಂಭಗಳಿಗೆ ಬಳೆ ವ್ಯವಸ್ಥೆ ಮತ್ತು ಬಳೆ ತೊಡಿಸುವ ಸೇವೆ',
      'wedding.serviceFeatureNote':
        'ಬಣ್ಣಗಳ ಆಯ್ಕೆ, ಸೀರೆ ಮ್ಯಾಚಿಂಗ್, ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಬಳೆ ತೊಡಿಸುವ ವ್ಯವಸ್ಥೆಗಾಗಿ ನಮ್ಮ ಮದುವೆ ವಿಭಾಗವನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
      'wedding.dedicatedNumberLabel': 'ಮದುವೆ ಮತ್ತು ಬಳೆ ಸಮಾರಂಭಗಳ ವಿಶೇಷ ಸಂಪರ್ಕ ಸಂಖ್ಯೆ',
      'wedding.primaryCta': 'ಮದುವೆ ಬಳೆಗಳಿಗೆ ವಿಚಾರಿಸಿ',
      'wedding.whatsappCta': 'ಮದುವೆ ವಿಚಾರಣೆಗಾಗಿ ವಾಟ್ಸಾಪ್',
      'form.eyebrow': 'ಮದುವೆ & ಸಮಾರಂಭ ವಿಚಾರಣೆ ಫಾರ್ಮ್',
      'form.heading': 'ನಿಮ್ಮ ಮದುವೆ ಬಳೆ ವಿಚಾರಣೆಯನ್ನು ಯೋಜಿಸಿ',
      'form.subheading':
        'ನಿಮ್ಮ ಸಮಾರಂಭದ ವಿವರಗಳು ಮತ್ತು ಅಗತ್ಯಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ನಮ್ಮ ತಂಡವು ವಾಟ್ಸಾಪ್ ಮೂಲಕ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
      'form.dedicatedDeskNote': 'ನಿಮ್ಮ ವಿಚಾರಣೆ ನೇರವಾಗಿ ನಮ್ಮ ಮದುವೆ ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ (+91 7411892415) ಗೆ ತಲುಪುತ್ತದೆ',
      'form.requiredTag': 'ಅಗತ್ಯ',
      'form.optionalTag': 'ಐಚ್ಛಿಕ',
      'form.submitCta': 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      'form.fields.fullName.label': 'ಪೂರ್ಣ ಹೆಸರು',
      'form.fields.fullName.placeholder': 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
      'form.fields.contactNumber.label': 'ವಾಟ್ಸಾಪ್ / ಸಂಪರ್ಕ ಸಂಖ್ಯೆ',
      'form.fields.contactNumber.placeholder': 'ಉದಾ: +91 98XXXXXXXX',
      'form.fields.address.label': 'ಪೂರ್ಣ ವಿಳಾಸ',
      'form.fields.address.placeholder': 'ಮನೆ ಸಂಖ್ಯೆ, ರಸ್ತೆ, ಬಡಾವಣೆ',
      'form.fields.city.label': 'ನಗರ',
      'form.fields.city.placeholder': 'ಉದಾ: ಬೆಂಗಳೂರು',
      'form.fields.eventType.label': 'ಸಮಾರಂಭದ ವಿಧ',
      'form.fields.eventDate.label': 'ಸಮಾರಂಭದ ದಿನಾಂಕ',
      'form.fields.eventVenue.label': 'ಸಮಾರಂಭದ ಸ್ಥಳ / ಕಲ್ಯಾಣ ಮಂಟಪ',
      'form.fields.eventVenue.placeholder': 'ಕಲ್ಯಾಣ ಮಂಟಪ, ಮನೆ ಅಥವಾ ಪ್ರದೇಶ',
      'form.fields.expectedGuests.label': 'ನಿರೀಕ್ಷಿತ ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ',
      'form.fields.expectedGuests.placeholder': 'ಉದಾ: 150',
      'form.fields.bangleQuantity.label': 'ಅಂದಾಜು ಬಳೆಗಳ ಸಂಖ್ಯೆ / ಸೆಟ್‌ಗಳು',
      'form.fields.bangleQuantity.placeholder': 'ಉದಾ: 25 ಸೆಟ್ ಅಥವಾ 10 ಡಜನ್',
      'form.fields.preferredColours.label': 'ಇಷ್ಟದ ಬಳೆಗಳ ಬಣ್ಣಗಳು',
      'form.fields.preferredColours.placeholder': 'ಉದಾ: ಕೆಂಪು, ಹಸಿರು, ಮೆರೂನ್ ಮತ್ತು ಬಂಗಾರದ ಬಣ್ಣ',
      'form.fields.additionalRequirements.label': 'ಹೆಚ್ಚುವರಿ ವಿವರಗಳು / ಅಗತ್ಯಗಳು',
      'form.fields.additionalRequirements.placeholder':
        'ಬಳೆ ತೊಡಿಸುವ ಸೇವೆ, ಸೀರೆ ಬಣ್ಣಕ್ಕೆ ಹೊಂದಾಣಿಕೆ ಅಥವಾ ಇತರ ಸೂಚನೆಗಳನ್ನು ಬರೆಯಿರಿ',
      'form.fields.consent': 'ಈ ವಿಚಾರಣೆಗಾಗಿ ನನ್ನ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.',
      'form.openingNotice.title': 'ನಿಮ್ಮ ವಿಚಾರಣೆಯೊಂದಿಗೆ ವಾಟ್ಸಾಪ್ ತೆರೆಯುತ್ತಿದೆ',
      'form.openingNotice.description':
        'PADMASHREE BOOKS & FANCY STORE (+91 7411892415) ಗೆ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ. ಸಂದೇಶವನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ದಯವಿಟ್ಟು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ Send ಬಟನ್ ಒತ್ತಿರಿ.',
      'form.openingNotice.openDirectlyCta': 'ಈಗ ವಾಟ್ಸಾಪ್ ತೆರೆಯಿರಿ',
      'form.openingNotice.editAgainCta': 'ವಿವರ ಬದಲಿಸಿ',
      'gallery.eyebrow': 'ಚಿತ್ರ ಗ್ಯಾಲರಿ',
      'gallery.heading': 'ನಮ್ಮ ಸಂಗ್ರಹಗಳ ಸೊಬಗು',
      'gallery.subheading':
        'ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು, ವಧುವಿನ ಶೃಂಗಾರ, ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು, ಸೌಂದರ್ಯ ವರ್ಧಕಗಳು ಹಾಗೂ ಪುಸ್ತಕ ಮತ್ತು ಸ್ಟೇಷನರಿ ಚಿತ್ರಗಳನ್ನು ವೀಕ್ಷಿಸಿ.',
      'gallery.enquireImageCta': 'ಈ ಸಂಗ್ರಹದ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ',
      'whyChoose.eyebrow': 'ಪದ್ಮಶ್ರೀ ವಿಶೇಷತೆ',
      'whyChoose.heading': 'ಯಲಹಂಕ ನ್ಯೂ ಟೌನ್‌ನಲ್ಲಿ ವಿಶ್ವಾಸಾರ್ಹ ಶಾಪಿಂಗ್ ಅನುಭವ',
      'whyChoose.f0.title': 'ಸಾಂಪ್ರದಾಯಿಕ ಸಂಗ್ರಹಗಳು',
      'whyChoose.f0.desc': 'ಸಾಂಪ್ರದಾಯಿಕ ಗಾಜಿನ ಬಳೆಗಳು ಮತ್ತು ಸುಂದರವಾದ ಅಲಂಕಾರಿಕ ವಸ್ತುಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಿ.',
      'whyChoose.f1.title': 'ಮದುವೆ & ಸಮಾರಂಭ ವಿಚಾರಣೆಗಳು',
      'whyChoose.f1.desc': 'ಮದುವೆಗಳು ಮತ್ತು ಶುಭ ಸಮಾರಂಭಗಳ ಬಳೆ ಅಗತ್ಯಗಳಿಗಾಗಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      'whyChoose.f2.title': 'ಒಂದೇ ಸೂರಿನಡಿ ಹಲವು ವಿಭಾಗಗಳು',
      'whyChoose.f2.desc': 'ಬಳೆಗಳು, ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು, ಪುಸ್ತಕಗಳು ಮತ್ತು ಸ್ಟೇಷನರಿ ಎಲ್ಲವೂ ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ.',
      'whyChoose.f3.title': 'ನೇರ ಮತ್ತು ಆತ್ಮೀಯ ಸಂಪರ್ಕ',
      'whyChoose.f3.desc': 'ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಸಮಾರಂಭಗಳ ವಿಚಾರಣೆಗಾಗಿ ಅಂಗಡಿಯನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
      'location.eyebrow': 'ಅಂಗಡಿಯ ವಿಳಾಸ',
      'location.heading': 'PADMASHREE BOOKS & FANCY STORE ಗೆ ಭೇಟಿ ನೀಡಿ',
      'location.addressHeading': 'ವಿಳಾಸ',
      'location.cityLabel': 'ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ, ಭಾರತ',
      'location.directionsCta': 'ದಾರಿ ನೋಡಿ (Google Maps)',
      'location.mapsNote':
        'ಹೊಯ್ಸಳ ಸ್ಟೇಡಿಯಂ ಎದುರು, ಕೆಹೆಚ್‌ಬಿ 60 ಅಡಿ ರಸ್ತೆ, ಬಸ್ ಸ್ಟ್ಯಾಂಡ್ ರಸ್ತೆ, ಯಲಹಂಕ ನ್ಯೂ ಟೌನ್. ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ದಾರಿ ನೋಡಲು ಮೇಲಿನ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.',
      'location.callStoreCta': 'ಅಂಗಡಿಗೆ ಕರೆ ಮಾಡಿ',
      'contact.eyebrow': 'ಸಂಪರ್ಕಿಸಿ',
      'contact.heading': 'ನಿಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಲು ನಮಗೆ ಸಂತೋಷವಾಗುತ್ತದೆ',
      'contact.subheading':
        'ದೈನಂದಿನ ಅಂಗಡಿ ವಿಚಾರಣೆಗಳು ಅಥವಾ ಮದುವೆ ಮತ್ತು ಬಳೆ ಸಮಾರಂಭಗಳ ವ್ಯವಸ್ಥೆಗಾಗಿ ಫೋನ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
      'contact.callCta': 'ಕರೆ ಮಾಡಿ',
      'contact.whatsappCta': 'ವಾಟ್ಸಾಪ್',
      'contact.c0.title': 'ಸಾಮಾನ್ಯ ಅಂಗಡಿ ವಿಚಾರಣೆಗಳು',
      'contact.c0.subtitle': 'ಬಳೆಗಳು, ಫ್ಯಾನ್ಸಿ ವಸ್ತುಗಳು, ಪುಸ್ತಕಗಳು ಮತ್ತು ಸ್ಟೇಷನರಿ ವಿಚಾರಣೆಗೆ.',
      'contact.c1.title': 'ಹೆಚ್ಚುವರಿ ಅಂಗಡಿ ಸಂಪರ್ಕ',
      'contact.c1.subtitle': 'ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಅಂಗಡಿ ಭೇಟಿಯ ಸಹಾಯಕ್ಕಾಗಿ ಪರ್ಯಾಯ ಸಂಪರ್ಕ.',
      'contact.c2.title': 'ಮದುವೆ & ಬಳೆ ಸಮಾರಂಭ ವಿಚಾರಣೆಗಳು',
      'contact.c2.subtitle': 'ಮದುವೆ ಬಳೆಗಳು ಮತ್ತು ಬಳೆ ತೊಡಿಸುವ ಸೇವೆಗಾಗಿ ವಿಶೇಷ ಸಂಪರ್ಕ ಸಂಖ್ಯೆ.',
      'footer.tagline': 'ಸಂಪ್ರದಾಯ, ಸೌಂದರ್ಯ ಮತ್ತು ಸೊಬಗು.',
      'footer.navigationHeading': 'ವಿಭಾಗಗಳು',
      'footer.contactsHeading': 'ನೇರ ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳು',
      'footer.visitHeading': 'ನಮ್ಮ ಅಂಗಡಿಗೆ ಭೇಟಿ ನೀಡಿ',
      'footer.directionsLink': 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ದಾರಿ',
      'footer.weddingNote': 'ಮದುವೆ & ಬಳೆ ಸಮಾರಂಭ ಸಂಪರ್ಕ',
      'floatingWhatsapp.panelTitle': 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ',
      'floatingWhatsapp.panelSubtitle': 'ಸಂಪರ್ಕಿಸಬೇಕಾದ ವಿಭಾಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      'floatingWhatsapp.o0': 'ಸಾಮಾನ್ಯ ಅಂಗಡಿ ವಿಚಾರಣೆ',
      'floatingWhatsapp.o1': 'ಹೆಚ್ಚುವರಿ ಅಂಗಡಿ ಸಂಪರ್ಕ',
      'floatingWhatsapp.o2': 'ಮದುವೆ & ಬಳೆ ವಿಚಾರಣೆ'
    }
  };

  var EVENT_OPTIONS = {
    en: [
      { value: '', label: 'Select an occasion' },
      { value: 'Wedding', label: 'Wedding' },
      { value: 'Marriage Ceremony', label: 'Marriage Ceremony' },
      { value: 'Engagement', label: 'Engagement' },
      { value: 'Haldi', label: 'Haldi' },
      { value: 'Mehendi', label: 'Mehendi' },
      { value: 'Birthday', label: 'Birthday' },
      { value: 'Festival', label: 'Festival' },
      { value: 'Family Function', label: 'Family Function' },
      { value: 'Other', label: 'Other' }
    ],
    kn: [
      { value: '', label: 'ಸಮಾರಂಭವನ್ನು ಆಯ್ಕೆಮಾಡಿ' },
      { value: 'Wedding', label: 'ಮದುವೆ (Wedding)' },
      { value: 'Marriage Ceremony', label: 'ವಿವಾಹ ಸಮಾರಂಭ (Marriage Ceremony)' },
      { value: 'Engagement', label: 'ನಿಶ್ಚಿತಾರ್ಥ (Engagement)' },
      { value: 'Haldi', label: 'ಅರಿಶಿಣ ಶಾಸ್ತ್ರ (Haldi)' },
      { value: 'Mehendi', label: 'ಮೆಹಂದಿ (Mehendi)' },
      { value: 'Birthday', label: 'ಹುಟ್ಟುಹಬ್ಬ (Birthday)' },
      { value: 'Festival', label: 'ಹಬ್ಬ (Festival)' },
      { value: 'Family Function', label: 'ಕುಟುಂಬ ಸಮಾರಂಭ (Family Function)' },
      { value: 'Other', label: 'ಇತರೆ (Other)' }
    ]
  };

  var FORM_ERRORS = {
    en: {
      fullName: 'Please enter your full name.',
      contactNumber: 'Please enter a valid 10-digit contact or WhatsApp number.',
      address: 'Please enter your full address.',
      city: 'Please enter your city.',
      eventType: 'Please select an event type.',
      eventDate: 'Please choose your event date.',
      consent: 'Please confirm your consent to share your contact details for this enquiry.',
      summary: 'Please review the highlighted required fields before opening WhatsApp.'
    },
    kn: {
      fullName: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      contactNumber: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 10 ಅಂಕಿಗಳ ಸಂಪರ್ಕ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
      address: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.',
      city: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ನಗರವನ್ನು ನಮೂದಿಸಿ.',
      eventType: 'ದಯವಿಟ್ಟು ಸಮಾರಂಭದ ವಿಧವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      eventDate: 'ದಯವಿಟ್ಟು ಸಮಾರಂಭದ ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      consent: 'ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು ಸಮ್ಮತಿಯ ಬಾಕ್ಸ್ ಅನ್ನು ಟಿಕ್ ಮಾಡಿ.',
      summary: 'ವಾಟ್ಸಾಪ್ ತೆರೆಯುವ ಮೊದಲು ದಯವಿಟ್ಟು ಅಗತ್ಯವಿರುವ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.'
    }
  };

  var GALLERY_FILTERS = {
    en: {
      all: 'All',
      bangles: 'Glass Bangles',
      bridal: 'Bridal & Wedding',
      fancy: 'Fancy & Beauty',
      books: 'Books & Stationery'
    },
    kn: {
      all: 'ಎಲ್ಲಾ',
      bangles: 'ಗಾಜಿನ ಬಳೆಗಳು',
      bridal: 'ಮದುವೆ & ವಧು',
      fancy: 'ಫ್ಯಾನ್ಸಿ & ಸೌಂದರ್ಯ',
      books: 'ಪುಸ್ತಕ & ಸ್ಟೇಷನರಿ'
    }
  };

  var state = {
    lang: 'en',
    heroIndex: 0,
    heroTimer: null,
    activeCollectionId: null,
    galleryFilter: 'all',
    lightboxId: null,
    mobileMenuOpen: false,
    floatingWaOpen: false
  };

  function buildWhatsAppUrl(phoneDigits, message) {
    var base = 'https://wa.me/' + phoneDigits;
    if (!message) {
      return base;
    }
    return base + '?text=' + encodeURIComponent(message);
  }

  function formatWeddingEnquiryMessage(data) {
    function val(v) {
      return v && v.trim() ? v.trim() : 'Not specified';
    }
    return [
      'NEW WEDDING / FUNCTION ENQUIRY',
      '',
      'PADMASHREE BOOKS & FANCY STORE',
      '',
      'Customer Name: ' + val(data.fullName),
      '',
      'Contact Number: ' + val(data.contactNumber),
      '',
      'Address: ' + val(data.address),
      '',
      'City: ' + val(data.city),
      '',
      'Event Type: ' + val(data.eventType),
      '',
      'Event Date: ' + val(data.eventDate),
      '',
      'Event Venue: ' + val(data.eventVenue),
      '',
      'Expected Guests: ' + val(data.expectedGuests),
      '',
      'Bangle Quantity: ' + val(data.bangleQuantity),
      '',
      'Preferred Colours: ' + val(data.preferredColours),
      '',
      'Additional Requirements: ' + val(data.additionalRequirements),
      '',
      'Source: Website Wedding Enquiry Form.',
      '',
      'Please contact the customer regarding this enquiry.'
    ].join('\n');
  }

  function updateBodyScrollLock() {
    var locked = state.mobileMenuOpen || state.activeCollectionId !== null || state.lightboxId !== null;
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  /* ------------------------------------------------------------------------
     1. STICKY HEADER SCROLL ELEVATION & MOBILE NAVIGATION DRAWER
  ------------------------------------------------------------------------ */
  function initHeaderAndMobileMenu() {
    var header = document.getElementById('site-header');
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-menu-drawer');
    var iconOpen = document.getElementById('mobile-menu-icon-open');
    var iconClose = document.getElementById('mobile-menu-icon-close');

    function handleScroll() {
      if (!header) return;
      if (window.scrollY > 20) {
        header.classList.add('bg-[#22050D]/96', 'backdrop-blur-md', 'border-[#E8C97E]/30', 'shadow-[0_10px_32px_rgba(14,2,6,0.38)]');
        header.classList.remove('bg-[#22050D]', 'border-[#E8C97E]/20');
      } else {
        header.classList.remove('bg-[#22050D]/96', 'backdrop-blur-md', 'border-[#E8C97E]/30', 'shadow-[0_10px_32px_rgba(14,2,6,0.38)]');
        header.classList.add('bg-[#22050D]', 'border-[#E8C97E]/20');
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    function setMobileMenu(open) {
      state.mobileMenuOpen = open;
      if (drawer) drawer.classList.toggle('hidden', !open);
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggleBtn.setAttribute(
          'aria-label',
          open
            ? state.lang === 'kn' ? 'ಮೆನು ಮುಚ್ಚಿರಿ' : 'Close navigation menu'
            : state.lang === 'kn' ? 'ಮೆನು ತೆರೆಯಿರಿ' : 'Open navigation menu'
        );
      }
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
      updateBodyScrollLock();
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        setMobileMenu(!state.mobileMenuOpen);
      });
    }

    var mobileLinks = document.querySelectorAll('[data-mobile-link]');
    for (var i = 0; i < mobileLinks.length; i++) {
      mobileLinks[i].addEventListener('click', function () {
        setMobileMenu(false);
      });
    }

    return { closeMobileMenu: function () { setMobileMenu(false); } };
  }

  /* ------------------------------------------------------------------------
     2. HERO 4-WORLD INTERACTIVE SHOWCASE
  ------------------------------------------------------------------------ */
  function renderHeroSlide(index, animateFade) {
    state.heroIndex = ((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
    var slide = HERO_SLIDES[state.heroIndex];
    var img = document.getElementById('hero-stage-image');
    var labelEl = document.getElementById('hero-stage-label');
    var captionEl = document.getElementById('hero-stage-caption');

    if (img) {
      if (animateFade) {
        img.style.opacity = '0.25';
        window.setTimeout(function () {
          img.src = slide.image;
          img.alt = slide.caption[state.lang];
          img.className = 'w-full h-full object-cover ' + slide.objectPosition + ' transition-opacity duration-500';
          img.style.opacity = '1';
        }, 160);
      } else {
        img.src = slide.image;
        img.alt = slide.caption[state.lang];
        img.className = 'w-full h-full object-cover ' + slide.objectPosition + ' transition-opacity duration-500';
      }
    }

    if (labelEl) labelEl.textContent = slide.label[state.lang];
    if (captionEl) captionEl.textContent = slide.caption[state.lang];

    var tabs = document.querySelectorAll('[data-hero-tab]');
    for (var i = 0; i < tabs.length; i++) {
      var tabIdx = parseInt(tabs[i].getAttribute('data-hero-tab'), 10);
      var active = tabIdx === state.heroIndex;
      tabs[i].setAttribute('aria-selected', active ? 'true' : 'false');
      tabs[i].textContent = HERO_SLIDES[tabIdx].label[state.lang];
      if (active) {
        tabs[i].className =
          'px-3.5 py-2 rounded-[3px] text-xs font-medium tracking-[0.06em] transition-all duration-200 whitespace-nowrap cursor-pointer bg-[#E8C97E]/20 text-[#F5E3B3] border border-[#E8C97E]/70';
      } else {
        tabs[i].className =
          'px-3.5 py-2 rounded-[3px] text-xs font-medium tracking-[0.06em] transition-all duration-200 whitespace-nowrap cursor-pointer text-[#EDE0CA]/70 border border-[#E8C97E]/20 hover:text-[#FAF6F0] hover:border-[#E8C97E]/45';
      }
    }

    var tiles = document.querySelectorAll('[data-hero-tile]');
    for (var j = 0; j < tiles.length; j++) {
      var tileIdx = parseInt(tiles[j].getAttribute('data-hero-tile'), 10);
      var isSelected = tileIdx === state.heroIndex;
      if (isSelected) {
        tiles[j].classList.add('border-[#E8C97E]', 'shadow-[0_8px_24px_rgba(232,201,126,0.2)]');
        tiles[j].classList.remove('border-[#E8C97E]/30');
      } else {
        tiles[j].classList.remove('border-[#E8C97E]', 'shadow-[0_8px_24px_rgba(232,201,126,0.2)]');
        tiles[j].classList.add('border-[#E8C97E]/30');
      }
    }
  }

  function initHeroShowcase() {
    var tabs = document.querySelectorAll('[data-hero-tab]');
    var tiles = document.querySelectorAll('[data-hero-tile]');

    function resetTimer() {
      if (state.heroTimer) window.clearInterval(state.heroTimer);
      state.heroTimer = window.setInterval(function () {
        renderHeroSlide(state.heroIndex + 1, true);
      }, 6500);
    }

    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        var idx = parseInt(this.getAttribute('data-hero-tab'), 10);
        renderHeroSlide(idx, true);
        resetTimer();
      });
    }

    for (var j = 0; j < tiles.length; j++) {
      tiles[j].addEventListener('click', function () {
        var idx = parseInt(this.getAttribute('data-hero-tile'), 10);
        renderHeroSlide(idx, true);
        resetTimer();
      });
    }

    renderHeroSlide(0, false);
    resetTimer();
  }

  /* ------------------------------------------------------------------------
     3. COLLECTION DETAIL MODAL
  ------------------------------------------------------------------------ */
  function renderCollectionModal(colId) {
    var col = COLLECTIONS[colId];
    if (!col) return;
    var copy = col[state.lang];
    var modal = document.getElementById('collection-modal');
    var img = document.getElementById('collection-modal-img');
    var num = document.getElementById('collection-modal-number');
    var title = document.getElementById('collection-modal-title');
    var note = document.getElementById('collection-modal-note');
    var list = document.getElementById('collection-modal-highlights');
    var waLink = document.getElementById('collection-modal-wa');
    var weddingBtn = document.getElementById('collection-modal-wedding-btn');

    if (img) {
      img.src = col.image;
      img.alt = copy.title;
      img.className = 'w-full h-full object-cover ' + col.objectPosition;
    }
    if (num) num.textContent = 'Collection ' + col.number;
    if (title) title.textContent = copy.title;
    if (note) note.textContent = copy.editorialNote;

    if (list) {
      list.textContent = '';
      for (var i = 0; i < copy.highlights.length; i++) {
        var li = document.createElement('li');
        li.className = 'flex items-start gap-2.5 text-sm text-[#241411]/85';

        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'w-4 h-4 text-[#B88B36] shrink-0 mt-0.5');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2.2');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');
        var poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        poly.setAttribute('points', '20 6 9 17 4 12');
        svg.appendChild(poly);

        var span = document.createElement('span');
        span.textContent = copy.highlights[i];

        li.appendChild(svg);
        li.appendChild(span);
        list.appendChild(li);
      }
    }

    if (waLink) {
      var targetDigits =
        col.contactTarget === 'wedding'
          ? BUSINESS.contacts.wedding.digits
          : BUSINESS.contacts.general.digits;
      waLink.href = buildWhatsAppUrl(targetDigits, copy.whatsappPrefill);
    }

    if (weddingBtn) {
      weddingBtn.classList.toggle('hidden', col.contactTarget !== 'wedding');
      weddingBtn.textContent =
        state.lang === 'kn' ? 'ಮದುವೆ ವಿಚಾರಣೆ ಫಾರ್ಮ್' : 'Wedding Enquiry Form';
    }

    if (modal) {
      modal.classList.remove('hidden');
    }
  }

  function closeCollectionModal() {
    state.activeCollectionId = null;
    var modal = document.getElementById('collection-modal');
    if (modal) modal.classList.add('hidden');
    updateBodyScrollLock();
  }

  function initCollectionsModal() {
    var exploreBtns = document.querySelectorAll('[data-explore-collection]');
    var modal = document.getElementById('collection-modal');
    var panel = document.getElementById('collection-modal-panel');
    var closeBtn = document.getElementById('collection-modal-close');
    var weddingBtn = document.getElementById('collection-modal-wedding-btn');

    for (var i = 0; i < exploreBtns.length; i++) {
      exploreBtns[i].addEventListener('click', function () {
        var colId = this.getAttribute('data-explore-collection');
        state.activeCollectionId = colId;
        renderCollectionModal(colId);
        updateBodyScrollLock();
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeCollectionModal);
    if (weddingBtn) weddingBtn.addEventListener('click', closeCollectionModal);
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeCollectionModal();
      });
    }
    if (panel) {
      panel.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. WEDDING & FUNCTION ENQUIRY FORM (ROUTES STRICTLY TO +917411892415)
  ------------------------------------------------------------------------ */
  function initWeddingForm() {
    var form = document.getElementById('wedding-enquiry-form');
    if (!form) return;

    var errorSummary = document.getElementById('form-error-summary');
    var errorSummaryText = document.getElementById('form-error-summary-text');
    var openingNotice = document.getElementById('form-opening-notice');
    var directWaLink = document.getElementById('form-direct-wa-link');
    var editAgainBtn = document.getElementById('form-edit-again-btn');

    var fieldMap = {
      fullName: document.getElementById('enquiry-full-name'),
      contactNumber: document.getElementById('enquiry-phone'),
      address: document.getElementById('enquiry-address'),
      city: document.getElementById('enquiry-city'),
      eventType: document.getElementById('enquiry-event-type'),
      eventDate: document.getElementById('enquiry-event-date'),
      eventVenue: document.getElementById('enquiry-venue'),
      expectedGuests: document.getElementById('enquiry-guests'),
      bangleQuantity: document.getElementById('enquiry-quantity'),
      preferredColours: document.getElementById('enquiry-colours'),
      additionalRequirements: document.getElementById('enquiry-requirements'),
      consent: document.getElementById('enquiry-consent')
    };

    var requiredFields = ['fullName', 'contactNumber', 'address', 'city', 'eventType', 'eventDate', 'consent'];

    function setFieldError(name, message) {
      var input = fieldMap[name];
      var errEl = document.getElementById('error-' + name);
      if (input) {
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
        if (name !== 'consent') {
          if (message) {
            input.classList.add('border-[#9B1C1C]');
            input.classList.remove('border-[#B88B36]/35', 'hover:border-[#B88B36]/60');
          } else {
            input.classList.remove('border-[#9B1C1C]');
            input.classList.add('border-[#B88B36]/35', 'hover:border-[#B88B36]/60');
          }
        }
      }
      if (errEl) {
        errEl.textContent = message || '';
        errEl.classList.toggle('hidden', !message);
      }
    }

    function clearAllErrors() {
      for (var i = 0; i < requiredFields.length; i++) {
        setFieldError(requiredFields[i], '');
      }
      if (errorSummary) errorSummary.classList.add('hidden');
    }

    function hideOpeningNotice() {
      if (openingNotice) openingNotice.classList.add('hidden');
    }

    // Live error clearing on input
    Object.keys(fieldMap).forEach(function (key) {
      var el = fieldMap[key];
      if (!el) return;
      var evName = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evName, function () {
        if (requiredFields.indexOf(key) !== -1) {
          setFieldError(key, '');
        }
        hideOpeningNotice();
      });
    });

    if (editAgainBtn) {
      editAgainBtn.addEventListener('click', hideOpeningNotice);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var msgs = FORM_ERRORS[state.lang];
      var errors = {};

      var fullName = fieldMap.fullName ? fieldMap.fullName.value.trim() : '';
      var contactNumber = fieldMap.contactNumber ? fieldMap.contactNumber.value.trim() : '';
      var address = fieldMap.address ? fieldMap.address.value.trim() : '';
      var city = fieldMap.city ? fieldMap.city.value.trim() : '';
      var eventType = fieldMap.eventType ? fieldMap.eventType.value.trim() : '';
      var eventDate = fieldMap.eventDate ? fieldMap.eventDate.value.trim() : '';
      var consent = fieldMap.consent ? fieldMap.consent.checked : false;

      if (!fullName) errors.fullName = msgs.fullName;
      if (contactNumber.replace(/\D/g, '').length < 10) errors.contactNumber = msgs.contactNumber;
      if (!address) errors.address = msgs.address;
      if (!city) errors.city = msgs.city;
      if (!eventType) errors.eventType = msgs.eventType;
      if (!eventDate) errors.eventDate = msgs.eventDate;
      if (!consent) errors.consent = msgs.consent;

      clearAllErrors();

      var errorKeys = Object.keys(errors);
      if (errorKeys.length > 0) {
        for (var i = 0; i < errorKeys.length; i++) {
          setFieldError(errorKeys[i], errors[errorKeys[i]]);
        }
        if (errorSummary && errorSummaryText) {
          errorSummaryText.textContent = msgs.summary;
          errorSummary.classList.remove('hidden');
        }
        hideOpeningNotice();
        if (fieldMap[errorKeys[0]]) fieldMap[errorKeys[0]].focus();
        return;
      }

      var message = formatWeddingEnquiryMessage({
        fullName: fullName,
        contactNumber: contactNumber,
        address: address,
        city: city,
        eventType: eventType,
        eventDate: eventDate,
        eventVenue: fieldMap.eventVenue ? fieldMap.eventVenue.value : '',
        expectedGuests: fieldMap.expectedGuests ? fieldMap.expectedGuests.value : '',
        bangleQuantity: fieldMap.bangleQuantity ? fieldMap.bangleQuantity.value : '',
        preferredColours: fieldMap.preferredColours ? fieldMap.preferredColours.value : '',
        additionalRequirements: fieldMap.additionalRequirements ? fieldMap.additionalRequirements.value : ''
      });

      // Strictly route to the dedicated wedding enquiry number (+91 7411892415)
      var whatsappUrl = buildWhatsAppUrl(BUSINESS.contacts.wedding.digits, message);

      if (directWaLink) directWaLink.href = whatsappUrl;
      if (openingNotice) openingNotice.classList.remove('hidden');

      // Open WhatsApp via programmatic anchor navigation (avoiding window.open/window.alert)
      var anchor = document.createElement('a');
      anchor.href = whatsappUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    });
  }

  /* ------------------------------------------------------------------------
     5. GALLERY FILTERING & FULL-SCREEN LIGHTBOX
  ------------------------------------------------------------------------ */
  function getVisibleGalleryItems() {
    if (state.galleryFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter(function (item) {
      return item.category === state.galleryFilter;
    });
  }

  function applyGalleryFilter(filterId) {
    state.galleryFilter = filterId;
    var filterBtns = document.querySelectorAll('[data-gallery-filter]');
    for (var i = 0; i < filterBtns.length; i++) {
      var id = filterBtns[i].getAttribute('data-gallery-filter');
      var active = id === filterId;
      filterBtns[i].setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) {
        filterBtns[i].className =
          'px-3.5 py-2 text-xs font-semibold tracking-[0.06em] rounded-[3px] transition-colors duration-150 whitespace-nowrap cursor-pointer bg-[#4A0E1F] text-[#FAF6F0]';
      } else {
        filterBtns[i].className =
          'px-3.5 py-2 text-xs font-semibold tracking-[0.06em] rounded-[3px] transition-colors duration-150 whitespace-nowrap cursor-pointer text-[#5C4742] hover:text-[#241411] hover:bg-[#F2EAE0]';
      }
    }

    var figures = document.querySelectorAll('[data-gallery-item]');
    for (var j = 0; j < figures.length; j++) {
      var cat = figures[j].getAttribute('data-category');
      var show = filterId === 'all' || cat === filterId;
      figures[j].classList.toggle('hidden', !show);
    }
  }

  function renderLightbox(itemId) {
    var visible = getVisibleGalleryItems();
    var item = null;
    for (var i = 0; i < visible.length; i++) {
      if (visible[i].id === itemId) {
        item = visible[i];
        break;
      }
    }
    if (!item && visible.length > 0) item = visible[0];
    if (!item) return;

    state.lightboxId = item.id;
    var copy = item[state.lang];
    var lightbox = document.getElementById('gallery-lightbox');
    var img = document.getElementById('lightbox-img');
    var cat = document.getElementById('lightbox-cat');
    var title = document.getElementById('lightbox-title');
    var caption = document.getElementById('lightbox-caption');
    var waLink = document.getElementById('lightbox-wa');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');

    if (img) {
      img.src = item.image;
      img.alt = copy.title;
    }
    if (cat) cat.textContent = copy.categoryLabel;
    if (title) title.textContent = copy.title;
    if (caption) caption.textContent = copy.caption;

    if (waLink) {
      var digits =
        item.contactTarget === 'wedding'
          ? BUSINESS.contacts.wedding.digits
          : BUSINESS.contacts.general.digits;
      waLink.href = buildWhatsAppUrl(
        digits,
        'Hello PADMASHREE BOOKS & FANCY STORE, I saw "' +
          item.en.title +
          '" in your website gallery and would like to enquire.'
      );
    }

    var multiple = visible.length > 1;
    if (prevBtn) prevBtn.classList.toggle('hidden', !multiple);
    if (nextBtn) nextBtn.classList.toggle('hidden', !multiple);

    if (lightbox) {
      lightbox.setAttribute('aria-label', copy.title);
      lightbox.classList.remove('hidden');
    }
    updateBodyScrollLock();
  }

  function closeLightbox() {
    state.lightboxId = null;
    var lightbox = document.getElementById('gallery-lightbox');
    if (lightbox) lightbox.classList.add('hidden');
    updateBodyScrollLock();
  }

  function stepLightbox(delta) {
    if (!state.lightboxId) return;
    var visible = getVisibleGalleryItems();
    if (visible.length <= 1) return;
    var currentIdx = 0;
    for (var i = 0; i < visible.length; i++) {
      if (visible[i].id === state.lightboxId) {
        currentIdx = i;
        break;
      }
    }
    var nextIdx = (currentIdx + delta + visible.length) % visible.length;
    renderLightbox(visible[nextIdx].id);
  }

  function initGalleryAndLightbox() {
    var filterBtns = document.querySelectorAll('[data-gallery-filter]');
    for (var i = 0; i < filterBtns.length; i++) {
      filterBtns[i].addEventListener('click', function () {
        applyGalleryFilter(this.getAttribute('data-gallery-filter'));
        closeLightbox();
      });
    }

    var openBtns = document.querySelectorAll('[data-open-lightbox]');
    for (var j = 0; j < openBtns.length; j++) {
      openBtns[j].addEventListener('click', function () {
        renderLightbox(this.getAttribute('data-open-lightbox'));
      });
    }

    var lightbox = document.getElementById('gallery-lightbox');
    var panel = document.getElementById('lightbox-panel');
    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        stepLightbox(-1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        stepLightbox(1);
      });
    }
    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }
    if (panel) {
      panel.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. FLOATING WHATSAPP 3-DESK SELECTOR
  ------------------------------------------------------------------------ */
  function initFloatingWhatsApp() {
    var container = document.getElementById('floating-wa-container');
    var panel = document.getElementById('floating-wa-panel');
    var toggleBtn = document.getElementById('floating-wa-toggle');
    var closeBtn = document.getElementById('floating-wa-close');
    var chatIcon = document.getElementById('floating-wa-icon-chat');
    var closeIcon = document.getElementById('floating-wa-icon-close');

    function setOpen(open) {
      state.floatingWaOpen = open;
      if (panel) panel.classList.toggle('hidden', !open);
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (chatIcon) chatIcon.classList.toggle('hidden', open);
      if (closeIcon) closeIcon.classList.toggle('hidden', !open);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        setOpen(!state.floatingWaOpen);
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setOpen(false);
      });
    }

    var links = document.querySelectorAll('[data-floating-wa-link]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        setOpen(false);
      });
    }

    document.addEventListener('mousedown', function (e) {
      if (state.floatingWaOpen && container && !container.contains(e.target)) {
        setOpen(false);
      }
    });

    return { closeFloatingWa: function () { setOpen(false); } };
  }

  /* ------------------------------------------------------------------------
     7. INSTANT ENGLISH / KANNADA LANGUAGE SWITCHER
  ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    state.lang = lang === 'kn' ? 'kn' : 'en';
    document.documentElement.lang = state.lang;

    var dict = I18N[state.lang];

    // Toggle EN / ಕನ್ನಡ button styles
    var langBtns = document.querySelectorAll('[data-lang-btn]');
    for (var b = 0; b < langBtns.length; b++) {
      var code = langBtns[b].getAttribute('data-lang-btn');
      var active = code === state.lang;
      langBtns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active) {
        langBtns[b].classList.add('bg-[#E8C97E]', 'text-[#22050D]', 'font-semibold');
        langBtns[b].classList.remove('text-[#EDE0CA]/80', 'hover:text-[#FAF6F0]');
      } else {
        langBtns[b].classList.remove('bg-[#E8C97E]', 'text-[#22050D]', 'font-semibold');
        langBtns[b].classList.add('text-[#EDE0CA]/80', 'hover:text-[#FAF6F0]');
      }
    }

    // Update all text elements
    var textEls = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textEls.length; i++) {
      var key = textEls[i].getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        textEls[i].textContent = dict[key];
      }
    }

    // Update placeholders
    var placeholderEls = document.querySelectorAll('[data-i18n-placeholder]');
    for (var p = 0; p < placeholderEls.length; p++) {
      var pKey = placeholderEls[p].getAttribute('data-i18n-placeholder');
      if (Object.prototype.hasOwnProperty.call(dict, pKey)) {
        placeholderEls[p].setAttribute('placeholder', dict[pKey]);
      }
    }

    // Update hero showcase labels & vignette tile labels
    renderHeroSlide(state.heroIndex, false);
    var tileLabels = document.querySelectorAll('[data-hero-tile-label]');
    for (var t = 0; t < tileLabels.length; t++) {
      var idx = tileLabels[t].getAttribute('data-hero-tile-label');
      if (HERO_TILE_LABELS[state.lang][idx]) {
        tileLabels[t].textContent = HERO_TILE_LABELS[state.lang][idx];
      }
    }

    // Update Collection cards & pre-filled WhatsApp links
    Object.keys(COLLECTIONS).forEach(function (colId) {
      var col = COLLECTIONS[colId];
      var copy = col[state.lang];
      var titleEl = document.querySelector('[data-col-title="' + colId + '"]');
      var descEl = document.querySelector('[data-col-desc="' + colId + '"]');
      var waEl = document.querySelector('[data-col-wa="' + colId + '"]');
      if (titleEl) titleEl.textContent = copy.title;
      if (descEl) descEl.textContent = copy.shortDescription;
      if (waEl) {
        var digits =
          col.contactTarget === 'wedding'
            ? BUSINESS.contacts.wedding.digits
            : BUSINESS.contacts.general.digits;
        waEl.href = buildWhatsAppUrl(digits, copy.whatsappPrefill);
      }
    });

    if (state.activeCollectionId) {
      renderCollectionModal(state.activeCollectionId);
    }

    // Update Event Type select options while keeping current selection
    var selectEl = document.getElementById('enquiry-event-type');
    if (selectEl) {
      var prevVal = selectEl.value;
      var opts = EVENT_OPTIONS[state.lang];
      selectEl.textContent = '';
      for (var o = 0; o < opts.length; o++) {
        var optEl = document.createElement('option');
        optEl.value = opts[o].value;
        optEl.textContent = opts[o].label;
        selectEl.appendChild(optEl);
      }
      selectEl.value = prevVal;
    }

    // Update Gallery filter buttons & captions
    var filterBtns = document.querySelectorAll('[data-gallery-filter]');
    for (var f = 0; f < filterBtns.length; f++) {
      var fid = filterBtns[f].getAttribute('data-gallery-filter');
      if (GALLERY_FILTERS[state.lang][fid]) {
        filterBtns[f].textContent = GALLERY_FILTERS[state.lang][fid];
      }
    }

    for (var g = 0; g < GALLERY_ITEMS.length; g++) {
      var item = GALLERY_ITEMS[g];
      var gCopy = item[state.lang];
      var catEl = document.querySelector('[data-gal-cat="' + item.id + '"]');
      var tEl = document.querySelector('[data-gal-title="' + item.id + '"]');
      var cEl = document.querySelector('[data-gal-cap="' + item.id + '"]');
      if (catEl) catEl.textContent = gCopy.categoryLabel;
      if (tEl) tEl.textContent = gCopy.title;
      if (cEl) cEl.textContent = gCopy.caption;
    }

    if (state.lightboxId) {
      renderLightbox(state.lightboxId);
    }
  }

  function initLanguageSwitcher() {
    var btns = document.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        applyLanguage(this.getAttribute('data-lang-btn'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. SCROLL-REVEAL ANIMATIONS & GRACEFUL IMAGE FALLBACK
  ------------------------------------------------------------------------ */
  function initScrollReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) {
        els[i].classList.add('is-visible');
      }
      return;
    }

    document.documentElement.classList.add('js-reveal-ready');

    var observer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add('is-visible');
            observer.unobserve(entries[i].target);
          }
        }
      },
      { threshold: 0.12 }
    );

    for (var j = 0; j < els.length; j++) {
      observer.observe(els[j]);
    }
  }

  function initImageFallbacks() {
    var imgs = document.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].addEventListener('error', function () {
        if (this.getAttribute('data-fallback-applied') === 'true') return;
        this.setAttribute('data-fallback-applied', 'true');
        this.style.opacity = '0.2';
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. INITIALIZE ALL WEBSITE INTERACTIONS ON DOM READY
  ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    var navControls = initHeaderAndMobileMenu();
    initHeroShowcase();
    initCollectionsModal();
    initWeddingForm();
    initGalleryAndLightbox();
    var waControls = initFloatingWhatsApp();
    initLanguageSwitcher();
    initScrollReveal();
    initImageFallbacks();

    // Global keyboard accessibility (Escape & Lightbox Arrow keys)
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.lightboxId) closeLightbox();
        if (state.activeCollectionId) closeCollectionModal();
        if (state.mobileMenuOpen) navControls.closeMobileMenu();
        if (state.floatingWaOpen) waControls.closeFloatingWa();
      } else if (state.lightboxId && e.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (state.lightboxId && e.key === 'ArrowRight') {
        stepLightbox(1);
      }
    });
  });
})();
