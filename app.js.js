// SokoLoop Nairobi — Handcrafted Marketplace JS
// Includes smooth eye-friendly scroll palette shifting, Sell With Us, Order Tracker,
// WhatsApp Quick-Order, Size & Refurbished Grade Guide, 5-day returns, and M-Pesa demo.

const WHATSAPP_NUMBER = '254723294833'; // Replace with your WhatsApp number

const CATEGORIES = [
  { id: 'all', label: 'All finds' },
  { id: 'phones-new', label: 'New phones' },
  { id: 'refurbished-phones', label: 'Refurbished phones' },
  { id: 'women', label: "Women's wear & bags" },
  { id: 'women-shoes', label: "Women's shoes" },
  { id: 'men', label: "Men's wear" },
  { id: 'men-shoes', label: "Men's shoes" },
  { id: 'teens', label: 'Teens' },
  { id: 'kids', label: 'Kids (0–12 yrs)' },
  { id: 'electronics-new', label: 'TVs & new appliances' },
  { id: 'electronics-used', label: 'Used electronics' },
  { id: 'beddings', label: 'Beddings & home' },
  { id: 'makeup-new', label: 'Beauty & wigs' }
];

const DELIVERY_ZONES = [
  { id: 'nairobi', name: 'Nairobi County (Free)', fee: 0, eta: 'Same day – 24 hrs' },
  { id: 'metro', name: 'Kiambu / Thika / Machakos / Syokimau', fee: 250, eta: '1 business day' },
  { id: 'rift', name: 'Nakuru / Naivasha / Nyeri / Nanyuki', fee: 350, eta: '1 – 2 business days' },
  { id: 'major', name: 'Mombasa / Kisumu / Eldoret / Kakamega', fee: 450, eta: '2 business days' },
  { id: 'other', name: 'Other towns in Kenya', fee: 550, eta: '2 – 3 business days' }
];

const DEFAULT_PRODUCTS = [
  {
    "id": "rf-iphone-14p",
    "name": "iPhone 14 Pro 256GB — Deep Purple",
    "category": "refurbished-phones",
    "condition": "refurbished",
    "conditionLabel": "Refurbished · Grade A",
    "brand": "Apple",
    "price": 92500,
    "oldPrice": 128000,
    "rating": 4.9,
    "reviews": 42,
    "image": "images/iphone-14-pro.jpg",
    "sizes": [
      "128GB",
      "256GB",
      "512GB"
    ],
    "badge": "Battery 91%+",
    "specs": [
      "Battery health 91%+",
      "Unlocked · Dual eSIM",
      "6-month warranty",
      "5-day easy return"
    ],
    "description": "Clean screen, verified IMEI, and tested Pro camera system. Only iPhone & Samsung in our refurbished cabinet."
  },
  {
    "id": "rf-samsung-s23u",
    "name": "Samsung Galaxy S23 Ultra 256GB",
    "category": "refurbished-phones",
    "condition": "refurbished",
    "conditionLabel": "Refurbished · Grade A",
    "brand": "Samsung",
    "price": 84000,
    "oldPrice": 118000,
    "rating": 4.8,
    "reviews": 31,
    "image": "images/samsung-s23-ultra.jpg",
    "sizes": [
      "256GB",
      "512GB"
    ],
    "badge": "Battery 92%+",
    "specs": [
      "Original S Pen included",
      "Battery health 92%+",
      "6-month warranty",
      "5-day easy return"
    ],
    "description": "Restored phantom black S23 Ultra with crisp AMOLED screen and reliable all-day battery."
  },
  {
    "id": "new-flagship-phone",
    "name": "Titanium Pro 5G Smartphone 256GB",
    "category": "phones-new",
    "condition": "new",
    "conditionLabel": "Brand new · Sealed box",
    "brand": "Flagship",
    "price": 139000,
    "oldPrice": null,
    "rating": 5.0,
    "reviews": 19,
    "image": "images/new-flagship-phone.jpg",
    "sizes": [
      "256GB Titanium",
      "512GB Titanium"
    ],
    "badge": "Official warranty",
    "specs": [
      "Sealed retail box",
      "5G unlocked · Dual SIM",
      "12-month warranty",
      "5-day sealed return"
    ],
    "description": "Brand-new flagship smartphone with official Kenya warranty."
  },
  {
    "id": "women-wrap-dress",
    "name": "Terracotta Linen Wrap Midi Dress",
    "category": "women",
    "condition": "new",
    "conditionLabel": "Brand new · With tags",
    "brand": "Linen Studio",
    "price": 3600,
    "oldPrice": null,
    "rating": 4.9,
    "reviews": 38,
    "image": "images/women-dress-bag.jpg",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "badge": "Bestseller",
    "specs": [
      "Breathable linen blend",
      "Adjustable waist tie",
      "Flattering V-neck",
      "5-day easy return"
    ],
    "description": "Easy brunch-to-office wrap dress in warm Nairobi terracotta.",
    "colors": [
      {
        "name": "Original",
        "hex": "#B86B4B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Soft Sage",
        "hex": "#6D8B74",
        "inStock": true,
        "filter": "hue-rotate(85deg) saturate(0.75)"
      },
      {
        "name": "Charcoal",
        "hex": "#353230",
        "inStock": false,
        "filter": "grayscale(0.95) brightness(0.75)"
      }
    ]
  },
  {
    "id": "women-pleated-skirt",
    "name": "Pleated Satin Midi Skirt — Champagne",
    "category": "women",
    "condition": "preloved",
    "conditionLabel": "Second-hand · Mint",
    "brand": "Pre-loved rack",
    "price": 1650,
    "oldPrice": 3800,
    "rating": 4.8,
    "reviews": 16,
    "image": "images/women-pleated-skirt.jpg",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "badge": "Soft drape",
    "specs": [
      "High elasticated waist",
      "Silky movement",
      "Freshly steamed",
      "5-day easy return"
    ],
    "description": "Pairs effortlessly with a crisp tee, knit top, or heels.",
    "colors": [
      {
        "name": "Original",
        "hex": "#B86B4B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Soft Sage",
        "hex": "#6D8B74",
        "inStock": true,
        "filter": "hue-rotate(85deg) saturate(0.75)"
      },
      {
        "name": "Charcoal",
        "hex": "#353230",
        "inStock": false,
        "filter": "grayscale(0.95) brightness(0.75)"
      }
    ]
  },
  {
    "id": "women-olive-blazer",
    "name": "Olive Tailored Wool-Blend Blazer",
    "category": "women",
    "condition": "preloved",
    "conditionLabel": "Second-hand · Like new",
    "brand": "Pre-loved rack",
    "price": 2450,
    "oldPrice": 6800,
    "rating": 4.9,
    "reviews": 27,
    "image": "images/women-olive-blazer.jpg",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "badge": "Worn on model",
    "specs": [
      "Dry-cleaned & pressed",
      "Structured shoulder fit",
      "Breathable lining",
      "5-day easy return"
    ],
    "description": "An easy olive blazer photographed outdoors so you can see the real drape and color.",
    "colors": [
      {
        "name": "Original",
        "hex": "#B86B4B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Soft Sage",
        "hex": "#6D8B74",
        "inStock": true,
        "filter": "hue-rotate(85deg) saturate(0.75)"
      },
      {
        "name": "Charcoal",
        "hex": "#353230",
        "inStock": false,
        "filter": "grayscale(0.95) brightness(0.75)"
      }
    ]
  },
  {
    "id": "women-leather-jacket",
    "name": "Leather Biker Jacket — Espresso",
    "category": "women",
    "condition": "preloved",
    "conditionLabel": "Second-hand · Great",
    "brand": "Pre-loved rack",
    "price": 2950,
    "oldPrice": 6500,
    "rating": 4.8,
    "reviews": 21,
    "image": "images/women-leather-jacket.jpg",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "badge": "Nairobi evenings",
    "specs": [
      "Soft grained leather finish",
      "Silver zip hardware",
      "Lined inside",
      "5-day easy return"
    ],
    "description": "Structured biker jacket perfect for chilly Westlands evenings.",
    "colors": [
      {
        "name": "Original",
        "hex": "#B86B4B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Soft Sage",
        "hex": "#6D8B74",
        "inStock": true,
        "filter": "hue-rotate(85deg) saturate(0.75)"
      },
      {
        "name": "Charcoal",
        "hex": "#353230",
        "inStock": false,
        "filter": "grayscale(0.95) brightness(0.75)"
      }
    ]
  },
  {
    "id": "women-bikini-set",
    "name": "Ribbed Terracotta Two-Piece Bikini",
    "category": "women",
    "condition": "new",
    "conditionLabel": "Brand new · Sealed hygiene",
    "brand": "Coastline Swim",
    "price": 2400,
    "oldPrice": null,
    "rating": 4.9,
    "reviews": 19,
    "image": "images/women-bikini.jpg",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "badge": "Strictly new",
    "specs": [
      "Hygienic seal intact",
      "Quick-dry stretch fabric",
      "Removable pads",
      "5-day sealed return"
    ],
    "description": "Diani-ready ribbed bikini sold strictly brand new and hygiene-sealed.",
    "colors": [
      {
        "name": "Original",
        "hex": "#B86B4B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Soft Sage",
        "hex": "#6D8B74",
        "inStock": true,
        "filter": "hue-rotate(85deg) saturate(0.75)"
      },
      {
        "name": "Charcoal",
        "hex": "#353230",
        "inStock": false,
        "filter": "grayscale(0.95) brightness(0.75)"
      }
    ]
  },
  {
    "id": "women-undergarments",
    "name": "Seamless Cotton Bra & Brief Set",
    "category": "women",
    "condition": "new",
    "conditionLabel": "Brand new · Strictly new",
    "brand": "SoftTouch",
    "price": 1950,
    "oldPrice": null,
    "rating": 5.0,
    "reviews": 47,
    "image": "images/women-undergarments.jpg",
    "sizes": [
      "32B/S",
      "34B/M",
      "36C/L",
      "38D/XL"
    ],
    "badge": "Strictly new",
    "specs": [
      "Never pre-loved",
      "Breathable cotton blend",
      "Factory sealed pack",
      "Unopened 5-day return"
    ],
    "description": "Soft everyday undergarments sold strictly brand new for hygiene.",
    "colors": [
      {
        "name": "Original",
        "hex": "#B86B4B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Soft Sage",
        "hex": "#6D8B74",
        "inStock": true,
        "filter": "hue-rotate(85deg) saturate(0.75)"
      },
      {
        "name": "Charcoal",
        "hex": "#353230",
        "inStock": false,
        "filter": "grayscale(0.95) brightness(0.75)"
      }
    ]
  },
  {
    "id": "women-satin-nightie",
    "name": "Silky Satin Lace Nightie & Robe Set",
    "category": "women",
    "condition": "new",
    "conditionLabel": "Brand new · With tags",
    "brand": "Velvet Rest",
    "price": 2250,
    "oldPrice": 2900,
    "rating": 4.9,
    "reviews": 29,
    "image": "images/women-satin-nightie.jpg",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "badge": "2-piece set",
    "specs": [
      "Cool satin fabric",
      "Adjustable straps",
      "Matching tie robe",
      "5-day easy return"
    ],
    "description": "Lightweight, comfortable blush satin nightie and matching robe.",
    "colors": [
      {
        "name": "Original",
        "hex": "#B86B4B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Soft Sage",
        "hex": "#6D8B74",
        "inStock": true,
        "filter": "hue-rotate(85deg) saturate(0.75)"
      },
      {
        "name": "Charcoal",
        "hex": "#353230",
        "inStock": false,
        "filter": "grayscale(0.95) brightness(0.75)"
      }
    ]
  },
  {
    "id": "women-structured-bag",
    "name": "Cognac Structured Crossbody Bag",
    "category": "women",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "Savannah Leather",
    "price": 3200,
    "oldPrice": 4500,
    "rating": 4.9,
    "reviews": 35,
    "image": "images/women-handbag.jpg",
    "sizes": [
      "One Size (24×18cm)"
    ],
    "badge": "Everyday bag",
    "specs": [
      "Detachable shoulder strap",
      "Brass clasp closure",
      "Inner zip pocket",
      "5-day easy return"
    ],
    "description": "Fits phone, wallet, lip gloss, and keys with clean structure.",
    "colors": [
      {
        "name": "Original",
        "hex": "#B86B4B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Soft Sage",
        "hex": "#6D8B74",
        "inStock": true,
        "filter": "hue-rotate(85deg) saturate(0.75)"
      },
      {
        "name": "Charcoal",
        "hex": "#353230",
        "inStock": false,
        "filter": "grayscale(0.95) brightness(0.75)"
      }
    ]
  },
  {
    "id": "wshoe-stiletto-heels",
    "name": "Pointed Stiletto Heels — Nude (4\")",
    "category": "women-shoes",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "HeelHouse",
    "price": 3450,
    "oldPrice": 4600,
    "rating": 4.8,
    "reviews": 25,
    "image": "images/women-stiletto-heels.jpg",
    "sizes": [
      "EU 36",
      "EU 37",
      "EU 38",
      "EU 39",
      "EU 40",
      "EU 41"
    ],
    "badge": "Events & office",
    "specs": [
      "Padded footbed",
      "Non-slip heel tip",
      "Sleek patent finish",
      "5-day easy return"
    ],
    "description": "Timeless pointed pumps for office days, dinners, and weddings.",
    "colors": [
      {
        "name": "Classic",
        "hex": "#C9A88C",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Espresso",
        "hex": "#4E3829",
        "inStock": true,
        "filter": "brightness(0.72) contrast(1.08)"
      },
      {
        "name": "Burgundy",
        "hex": "#7A2E3A",
        "inStock": false,
        "filter": "hue-rotate(310deg) saturate(1.25) brightness(0.86)"
      }
    ]
  },
  {
    "id": "wshoe-block-heels",
    "name": "Strappy Block-Heel Sandals — Nude",
    "category": "women-shoes",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "HeelHouse",
    "price": 2950,
    "oldPrice": null,
    "rating": 4.9,
    "reviews": 31,
    "image": "images/women-block-heels.jpg",
    "sizes": [
      "EU 36",
      "EU 37",
      "EU 38",
      "EU 39",
      "EU 40"
    ],
    "badge": "All-day comfort",
    "specs": [
      "Steady 2.5-inch block heel",
      "Ankle buckle strap",
      "Soft cushioned sole",
      "5-day easy return"
    ],
    "description": "Dressy enough for weddings, steady enough to walk in all day.",
    "colors": [
      {
        "name": "Classic",
        "hex": "#C9A88C",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Espresso",
        "hex": "#4E3829",
        "inStock": true,
        "filter": "brightness(0.72) contrast(1.08)"
      },
      {
        "name": "Burgundy",
        "hex": "#7A2E3A",
        "inStock": false,
        "filter": "hue-rotate(310deg) saturate(1.25) brightness(0.86)"
      }
    ]
  },
  {
    "id": "wshoe-flat-sandals",
    "name": "Minimalist Leather Flat Sandals — Tan",
    "category": "women-shoes",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "Coastline Feet",
    "price": 1850,
    "oldPrice": null,
    "rating": 4.8,
    "reviews": 33,
    "image": "images/women-flat-sandals.jpg",
    "sizes": [
      "EU 36",
      "EU 37",
      "EU 38",
      "EU 39",
      "EU 40",
      "EU 41"
    ],
    "badge": "Everyday wear",
    "specs": [
      "Soft leather straps",
      "Flexible flat sole",
      "Hand-stitched finish",
      "5-day easy return"
    ],
    "description": "Light, breezy flat sandals made for warm Nairobi afternoons.",
    "colors": [
      {
        "name": "Classic",
        "hex": "#C9A88C",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Espresso",
        "hex": "#4E3829",
        "inStock": true,
        "filter": "brightness(0.72) contrast(1.08)"
      },
      {
        "name": "Burgundy",
        "hex": "#7A2E3A",
        "inStock": false,
        "filter": "hue-rotate(310deg) saturate(1.25) brightness(0.86)"
      }
    ]
  },
  {
    "id": "new-adult-sneakers",
    "name": "Terra & White Leather Court Sneakers",
    "category": "women-shoes",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "LoopKicks",
    "price": 4800,
    "oldPrice": null,
    "rating": 4.9,
    "reviews": 39,
    "image": "images/new-adult-sneakers.jpg",
    "sizes": [
      "EU 36",
      "EU 37",
      "EU 38",
      "EU 39",
      "EU 40",
      "EU 41",
      "EU 42",
      "EU 43",
      "EU 44"
    ],
    "badge": "Unisex fit",
    "specs": [
      "Stitched leather upper",
      "Cushioned rubber sole",
      "True to size",
      "5-day easy return"
    ],
    "description": "Clean everyday sneakers photographed on real feet so you see the exact shape.",
    "colors": [
      {
        "name": "Classic",
        "hex": "#C9A88C",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Espresso",
        "hex": "#4E3829",
        "inStock": true,
        "filter": "brightness(0.72) contrast(1.08)"
      },
      {
        "name": "Burgundy",
        "hex": "#7A2E3A",
        "inStock": false,
        "filter": "hue-rotate(310deg) saturate(1.25) brightness(0.86)"
      }
    ]
  },
  {
    "id": "men-official-suit",
    "name": "Tailored Charcoal Blazer & Navy Trousers",
    "category": "men",
    "condition": "new",
    "conditionLabel": "Brand new · With tags",
    "brand": "Savile KE",
    "price": 8900,
    "oldPrice": 12500,
    "rating": 4.9,
    "reviews": 27,
    "image": "images/men-official-wear.jpg",
    "sizes": [
      "48 (M)",
      "50 (L)",
      "52 (XL)",
      "54 (XXL)"
    ],
    "badge": "Official wear",
    "specs": [
      "Breathable wool blend",
      "Slim modern drape",
      "2-piece set",
      "5-day easy return"
    ],
    "description": "Sharp official blazer and trouser pairing for interviews, weddings, or office days.",
    "colors": [
      {
        "name": "Classic",
        "hex": "#4A555C",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Oat",
        "hex": "#C9B9A6",
        "inStock": true,
        "filter": "sepia(0.28) brightness(1.08)"
      },
      {
        "name": "Navy",
        "hex": "#243447",
        "inStock": false,
        "filter": "hue-rotate(190deg) saturate(1.1) brightness(0.82)"
      }
    ]
  },
  {
    "id": "men-denim-jacket",
    "name": "Vintage Washed Denim Trucker Jacket",
    "category": "men",
    "condition": "preloved",
    "conditionLabel": "Second-hand · Great",
    "brand": "Pre-loved rack",
    "price": 2200,
    "oldPrice": 5500,
    "rating": 4.8,
    "reviews": 22,
    "image": "images/men-denim-jacket.jpg",
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "badge": "Worn on model",
    "specs": [
      "Heavyweight cotton denim",
      "Freshly washed & steamed",
      "Brass snap buttons",
      "5-day easy return"
    ],
    "description": "Classic medium-wash trucker jacket that softens with every wear.",
    "colors": [
      {
        "name": "Classic",
        "hex": "#4A555C",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Oat",
        "hex": "#C9B9A6",
        "inStock": true,
        "filter": "sepia(0.28) brightness(1.08)"
      },
      {
        "name": "Navy",
        "hex": "#243447",
        "inStock": false,
        "filter": "hue-rotate(190deg) saturate(1.1) brightness(0.82)"
      }
    ]
  },
  {
    "id": "men-boxer-briefs",
    "name": "Breathable Cotton Boxer Briefs (4-Pack)",
    "category": "men",
    "condition": "new",
    "conditionLabel": "Brand new · Strictly new",
    "brand": "CoreFit Men",
    "price": 1800,
    "oldPrice": null,
    "rating": 5.0,
    "reviews": 52,
    "image": "images/men-boxers.jpg",
    "sizes": [
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "badge": "Strictly new",
    "specs": [
      "Never pre-loved",
      "Soft elastic waistband",
      "Factory sealed pack",
      "Unopened 5-day return"
    ],
    "description": "Four-pack everyday cotton boxer briefs in charcoal, navy, olive, and oat.",
    "colors": [
      {
        "name": "Classic",
        "hex": "#4A555C",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Oat",
        "hex": "#C9B9A6",
        "inStock": true,
        "filter": "sepia(0.28) brightness(1.08)"
      },
      {
        "name": "Navy",
        "hex": "#243447",
        "inStock": false,
        "filter": "hue-rotate(190deg) saturate(1.1) brightness(0.82)"
      }
    ]
  },
  {
    "id": "men-pajama-set",
    "name": "Men's Sage Cotton Pajama Set",
    "category": "men",
    "condition": "new",
    "conditionLabel": "Brand new · With tags",
    "brand": "Velvet Rest",
    "price": 2600,
    "oldPrice": 3200,
    "rating": 4.8,
    "reviews": 16,
    "image": "images/men-pajamas.jpg",
    "sizes": [
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "badge": "Nightwear set",
    "specs": [
      "2-piece shirt & pants",
      "Soft brushed cotton",
      "Drawstring waist",
      "5-day easy return"
    ],
    "description": "Relaxed men’s sleepwear set built for cool, comfortable nights.",
    "colors": [
      {
        "name": "Classic",
        "hex": "#4A555C",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Oat",
        "hex": "#C9B9A6",
        "inStock": true,
        "filter": "sepia(0.28) brightness(1.08)"
      },
      {
        "name": "Navy",
        "hex": "#243447",
        "inStock": false,
        "filter": "hue-rotate(190deg) saturate(1.1) brightness(0.82)"
      }
    ]
  },
  {
    "id": "mshoe-oxford",
    "name": "Polished Leather Oxford Shoes — Dark Brown",
    "category": "men-shoes",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "Savile KE",
    "price": 5400,
    "oldPrice": 6900,
    "rating": 4.9,
    "reviews": 29,
    "image": "images/men-oxford-shoes.jpg",
    "sizes": [
      "EU 40",
      "EU 41",
      "EU 42",
      "EU 43",
      "EU 44",
      "EU 45"
    ],
    "badge": "Official shoes",
    "specs": [
      "Genuine leather upper",
      "Cushioned insole",
      "Durable stitched sole",
      "5-day easy return"
    ],
    "description": "Classic brogue-trimmed leather Oxfords built for office and formal events.",
    "colors": [
      {
        "name": "Brown",
        "hex": "#6B442A",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Black",
        "hex": "#232323",
        "inStock": true,
        "filter": "grayscale(0.95) brightness(0.68)"
      },
      {
        "name": "Camel",
        "hex": "#B88B5A",
        "inStock": false,
        "filter": "brightness(1.1) saturate(1.15)"
      }
    ]
  },
  {
    "id": "teen-hoodie-cargo",
    "name": "Teen Oversized Hoodie, Denim & Cargo Set",
    "category": "teens",
    "condition": "new",
    "conditionLabel": "Brand new · With tags",
    "brand": "LoopTeen",
    "price": 3850,
    "oldPrice": 4800,
    "rating": 4.9,
    "reviews": 28,
    "image": "images/teens-streetwear.jpg",
    "sizes": [
      "13–14 Yrs",
      "15–16 Yrs",
      "17–18 Yrs"
    ],
    "badge": "Streetwear trend",
    "specs": [
      "Soft fleece hoodie",
      "Multi-pocket twill cargo",
      "Unisex fit",
      "5-day easy return"
    ],
    "description": "Our most popular teen drop for Nairobi hangouts and campus style.",
    "colors": [
      {
        "name": "Olive",
        "hex": "#5A6351",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Slate",
        "hex": "#5B6C78",
        "inStock": true,
        "filter": "hue-rotate(140deg) saturate(0.7)"
      },
      {
        "name": "Cream",
        "hex": "#DDD2C4",
        "inStock": false,
        "filter": "brightness(1.12) saturate(0.6)"
      }
    ]
  },
  {
    "id": "kids-newborn-onesies",
    "name": "Newborn Onesies, Booties & Cardigan Set (0–12m)",
    "category": "kids",
    "condition": "new",
    "conditionLabel": "Brand new · Gift ready",
    "brand": "LittleLoop",
    "price": 2450,
    "oldPrice": null,
    "rating": 5.0,
    "reviews": 34,
    "image": "images/baby-kids-cosy.jpg",
    "sizes": [
      "0–3M",
      "3–6M",
      "6–9M",
      "9–12M"
    ],
    "badge": "Newborn cozy",
    "specs": [
      "Organic cotton onesies",
      "Soft knit booties & cardigan",
      "Gingham romper",
      "5-day easy return"
    ],
    "description": "Breathable newborn basics soft enough for sensitive baby skin.",
    "colors": [
      {
        "name": "Original",
        "hex": "#C9A35B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Sky Blue",
        "hex": "#7FA3B8",
        "inStock": true,
        "filter": "hue-rotate(155deg) saturate(0.8)"
      },
      {
        "name": "Blush",
        "hex": "#D4A5A5",
        "inStock": false,
        "filter": "hue-rotate(300deg) saturate(0.75)"
      }
    ]
  },
  {
    "id": "kids-sweater-overalls",
    "name": "Mustard Knit Sweater & Denim Overalls",
    "category": "kids",
    "condition": "preloved",
    "conditionLabel": "Second-hand · Like new",
    "brand": "LittleLoop",
    "price": 1650,
    "oldPrice": 4200,
    "rating": 5.0,
    "reviews": 15,
    "image": "images/kids-sweater-overalls.jpg",
    "sizes": [
      "4–5 Yrs",
      "6–7 Yrs",
      "8–9 Yrs"
    ],
    "badge": "Soft & clean",
    "specs": [
      "2-piece outfit set",
      "Adjustable straps",
      "Gentle wash",
      "5-day easy return"
    ],
    "description": "Cozy mustard knit sweater paired with sturdy denim overalls for play days.",
    "colors": [
      {
        "name": "Original",
        "hex": "#C9A35B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Sky Blue",
        "hex": "#7FA3B8",
        "inStock": true,
        "filter": "hue-rotate(155deg) saturate(0.8)"
      },
      {
        "name": "Blush",
        "hex": "#D4A5A5",
        "inStock": false,
        "filter": "hue-rotate(300deg) saturate(0.75)"
      }
    ]
  },
  {
    "id": "kids-fleece-pjs",
    "name": "Kids Striped Cotton Pajama Set (2–12 Yrs)",
    "category": "kids",
    "condition": "new",
    "conditionLabel": "Brand new · With tags",
    "brand": "LittleLoop",
    "price": 1550,
    "oldPrice": null,
    "rating": 4.9,
    "reviews": 20,
    "image": "images/kids-pajamas.jpg",
    "sizes": [
      "2–4 Yrs",
      "5–7 Yrs",
      "8–10 Yrs",
      "11–12 Yrs"
    ],
    "badge": "Nightwear",
    "specs": [
      "Soft waffle-knit cotton",
      "Snug ankle cuffs",
      "Gentle on skin",
      "5-day easy return"
    ],
    "description": "Warm, cozy striped bedtime pajamas for kids up to 12 years.",
    "colors": [
      {
        "name": "Original",
        "hex": "#C9A35B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Sky Blue",
        "hex": "#7FA3B8",
        "inStock": true,
        "filter": "hue-rotate(155deg) saturate(0.8)"
      },
      {
        "name": "Blush",
        "hex": "#D4A5A5",
        "inStock": false,
        "filter": "hue-rotate(300deg) saturate(0.75)"
      }
    ]
  },
  {
    "id": "new-kids-sneakers",
    "name": "Navy & Coral Kids Canvas Sneakers",
    "category": "kids",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "LoopKicks Jr",
    "price": 2650,
    "oldPrice": null,
    "rating": 4.8,
    "reviews": 21,
    "image": "images/new-kids-sneakers.jpg",
    "sizes": [
      "EU 24",
      "EU 26",
      "EU 28",
      "EU 30",
      "EU 32",
      "EU 34"
    ],
    "badge": "Kids · New",
    "specs": [
      "Breathable canvas",
      "Non-slip sole",
      "Easy-clean toe cap",
      "5-day easy return"
    ],
    "description": "Play-ready navy and coral canvas sneakers built for running around.",
    "colors": [
      {
        "name": "Original",
        "hex": "#C9A35B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Sky Blue",
        "hex": "#7FA3B8",
        "inStock": true,
        "filter": "hue-rotate(155deg) saturate(0.8)"
      },
      {
        "name": "Blush",
        "hex": "#D4A5A5",
        "inStock": false,
        "filter": "hue-rotate(300deg) saturate(0.75)"
      }
    ]
  },
  {
    "id": "elec-tv-55",
    "name": "55\" 4K Smart QLED TV — Frameless",
    "category": "electronics-new",
    "condition": "new",
    "conditionLabel": "Brand new · Sealed box",
    "brand": "VisionPlus",
    "price": 54500,
    "oldPrice": 64000,
    "rating": 4.9,
    "reviews": 31,
    "image": "images/appliance-tv.jpg",
    "sizes": [
      "55-inch 4K"
    ],
    "badge": "2-yr warranty",
    "specs": [
      "Google TV built-in",
      "HDR10+ & Dolby Audio",
      "3 HDMI / 2 USB ports",
      "5-day easy return"
    ],
    "description": "Bright frameless 55-inch smart TV ready for Netflix, YouTube, and DSTV.",
    "brands": [
      "VisionPlus",
      "Samsung",
      "LG",
      "Hisense"
    ]
  },
  {
    "id": "elec-fridge-250",
    "name": "250L Double-Door Inverter Fridge",
    "category": "electronics-new",
    "condition": "new",
    "conditionLabel": "Brand new · Sealed box",
    "brand": "Samsung Home",
    "price": 58900,
    "oldPrice": 68500,
    "rating": 4.9,
    "reviews": 23,
    "image": "images/appliance-fridge.jpg",
    "sizes": [
      "250L Stainless Steel"
    ],
    "badge": "Energy saving",
    "specs": [
      "Low-noise inverter",
      "Frost-free cooling",
      "2-year warranty",
      "5-day easy return"
    ],
    "description": "Spacious brushed stainless steel family fridge tuned for low power bills.",
    "brands": [
      "Samsung",
      "LG",
      "Ramtons",
      "Von Hotpoint"
    ]
  },
  {
    "id": "elec-microwave-25",
    "name": "25L Digital Solo Microwave — Matte Black",
    "category": "electronics-new",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "LG Home",
    "price": 13800,
    "oldPrice": 16500,
    "rating": 4.8,
    "reviews": 29,
    "image": "images/appliance-microwave.jpg",
    "sizes": [
      "25L Black"
    ],
    "badge": "Quick reheat",
    "specs": [
      "Even wave heating",
      "Child safety lock",
      "12-month warranty",
      "5-day easy return"
    ],
    "description": "Sleek matte black digital microwave with easy dial and preset menus.",
    "brands": [
      "LG",
      "Ramtons",
      "Von Hotpoint",
      "Mika"
    ]
  },
  {
    "id": "elec-dispenser",
    "name": "Hot & Cold Standing Water Dispenser",
    "category": "electronics-new",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "Ramtons",
    "price": 17900,
    "oldPrice": null,
    "rating": 4.8,
    "reviews": 27,
    "image": "images/appliance-dispenser.jpg",
    "sizes": [
      "Floor Standing · Black"
    ],
    "badge": "Bottom cabinet",
    "specs": [
      "Hot, cold & normal taps",
      "Energy-saving switches",
      "Child-lock hot tap",
      "5-day easy return"
    ],
    "description": "Clean black and brushed steel dispenser with storage cabinet underneath.",
    "brands": [
      "Ramtons",
      "Mika",
      "Von Hotpoint"
    ]
  },
  {
    "id": "elec-soundbar",
    "name": "2.1ch Bluetooth Soundbar + Subwoofer",
    "category": "electronics-new",
    "condition": "new",
    "conditionLabel": "Brand new · Sealed",
    "brand": "Sony Audio",
    "price": 19500,
    "oldPrice": 24000,
    "rating": 4.9,
    "reviews": 18,
    "image": "images/appliance-soundbar.jpg",
    "sizes": [
      "320W Wireless Sub"
    ],
    "badge": "Deep bass",
    "specs": [
      "HDMI ARC & Optical",
      "Bluetooth 5.3 streaming",
      "Wireless subwoofer",
      "5-day easy return"
    ],
    "description": "Cinema-warm sound for movie nights and weekend music.",
    "brands": [
      "Sony",
      "JBL",
      "Samsung",
      "LG"
    ]
  },
  {
    "id": "elec-blender-new",
    "name": "1000W Heavy-Duty Glass Blender",
    "category": "electronics-new",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "Von Hotpoint",
    "price": 6850,
    "oldPrice": 8200,
    "rating": 4.9,
    "reviews": 36,
    "image": "images/appliance-blender.jpg",
    "sizes": [
      "1.75L Glass Jar"
    ],
    "badge": "Ice crusher",
    "specs": [
      "6 stainless blades",
      "5 speed settings + pulse",
      "Thick glass jar",
      "5-day easy return"
    ],
    "description": "Strong enough for smoothies, nuts, spices, and icy blends.",
    "brands": [
      "Von Hotpoint",
      "Philips",
      "Ramtons"
    ]
  },
  {
    "id": "elec-airfryer",
    "name": "Digital Air Fryer 6L — Oil-Free",
    "category": "electronics-new",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "Mika Home",
    "price": 9900,
    "oldPrice": 12200,
    "rating": 4.9,
    "reviews": 40,
    "image": "images/appliance-airfryer.jpg",
    "sizes": [
      "6L Family Size"
    ],
    "badge": "Kitchen favorite",
    "specs": [
      "Non-stick dishwasher basket",
      "8 smart presets",
      "12-month warranty",
      "5-day easy return"
    ],
    "description": "Crispy fries, wings, and roasted veggies with a fraction of the oil.",
    "brands": [
      "Mika",
      "Philips",
      "Von Hotpoint"
    ]
  },
  {
    "id": "new-watch-earbuds",
    "name": "Pulse Pro Smartwatch & Wireless Earbuds",
    "category": "electronics-new",
    "condition": "new",
    "conditionLabel": "Brand new · Sealed",
    "brand": "NovaTech",
    "price": 9500,
    "oldPrice": 12500,
    "rating": 4.7,
    "reviews": 29,
    "image": "images/new-watch-earbuds.jpg",
    "sizes": [
      "Matte Black Set"
    ],
    "badge": "1-yr warranty",
    "specs": [
      "Heart rate & step tracking",
      "Bluetooth 5.3 earbuds",
      "7-day watch battery",
      "5-day easy return"
    ],
    "description": "Sealed matte black smartwatch and wireless earbuds combo."
  },
  {
    "id": "used-laptop-bundle",
    "name": "Silver Ultrabook & Wireless Headphones",
    "category": "electronics-used",
    "condition": "preloved",
    "conditionLabel": "Second-hand · Mint",
    "brand": "Tested Tech",
    "price": 46500,
    "oldPrice": 72000,
    "rating": 4.7,
    "reviews": 18,
    "image": "images/used-laptop-headphones.jpg",
    "sizes": [
      "13\" / 16GB / 512GB SSD"
    ],
    "badge": "Work & study ready",
    "specs": [
      "Cleaned & benchmarked",
      "Wireless ANC headphones included",
      "Charger included",
      "5-day easy return"
    ],
    "description": "Great everyday laptop paired with noise-canceling matte black headphones.",
    "brands": [
      "HP",
      "Dell",
      "Lenovo"
    ]
  },
  {
    "id": "bed-egyptian-sheets",
    "name": "400TC Cotton Bedsheets, Sage Duvet & Throw",
    "category": "beddings",
    "condition": "new",
    "conditionLabel": "Brand new · Sealed",
    "brand": "CalmHome",
    "price": 5400,
    "oldPrice": 6900,
    "rating": 5.0,
    "reviews": 37,
    "image": "images/beddings-set.jpg",
    "sizes": [
      "4×6",
      "5×6 Queen",
      "6×6 King"
    ],
    "badge": "Complete bedding set",
    "specs": [
      "Ivory cotton sheets & pillows",
      "Sage reversible duvet cover",
      "Woven throw blanket",
      "5-day easy return"
    ],
    "description": "Hotel-soft bedding bundle designed for calm, restful nights.",
    "colors": [
      {
        "name": "Shown",
        "hex": "#9BA896",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Oat",
        "hex": "#D4C5B4",
        "inStock": true,
        "filter": "sepia(0.35) brightness(1.04)"
      },
      {
        "name": "Dusty Rose",
        "hex": "#C09896",
        "inStock": false,
        "filter": "hue-rotate(295deg) saturate(0.85)"
      }
    ]
  },
  {
    "id": "new-makeup-kit",
    "name": "Velvet Glow Makeup Essentials Kit",
    "category": "makeup-new",
    "condition": "new",
    "conditionLabel": "Brand new · Sealed",
    "brand": "Zuri Beauty",
    "price": 3400,
    "oldPrice": null,
    "rating": 4.9,
    "reviews": 44,
    "image": "images/new-makeup-kit.jpg",
    "sizes": [
      "Warm Neutral",
      "Deep Caramel",
      "Rich Espresso"
    ],
    "badge": "Sealed new",
    "specs": [
      "2 matte lipsticks",
      "Satin glass foundation",
      "6-shade neutral palette",
      "5-day sealed return"
    ],
    "description": "Curated shades for warm and melanin-rich skin tones.",
    "colors": [
      {
        "name": "Shown Shade",
        "hex": "#C88D7F",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Honey",
        "hex": "#C99B62",
        "inStock": true,
        "filter": "sepia(0.22) saturate(1.12)"
      }
    ]
  },
  {
    "id": "beauty-bob-wig",
    "name": "100% Human Hair Lace Front Bob Wig (12\")",
    "category": "makeup-new",
    "condition": "new",
    "conditionLabel": "Brand new · Strictly new",
    "brand": "Crown KE",
    "price": 11500,
    "oldPrice": 14800,
    "rating": 4.9,
    "reviews": 31,
    "image": "images/women-bob-wig.jpg",
    "sizes": [
      "10\"",
      "12\"",
      "14\""
    ],
    "badge": "Strictly new",
    "specs": [
      "HD transparent lace",
      "180% natural density",
      "Glueless elastic band",
      "Unopened 5-day return"
    ],
    "description": "Sleek, soft, tangle-free bob wig sold strictly brand new.",
    "colors": [
      {
        "name": "Shown Shade",
        "hex": "#C88D7F",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Honey",
        "hex": "#C99B62",
        "inStock": true,
        "filter": "sepia(0.22) saturate(1.12)"
      }
    ]
  },
  {
    "id": "women-winter-puffer",
    "name": "Quilted Winter Puffer Jacket & Turtleneck",
    "category": "women",
    "condition": "new",
    "conditionLabel": "Brand new · Winter",
    "brand": "NorthLoop",
    "price": 4200,
    "oldPrice": 5600,
    "rating": 4.9,
    "reviews": 24,
    "image": "images/women-winter-puffer.jpg",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "badge": "Winter warm",
    "specs": [
      "Warm insulated fill",
      "High wind-blocking collar",
      "Zip pockets",
      "5-day easy return"
    ],
    "description": "Cozy cream puffer jacket made for chilly Nairobi mornings and upcountry trips.",
    "colors": [
      {
        "name": "Original",
        "hex": "#B86B4B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Soft Sage",
        "hex": "#6D8B74",
        "inStock": true,
        "filter": "hue-rotate(85deg) saturate(0.75)"
      },
      {
        "name": "Charcoal",
        "hex": "#353230",
        "inStock": false,
        "filter": "grayscale(0.95) brightness(0.75)"
      }
    ]
  },
  {
    "id": "women-summer-sundress",
    "name": "Floral Linen Summer Sundress",
    "category": "women",
    "condition": "new",
    "conditionLabel": "Brand new · Summer",
    "brand": "Coastline Studio",
    "price": 2850,
    "oldPrice": 3600,
    "rating": 4.9,
    "reviews": 31,
    "image": "images/women-summer-sundress.jpg",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "badge": "Summer breeze",
    "specs": [
      "Light linen-cotton",
      "Tie shoulder straps",
      "Button-down front",
      "5-day easy return"
    ],
    "description": "Easy sunny-day sundress photographed in a Nairobi garden courtyard.",
    "colors": [
      {
        "name": "Original",
        "hex": "#B86B4B",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Soft Sage",
        "hex": "#6D8B74",
        "inStock": true,
        "filter": "hue-rotate(85deg) saturate(0.75)"
      },
      {
        "name": "Charcoal",
        "hex": "#353230",
        "inStock": false,
        "filter": "grayscale(0.95) brightness(0.75)"
      }
    ]
  },
  {
    "id": "wig-honey-blonde",
    "name": "20\" Honey Blonde Body Wave Wig",
    "category": "makeup-new",
    "condition": "new",
    "conditionLabel": "Brand new · Strictly new",
    "brand": "Crown KE",
    "price": 16500,
    "oldPrice": 21500,
    "rating": 4.9,
    "reviews": 27,
    "image": "images/wig-honey-blonde.jpg",
    "sizes": [
      "18\"",
      "20\"",
      "22\""
    ],
    "badge": "Strictly new",
    "specs": [
      "100% virgin human hair",
      "HD transparent lace",
      "Glueless elastic band",
      "Unopened 5-day return"
    ],
    "description": "Soft, bouncy honey blonde waves sold strictly brand new and sealed.",
    "colors": [
      {
        "name": "Shown Shade",
        "hex": "#C88D7F",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Honey",
        "hex": "#C99B62",
        "inStock": true,
        "filter": "sepia(0.22) saturate(1.12)"
      }
    ]
  },
  {
    "id": "wig-burgundy-wave",
    "name": "24\" Deep Burgundy Wave Lace Front Wig",
    "category": "makeup-new",
    "condition": "new",
    "conditionLabel": "Brand new · Strictly new",
    "brand": "Crown KE",
    "price": 18200,
    "oldPrice": 23500,
    "rating": 5.0,
    "reviews": 19,
    "image": "images/wig-burgundy-wave.jpg",
    "sizes": [
      "20\"",
      "22\"",
      "24\""
    ],
    "badge": "Strictly new",
    "specs": [
      "Rich wine burgundy shade",
      "180% full density",
      "Heat-styling safe",
      "Unopened 5-day return"
    ],
    "description": "Statement long burgundy deep-wave wig perfect for the holiday season.",
    "colors": [
      {
        "name": "Shown Shade",
        "hex": "#C88D7F",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Honey",
        "hex": "#C99B62",
        "inStock": true,
        "filter": "sepia(0.22) saturate(1.12)"
      }
    ]
  },
  {
    "id": "wshoe-wedge-heels",
    "name": "Braided Cork Wedge Heels — Cream",
    "category": "women-shoes",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "HeelHouse",
    "price": 3100,
    "oldPrice": 3950,
    "rating": 4.8,
    "reviews": 17,
    "image": "images/women-wedge-heels.jpg",
    "sizes": [
      "EU 36",
      "EU 37",
      "EU 38",
      "EU 39",
      "EU 40",
      "EU 41"
    ],
    "badge": "Summer wedge",
    "specs": [
      "Lightweight cork sole",
      "Braided cross straps",
      "Ankle buckle fit",
      "5-day easy return"
    ],
    "description": "Comfortable summer wedges that pair effortlessly with sundresses and skirts.",
    "colors": [
      {
        "name": "Classic",
        "hex": "#C9A88C",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Espresso",
        "hex": "#4E3829",
        "inStock": true,
        "filter": "brightness(0.72) contrast(1.08)"
      },
      {
        "name": "Burgundy",
        "hex": "#7A2E3A",
        "inStock": false,
        "filter": "hue-rotate(310deg) saturate(1.25) brightness(0.86)"
      }
    ]
  },
  {
    "id": "mshoe-suede-loafers",
    "name": "Tan Suede Penny Loafers",
    "category": "men-shoes",
    "condition": "new",
    "conditionLabel": "Brand new · Boxed",
    "brand": "Savile KE",
    "price": 4650,
    "oldPrice": 5900,
    "rating": 4.9,
    "reviews": 23,
    "image": "images/men-suede-loafers.jpg",
    "sizes": [
      "EU 40",
      "EU 41",
      "EU 42",
      "EU 43",
      "EU 44",
      "EU 45"
    ],
    "badge": "Smart casual",
    "specs": [
      "Soft brushed suede",
      "Cushioned leather lining",
      "Slip-on comfort",
      "5-day easy return"
    ],
    "description": "Versatile tan suede loafers ideal for chinos, Fridays, and holiday dinners.",
    "colors": [
      {
        "name": "Brown",
        "hex": "#6B442A",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Black",
        "hex": "#232323",
        "inStock": true,
        "filter": "grayscale(0.95) brightness(0.68)"
      },
      {
        "name": "Camel",
        "hex": "#B88B5A",
        "inStock": false,
        "filter": "brightness(1.1) saturate(1.15)"
      }
    ]
  },
  {
    "id": "bed-terracotta-sheets",
    "name": "Terracotta Cotton Bedsheets & Waffle Throw",
    "category": "beddings",
    "condition": "new",
    "conditionLabel": "Brand new · Sealed",
    "brand": "CalmHome",
    "price": 4950,
    "oldPrice": 6400,
    "rating": 4.9,
    "reviews": 28,
    "image": "images/beddings-terracotta.jpg",
    "sizes": [
      "4×6",
      "5×6 Queen",
      "6×6 King"
    ],
    "badge": "Holiday cozy",
    "specs": [
      "400TC breathable cotton",
      "Matching pillowcases",
      "Ivory waffle throw",
      "5-day easy return"
    ],
    "description": "Warm terracotta rust cotton bedding set that transforms any bedroom.",
    "colors": [
      {
        "name": "Shown",
        "hex": "#9BA896",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Oat",
        "hex": "#D4C5B4",
        "inStock": true,
        "filter": "sepia(0.35) brightness(1.04)"
      },
      {
        "name": "Dusty Rose",
        "hex": "#C09896",
        "inStock": false,
        "filter": "hue-rotate(295deg) saturate(0.85)"
      }
    ]
  },
  {
    "id": "makeup-glam-bundle",
    "name": "Holiday Lip Gloss, Setting Spray & Blush Set",
    "category": "makeup-new",
    "condition": "new",
    "conditionLabel": "Brand new · Sealed",
    "brand": "Zuri Beauty",
    "price": 3900,
    "oldPrice": 5200,
    "rating": 5.0,
    "reviews": 36,
    "image": "images/makeup-glam-bundle.jpg",
    "sizes": [
      "Rose Nude Set",
      "Warm Berry Set"
    ],
    "badge": "Gift ready",
    "specs": [
      "4 high-shine lip glosses",
      "Hydrating setting spray",
      "Rosy blush & 4 brushes",
      "5-day sealed return"
    ],
    "description": "Everything needed for glowing holiday glam in one sealed gift set.",
    "colors": [
      {
        "name": "Shown Shade",
        "hex": "#C88D7F",
        "inStock": true,
        "filter": ""
      },
      {
        "name": "Warm Honey",
        "hex": "#C99B62",
        "inStock": true,
        "filter": "sepia(0.22) saturate(1.12)"
      }
    ]
  }
];

const DEFAULT_REVIEWS = [
  { id: 'rv-1', name: 'Faith Njeri', product: 'iPhone 14 Pro 256GB — Deep Purple', rating: 5, text: 'Battery came at 93% and honestly looked untouched. Paid via M-Pesa and got free delivery in Kilimani that afternoon.', date: '2 days ago', verified: true },
  { id: 'rv-2', name: 'Kevin Otieno', product: 'Terra & White Leather Court Sneakers', rating: 5, text: 'Seeing the sneakers worn on real feet helped a lot. EU 42 fit right away.', date: '5 days ago', verified: true },
  { id: 'rv-3', name: 'Mercy Kamau', product: 'Mustard Knit Sweater & Denim Overalls', rating: 4, text: 'Everything smelled freshly washed and soft. Good to know there is a 5-day return window too.', date: '1 week ago', verified: true },
  { id: 'rv-4', name: 'David Kiprop', product: 'Samsung Galaxy S23 Ultra 256GB', rating: 5, text: 'I appreciate that refurbished phones are strictly Samsung and iPhone. S Pen works great.', date: '2 weeks ago', verified: true }
];

const DEFAULT_ORDERS = {
  'SL-2026-1042': { id: 'SL-2026-1042', customer: 'Faith Njeri', destination: 'Kilimani, Nairobi', fee: 0, total: 92500, payment: 'M-Pesa Express', step: 2, eta: 'Arriving today by 5:00 PM' },
  'SL-2026-2088': { id: 'SL-2026-2088', customer: 'Mercy Kamau', destination: 'Nakuru Town', fee: 350, total: 5150, payment: 'Debit Card', step: 3, eta: 'Delivered — 5-day return active' }
};

const state = {
  condition: 'all',
  category: 'all',
  search: '',
  sort: 'featured',
  visibleCount: 12,
  activeColorIdx: {},
  activeBrandIdx: {},
  snowOn: false,
  region: 'nairobi',
  paymentMethod: 'mpesa',
  promoApplied: false,
  cart: [],
  wishlist: [],
  userListings: [],
  orders: { ...DEFAULT_ORDERS },
  reviews: [...DEFAULT_REVIEWS],
  draftRating: 5,
  lastOrderId: null,
  sellPhotoDataUrl: '',
  chatOpen: false,
  chatMessages: [
    { role: 'bot', html: "Hey! Need a hand finding something, checking a size, tracking an order, or confirming our 5-day return window? Just ask below." }
  ]
};

try {
  const saved = JSON.parse(localStorage.getItem('sokoloop_human_v4') || 'null');
  if (saved) {
    if (Array.isArray(saved.cart)) state.cart = saved.cart;
    if (Array.isArray(saved.wishlist)) state.wishlist = saved.wishlist;
    if (Array.isArray(saved.userListings)) state.userListings = saved.userListings;
    if (saved.orders && typeof saved.orders === 'object') state.orders = { ...DEFAULT_ORDERS, ...saved.orders };
    if (Array.isArray(saved.reviews) && saved.reviews.length) state.reviews = saved.reviews;
    if (saved.region) state.region = saved.region;
  }
} catch (_) {}

function persist() {
  try {
    localStorage.setItem('sokoloop_human_v4', JSON.stringify({
      cart: state.cart,
      wishlist: state.wishlist,
      userListings: state.userListings,
      orders: state.orders,
      reviews: state.reviews,
      region: state.region
    }));
  } catch (_) {}
}

// ---------- Smooth Eye-Friendly Scroll Palette Switcher ----------
function initScrollPalettes() {
  const sections = document.querySelectorAll('.mood-section');
  const indicator = document.getElementById('moodIndicator');
  const label = document.getElementById('moodLabel');
  const lockIcon = document.getElementById('moodLockIcon');
  if (!sections.length) return;

  const moodLabels = {
    linen: 'Warm Linen',
    sage: 'Soft Sage',
    clay: 'Muted Clay',
    mist: 'Misty Slate',
    oat: 'Warm Oat'
  };

  let lockedMood = null;
  try {
    const stored = localStorage.getItem('sokoloop_mood_lock');
    if (stored && moodLabels[stored]) {
      lockedMood = stored;
      document.body.setAttribute('data-mood', lockedMood);
      if (label) label.textContent = moodLabels[lockedMood];
      if (lockIcon) lockIcon.textContent = 'Locked';
    }
  } catch (_) {}

  if (indicator) {
    indicator.addEventListener('click', () => {
      if (lockedMood) {
        lockedMood = null;
        try { localStorage.removeItem('sokoloop_mood_lock'); } catch (_) {}
        if (lockIcon) lockIcon.textContent = 'Auto';
        showToast('Scroll colors turned back on.');
      } else {
        lockedMood = document.body.getAttribute('data-mood') || 'linen';
        try { localStorage.setItem('sokoloop_mood_lock', lockedMood); } catch (_) {}
        if (lockIcon) lockIcon.textContent = 'Locked';
        showToast(`Locked to ${moodLabels[lockedMood] || 'this palette'}. Tap again to resume.`);
      }
    });
  }

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    if (lockedMood) return;
    const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    if (!visible.length) return;
    const sec = visible[0].target;
    const mood = sec.dataset.mood;
    if (mood) {
      document.body.setAttribute('data-mood', mood);
      if (label && sec.dataset.moodLabel) label.textContent = sec.dataset.moodLabel;
    }
  }, { rootMargin: '-28% 0px -42% 0px', threshold: [0.05, 0.25, 0.5] });

  sections.forEach(s => observer.observe(s));
}

function allProducts() {
  return [...state.userListings, ...DEFAULT_PRODUCTS];
}

function formatKSh(num) {
  return 'KSh ' + Number(num || 0).toLocaleString('en-KE');
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'themed-ink-bg text-xs font-medium px-4 py-2.5 rounded-full shadow-lg fade-up pointer-events-auto';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s ease'; setTimeout(() => el.remove(), 250); }, 2500);
}

function getZone(id) {
  return DELIVERY_ZONES.find(z => z.id === id) || DELIVERY_ZONES[0];
}

function calcTotals() {
  const prods = allProducts();
  const subtotal = state.cart.reduce((sum, item) => {
    const p = prods.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
  const zone = getZone(state.region);
  const delivery = state.cart.length === 0 ? 0 : zone.fee;
  const total = Math.max(0, subtotal - discount + delivery);
  const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  return { subtotal, discount, delivery, total, itemCount, zone };
}

function whatsappProductUrl(p) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi SokoLoop! I'm interested in ${p.name} (${formatKSh(p.price)}). Is it still available?`)}`;
}

function starsMarkup(rating, size = 'w-3.5 h-3.5') {
  const full = Math.round(rating);
  let out = '';
  for (let i = 1; i <= 5; i++) {
    out += `<svg class="${size} ${i <= full ? 'fill-[#C8943E] text-[#C8943E]' : 'text-[#DDD6CE]'}" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  }
  return out;
}

function renderCategoryChips() {
  document.getElementById('categoryChips').innerHTML = CATEGORIES.map(cat => {
    const active = state.category === cat.id;
    return `<button type="button" data-cat="${cat.id}" class="cat-btn shrink-0 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
      active ? 'themed-accent-bg border-transparent' : 'bg-white themed-border themed-muted hover:opacity-80'
    }">${escapeHtml(cat.label)}</button>`;
  }).join('');
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = allProducts().filter(p => {
    if (state.condition !== 'all' && p.condition !== state.condition) return false;
    if (state.category !== 'all' && p.category !== state.category) return false;
    if (q) {
      const hay = `${p.name} ${p.brand} ${p.category} ${p.conditionLabel} ${p.description} ${p.badge}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (state.sort === 'rating-desc') list.sort((a, b) => b.rating - a.rating);
  return list;
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('emptyCatalog');
  document.getElementById('refurbNotice').classList.toggle('hidden', !(state.category === 'refurbished-phones' || state.condition === 'refurbished'));
  const hygieneEl = document.getElementById('hygieneNotice');
  if (hygieneEl) {
    const showHygiene = ['women', 'men', 'teens', 'makeup-new'].includes(state.category) || /bikini|under|bra|boxer|wig|swim/i.test(state.search);
    hygieneEl.classList.toggle('hidden', !showHygiene);
  }
  const items = getFilteredProducts();
  const visibleItems = items.slice(0, state.visibleCount || 12);
  document.getElementById('resultsCount').textContent = `${items.length} ${items.length === 1 ? 'item' : 'items'}`;
  const loadWrap = document.getElementById('loadMoreWrap');
  const loadMeta = document.getElementById('loadMoreMeta');
  if (loadWrap && loadMeta) {
    if (items.length > visibleItems.length) {
      loadWrap.classList.remove('hidden');
      loadMeta.textContent = `Showing ${visibleItems.length} of ${items.length} finds`;
    } else {
      loadWrap.classList.add('hidden');
    }
  }

  if (!items.length) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  grid.innerHTML = visibleItems.map(p => {
    const wished = state.wishlist.includes(p.id);
    const colors = Array.isArray(p.colors) && p.colors.length ? p.colors : null;
    const cIdx = colors ? (state.activeColorIdx[p.id] || 0) % colors.length : 0;
    const activeColor = colors ? colors[cIdx] : null;
    const isSoldOut = activeColor ? !activeColor.inStock : false;
    const filterStyle = activeColor && activeColor.filter ? `style="filter: ${activeColor.filter};"` : '';
    const pctOff = p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

    const brands = Array.isArray(p.brands) && p.brands.length ? p.brands : null;
    const bIdx = brands ? (state.activeBrandIdx[p.id] || 0) % brands.length : 0;
    const displayBrand = brands ? brands[bIdx] : p.brand;

    const imgTag = p.image
      ? `<img src="${p.image}" alt="${escapeHtml(p.name)}" ${filterStyle} class="w-full h-full object-cover img-portrait img-zoom transition-all duration-300 ${isSoldOut ? 'opacity-70' : ''}" />`
      : `<div class="w-full h-full flex items-center justify-center themed-soft themed-muted text-sm px-4 text-center">${escapeHtml(p.name)}</div>`;

    const slideControls = colors ? `
          <button type="button" data-slide-prev="${p.id}" aria-label="Previous color" class="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/85 flex items-center justify-center text-[#2C2825] shadow-sm hover:bg-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">&lsaquo;</button>
          <button type="button" data-slide-next="${p.id}" aria-label="Next color" class="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/85 flex items-center justify-center text-[#2C2825] shadow-sm hover:bg-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">&rsaquo;</button>` : '';

    const swatchesHtml = colors ? `
          <div class="mt-2.5 flex items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              ${colors.map((c, idx) => `<button type="button" data-color-pick="${p.id}:${idx}" title="${escapeHtml(c.name)}${c.inStock ? '' : ' (Sold out)'}" class="swatch-dot w-4 h-4 rounded-full border ${idx === cIdx ? 'ring-2 ring-offset-1 ring-[#2C2825]' : 'border-black/15'} ${c.inStock ? '' : 'sold-out opacity-60'}" style="background-color:${c.hex}"></button>`).join('')}
            </div>
            <span class="text-[11px] font-medium ${isSoldOut ? 'text-red-700' : 'themed-muted'}">${escapeHtml(activeColor.name)}${isSoldOut ? ' &middot; Sold out' : ''}</span>
          </div>` : '';

    const brandsHtml = brands ? `
          <div class="mt-2.5 flex flex-wrap gap-1.5">
            ${brands.map((br, idx) => `<button type="button" data-brand-pick="${p.id}:${idx}" class="px-2 py-0.5 rounded-full text-[10px] font-medium border ${idx === bIdx ? 'themed-ink-bg border-transparent' : 'bg-white themed-border themed-muted hover:opacity-80'}">${escapeHtml(br)}</button>`).join('')}
          </div>` : '';

    return `
      <article class="group themed-card rounded-3xl border overflow-hidden flex flex-col">
        <div class="relative aspect-[4/3] themed-soft overflow-hidden cursor-pointer" data-quickview="${p.id}">
          ${imgTag}
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 text-[11px] font-medium text-[#2C2825] shadow-sm">${escapeHtml(p.conditionLabel)}</span>
          ${pctOff > 0 ? `<span class="absolute bottom-3 left-3 px-2 py-0.5 rounded-full bg-[#8B3A2E] text-white text-[10px] font-semibold shadow-sm">-${pctOff}%</span>` : ''}
          ${isSoldOut ? `<span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#2C2825]/90 text-white text-[10px] font-semibold">Sold out</span>` : ''}
          ${slideControls}
          <button type="button" data-wish="${p.id}" aria-label="Save item" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/92 flex items-center justify-center shadow-sm">
            <i data-lucide="heart" class="w-4 h-4 ${wished ? 'fill-[#B86B4B] text-[#B86B4B]' : 'text-[#6E655E]'}"></i>
          </button>
        </div>
        <div class="p-5 flex flex-col flex-1">
          <div class="flex items-center justify-between text-xs themed-muted mb-1">
            <span>${escapeHtml(displayBrand)}</span>
            <span>&#9733; ${p.rating.toFixed(1)} (${p.reviews})</span>
          </div>
          <h3 class="font-display text-lg font-medium leading-snug cursor-pointer hover:opacity-75" data-quickview="${p.id}">${escapeHtml(p.name)}</h3>
          ${swatchesHtml}
          ${brandsHtml}
          <div class="mt-3 flex items-baseline gap-2">
            <span class="text-lg font-bold">${formatKSh(p.price)}</span>
            ${p.oldPrice ? `<span class="text-xs themed-muted line-through">${formatKSh(p.oldPrice)}</span>` : ''}
          </div>
          <div class="text-[11px] themed-muted mt-1">Free in Nairobi &bull; 5-day returns</div>
          <div class="mt-4 pt-4 border-t themed-border flex items-center gap-2 mt-auto">
            <a href="${whatsappProductUrl(p)}" target="_blank" rel="noopener noreferrer" aria-label="Ask on WhatsApp" class="w-9 h-9 rounded-full themed-soft flex items-center justify-center shrink-0 hover:opacity-80">
              <i data-lucide="message-circle" class="w-4 h-4"></i>
            </a>
            <button type="button" data-quickview="${p.id}" class="px-3.5 py-2 rounded-full border themed-border text-xs font-medium hover:opacity-75">Details</button>
            <button type="button" ${isSoldOut ? 'disabled' : `data-add="${p.id}"`} class="flex-1 py-2 rounded-full text-xs font-semibold ${isSoldOut ? 'bg-[#E6DED4] text-[#6E655E] cursor-not-allowed' : 'themed-ink-bg hover:opacity-90'}">${isSoldOut ? 'Sold out' : 'Add to basket'}</button>
          </div>
        </div>
      </article>`;
  }).join('');
  lucide.createIcons();
}

function renderRegionSelects() {
  const optionsHtml = DELIVERY_ZONES.map(z => `<option value="${z.id}" ${state.region === z.id ? 'selected' : ''}>${escapeHtml(z.name)} — ${z.fee === 0 ? 'KSh 0' : formatKSh(z.fee)}</option>`).join('');
  document.getElementById('cartRegion').innerHTML = optionsHtml;
  document.getElementById('chkRegion').innerHTML = optionsHtml;
}

function renderBadges() {
  const { itemCount } = calcTotals();
  document.getElementById('cartBadge').textContent = itemCount;
  document.getElementById('cartDrawerCount').textContent = itemCount;
  const wBadge = document.getElementById('wishlistBadge');
  wBadge.textContent = state.wishlist.length;
  wBadge.classList.toggle('hidden', state.wishlist.length === 0);
}

function renderCart() {
  renderBadges();
  const prods = allProducts();
  const wrap = document.getElementById('cartItems');
  const { subtotal, discount, delivery, total, zone } = calcTotals();

  if (!state.cart.length) {
    wrap.innerHTML = `<div class="h-full flex flex-col items-center justify-center text-center py-12 themed-muted text-sm">Your basket is empty right now.</div>`;
  } else {
    wrap.innerHTML = state.cart.map((item, idx) => {
      const p = prods.find(x => x.id === item.id);
      if (!p) return '';
      return `
        <div class="flex gap-3 themed-soft rounded-2xl p-3 border">
          ${p.image ? `<img src="${p.image}" alt="${escapeHtml(p.name)}" class="w-16 h-16 rounded-xl object-cover shrink-0" />` : `<div class="w-16 h-16 rounded-xl bg-white shrink-0"></div>`}
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div class="font-semibold text-xs sm:text-sm truncate">${escapeHtml(p.name)}</div>
              <button type="button" data-remove="${idx}" class="themed-muted shrink-0"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
            <div class="text-[11px] themed-muted">${escapeHtml(item.size)}</div>
            <div class="flex items-center justify-between mt-2">
              <div class="inline-flex items-center gap-2 bg-white border themed-border rounded-full px-2 py-0.5 text-xs">
                <button type="button" data-qty-dec="${idx}" class="font-bold">-</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-inc="${idx}" class="font-bold">+</button>
              </div>
              <span class="font-semibold text-sm">${formatKSh(p.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  document.getElementById('cartSubtotal').textContent = formatKSh(subtotal);
  document.getElementById('cartDiscountRow').classList.toggle('hidden', discount === 0);
  document.getElementById('cartDiscount').textContent = '- ' + formatKSh(discount);
  document.getElementById('cartDeliveryFee').textContent = state.cart.length === 0 ? 'KSh 0' : (delivery === 0 ? 'FREE' : formatKSh(delivery));
  document.getElementById('cartTotal').textContent = formatKSh(total);
  document.getElementById('proceedCheckoutBtn').disabled = state.cart.length === 0;

  const waLines = state.cart.map(i => {
    const p = prods.find(x => x.id === i.id);
    return p ? `- ${p.name} (${i.size}) x${i.qty}` : '';
  }).filter(Boolean).join('\n');
  document.getElementById('cartWhatsAppBtn').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waLines ? `Hi SokoLoop! I'd like to order:\n${waLines}\nDelivery: ${zone.name}\nTotal: ${formatKSh(total)}` : 'Hi SokoLoop!')}`;
  lucide.createIcons();
}

function renderWishlist() {
  const prods = allProducts();
  const wrap = document.getElementById('wishlistItems');
  if (!state.wishlist.length) {
    wrap.innerHTML = `<div class="text-center py-12 text-sm themed-muted">Nothing saved yet. Tap the heart on anything you like.</div>`;
    return;
  }
  wrap.innerHTML = state.wishlist.map(id => {
    const p = prods.find(x => x.id === id);
    if (!p) return '';
    return `
      <div class="flex gap-3 items-center themed-soft rounded-2xl p-3 border">
        ${p.image ? `<img src="${p.image}" alt="${escapeHtml(p.name)}" class="w-14 h-14 rounded-xl object-cover shrink-0" />` : `<div class="w-14 h-14 rounded-xl bg-white shrink-0"></div>`}
        <div class="flex-1 min-w-0">
          <div class="font-semibold text-sm truncate">${escapeHtml(p.name)}</div>
          <div class="text-xs themed-muted">${formatKSh(p.price)}</div>
          <div class="flex gap-2 mt-2">
            <button type="button" data-add="${p.id}" class="px-3 py-1 rounded-full themed-ink-bg text-[11px] font-semibold">Add to basket</button>
            <button type="button" data-wish="${p.id}" class="px-3 py-1 rounded-full bg-white border themed-border text-[11px]">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderQuickView(productId) {
  const p = allProducts().find(x => x.id === productId);
  if (!p) return;
  const modal = document.getElementById('productModal');
  const wished = state.wishlist.includes(p.id);
  document.getElementById('productModalContent').innerHTML = `
    <div class="grid md:grid-cols-2">
      <div class="themed-soft aspect-[4/3] md:aspect-auto md:min-h-[420px]">
        ${p.image ? `<img src="${p.image}" alt="${escapeHtml(p.name)}" class="w-full h-full object-cover img-portrait md:rounded-l-3xl" />` : `<div class="w-full h-full flex items-center justify-center p-6 themed-muted">${escapeHtml(p.name)}</div>`}
      </div>
      <div class="p-6 sm:p-8 flex flex-col">
        <div class="text-xs themed-muted mb-1">${escapeHtml(p.conditionLabel)} &bull; ${escapeHtml(p.brand)}</div>
        <h3 class="font-display text-2xl font-medium leading-tight">${escapeHtml(p.name)}</h3>
        <div class="flex items-center gap-2 mt-2">${starsMarkup(p.rating, 'w-4 h-4')}<span class="text-xs themed-muted">${p.rating.toFixed(1)} (${p.reviews})</span></div>
        <div class="mt-4 flex items-baseline gap-2"><span class="text-2xl font-bold">${formatKSh(p.price)}</span>${p.oldPrice ? `<span class="text-sm themed-muted line-through">${formatKSh(p.oldPrice)}</span>` : ''}</div>
        <p class="text-sm themed-muted leading-relaxed mt-3">${escapeHtml(p.description)}</p>
        <div class="mt-5">
          <div class="flex justify-between text-xs mb-2"><span class="font-semibold">Option / size</span><button type="button" id="qvOpenGuideBtn" class="themed-accent-text underline">${p.category === 'refurbished-phones' ? 'Grade card' : 'Size guide'}</button></div>
          <div class="flex flex-wrap gap-2">${p.sizes.map((s, i) => `<button type="button" data-qv-size="${escapeHtml(s)}" class="qv-size-btn px-3.5 py-1.5 rounded-full text-xs font-medium border ${i === 0 ? 'themed-ink-bg border-transparent' : 'bg-white themed-border'}">${escapeHtml(s)}</button>`).join('')}</div>
        </div>
        <ul class="mt-5 space-y-1.5 text-xs themed-muted">${p.specs.map(spec => `<li>&bull; ${escapeHtml(spec)}</li>`).join('')}</ul>
        <div class="mt-6 pt-5 border-t themed-border flex gap-2 mt-auto">
          <button type="button" id="qvAddBtn" data-id="${p.id}" data-selected-size="${escapeHtml(p.sizes[0])}" class="flex-1 py-3 rounded-full themed-accent-bg text-sm font-semibold">Add to basket</button>
          <a href="${whatsappProductUrl(p)}" target="_blank" rel="noopener noreferrer" class="w-11 h-11 rounded-full bg-[#2E7D5B] text-white flex items-center justify-center shrink-0"><i data-lucide="message-circle" class="w-4 h-4"></i></a>
          <button type="button" data-wish="${p.id}" class="w-11 h-11 rounded-full border themed-border flex items-center justify-center shrink-0"><i data-lucide="heart" class="w-4 h-4 ${wished ? 'fill-[#B86B4B] text-[#B86B4B]' : 'themed-muted'}"></i></button>
        </div>
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
  document.getElementById('qvOpenGuideBtn').addEventListener('click', () => {
    modal.classList.add('hidden');
    openGuideModal(p.category === 'refurbished-phones' ? 'grades' : 'sizes');
  });
  lucide.createIcons();
}

function renderOrderTracker(orderIdInput) {
  const id = orderIdInput.trim().toUpperCase();
  const wrap = document.getElementById('trackResult');
  const order = state.orders[id];
  wrap.classList.remove('hidden');
  if (!order) {
    wrap.innerHTML = `<div class="p-4 rounded-2xl themed-soft border text-sm">Couldn't find <strong>${escapeHtml(id)}</strong>. Try <strong>SL-2026-1042</strong> or <strong>SL-2026-2088</strong>.</div>`;
    return;
  }
  const steps = ['Order placed', 'Packed & checked', 'Out for delivery', 'Delivered'];
  wrap.innerHTML = `
    <div class="p-5 rounded-2xl themed-soft border space-y-4">
      <div class="flex flex-wrap justify-between gap-3 text-sm">
        <div><div class="text-xs themed-muted">Order</div><div class="font-display text-lg font-medium">${escapeHtml(order.id)}</div></div>
        <div><div class="text-xs themed-muted">Destination</div><div class="font-medium">${escapeHtml(order.destination)}</div></div>
        <div><div class="text-xs themed-muted">Payment</div><div class="font-medium">${escapeHtml(order.payment)}</div></div>
        <div><div class="text-xs themed-muted">ETA</div><div class="font-semibold themed-accent-text">${escapeHtml(order.eta)}</div></div>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        ${steps.map((label, i) => `
          <div class="p-3 rounded-xl border text-center text-xs ${i <= order.step ? 'bg-white border-[#4A745A] text-[#243027] font-semibold' : 'bg-white/50 themed-border themed-muted'}">
            ${i + 1}. ${label}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function openGuideModal(tab = 'sizes') {
  document.getElementById('guideModal').classList.remove('hidden');
  document.getElementById('guideSizesPanel').classList.toggle('hidden', tab !== 'sizes');
  document.getElementById('guideGradesPanel').classList.toggle('hidden', tab !== 'grades');
  document.querySelectorAll('.guide-tab').forEach(btn => {
    const active = btn.dataset.guideTab === tab;
    btn.className = `guide-tab px-4 py-1.5 rounded-full text-xs font-semibold ${active ? 'themed-ink-bg' : 'themed-muted'}`;
  });
}

function renderReviews() {
  const total = state.reviews.length;
  const avg = total ? (state.reviews.reduce((s, r) => s + r.rating, 0) / total) : 5;
  document.getElementById('avgRatingNumber').textContent = avg.toFixed(1);
  document.getElementById('heroRatingStat').textContent = `${avg.toFixed(1)} / 5`;
  document.getElementById('avgStarsRow').innerHTML = starsMarkup(avg, 'w-4 h-4');
  document.getElementById('totalReviewsLabel').textContent = `Based on ${total} ${total === 1 ? 'note' : 'notes'}`;

  document.getElementById('ratingBars').innerHTML = [5, 4, 3, 2, 1].map(star => {
    const count = state.reviews.filter(r => r.rating === star).length;
    const pct = total ? Math.round((count / total) * 100) : 0;
    return `<div class="flex items-center gap-2 text-xs themed-muted"><span class="w-7">${star}&#9733;</span><div class="flex-1 h-2 rounded-full themed-soft overflow-hidden"><div class="h-full rounded-full themed-accent-bg" style="width:${pct}%"></div></div><span class="w-5 text-right">${count}</span></div>`;
  }).join('');

  document.getElementById('reviewsList').innerHTML = state.reviews.map(r => `
    <div class="bg-white rounded-3xl p-5 border themed-border flex flex-col">
      <div class="flex justify-between items-center mb-2">${starsMarkup(r.rating)}<span class="text-[11px] themed-muted">${escapeHtml(r.date)}</span></div>
      <p class="text-sm leading-relaxed flex-1">&ldquo;${escapeHtml(r.text)}&rdquo;</p>
      <div class="mt-4 pt-3 border-t themed-border flex justify-between items-center text-xs">
        <div><div class="font-semibold">${escapeHtml(r.name)}</div><div class="themed-muted truncate max-w-[190px]">${escapeHtml(r.product)}</div></div>
        ${r.verified ? `<span class="themed-accent-text font-semibold">Verified buyer</span>` : ''}
      </div>
    </div>
  `).join('');
}

function renderStarPicker() {
  document.getElementById('starPicker').innerHTML = [1, 2, 3, 4, 5].map(val => `
    <button type="button" data-pick-star="${val}" class="p-1" aria-label="Rate ${val} stars">
      <svg class="w-6 h-6 ${val <= state.draftRating ? 'fill-[#C8943E] text-[#C8943E]' : 'text-[#DDD6CE]'}" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    </button>
  `).join('');
}

function populateReviewProductSelect() {
  document.getElementById('reviewProduct').innerHTML = `<option value="Overall SokoLoop experience">Overall SokoLoop experience</option>` +
    allProducts().map(p => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`).join('');
}

function addToCart(productId, chosenSize = null) {
  const p = allProducts().find(x => x.id === productId);
  if (!p) return;
  const size = chosenSize || p.sizes[0];
  const existing = state.cart.find(item => item.id === productId && item.size === size);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: productId, size, qty: 1 });
  persist(); renderCart(); showToast(`Added ${p.name}`);
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx === -1) { state.wishlist.push(productId); showToast('Saved for later'); }
  else { state.wishlist.splice(idx, 1); showToast('Removed from saved'); }
  persist(); renderBadges(); renderProducts(); renderWishlist();
}

function updateConditionButtons() {
  document.querySelectorAll('.cond-btn').forEach(btn => {
    const active = btn.dataset.cond === state.condition;
    btn.className = `cond-btn px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${active ? 'themed-ink-bg font-semibold' : 'themed-muted'}`;
  });
}

function syncCheckoutSummary() {
  const { subtotal, discount, delivery, total, itemCount } = calcTotals();
  document.getElementById('chkItemCount').textContent = itemCount;
  document.getElementById('chkSubtotal').textContent = formatKSh(subtotal);
  document.getElementById('chkDiscountRow').classList.toggle('hidden', discount === 0);
  document.getElementById('chkDiscount').textContent = '- ' + formatKSh(discount);
  document.getElementById('chkDelivery').textContent = delivery === 0 ? 'FREE (Nairobi)' : formatKSh(delivery);
  document.getElementById('chkTotal').textContent = formatKSh(total);
}

function setPaymentTab(method) {
  state.paymentMethod = method;
  document.querySelectorAll('.pay-tab').forEach(btn => {
    const active = btn.dataset.pay === method;
    btn.className = `pay-tab p-3 rounded-xl border-2 text-left ${active ? 'border-[#3E6B4F] bg-[#EEF4F0]' : 'themed-border bg-white'}`;
  });
  document.getElementById('payMpesaPanel').classList.toggle('hidden', method !== 'mpesa');
  document.getElementById('payCardPanel').classList.toggle('hidden', method === 'mpesa');
  if (method === 'credit') document.getElementById('cardPanelTitle').textContent = 'Credit Card';
  if (method === 'debit') document.getElementById('cardPanelTitle').textContent = 'Debit Card';
}

function renderChat() {
  const wrap = document.getElementById('chatMessages');
  wrap.innerHTML = state.chatMessages.map(m => m.role === 'user'
    ? `<div class="flex justify-end"><div class="max-w-[82%] themed-ink-bg px-3.5 py-2.5 rounded-2xl rounded-br-sm text-xs sm:text-sm">${escapeHtml(m.text)}</div></div>`
    : `<div class="flex justify-start"><div class="max-w-[88%] bg-white border themed-border px-3.5 py-2.5 rounded-2xl rounded-bl-sm text-xs sm:text-sm">${m.html}</div></div>`
  ).join('');
  wrap.scrollTop = wrap.scrollHeight;
}

function generateBotReply(query) {
  const q = query.toLowerCase();
  if (q.includes('return') || q.includes('refund')) return `We give you <strong>5 days</strong> after delivery to return any unused/unwashed item with tags or seals still intact. Nairobi pickups are free, and refunds go back to M-Pesa or your card within 24–48 hrs.`;
  if (q.includes('track') || q.includes('order')) return `Head to the <strong>Track your order</strong> section and enter your ID (try <strong>SL-2026-1042</strong> or any order you just placed).`;
  if (q.includes('sell') || q.includes('list')) return `Scroll to <strong>Sell With Us</strong>, upload a photo, set your KSh price, and post it live. Just remember refurbished phones must be Samsung or iPhone.`;
  if (q.includes('delivery') || q.includes('nairobi') || q.includes('fee')) return `Delivery inside Nairobi is <strong>free</strong>. Outside Nairobi: Kiambu/Thika KSh 250, Nakuru/Nyeri KSh 350, Mombasa/Kisumu/Eldoret KSh 450, other towns KSh 550.`;
  if (q.includes('mpesa') || q.includes('pay') || q.includes('card')) return `We accept M-Pesa, Credit Cards, and Debit Cards. Try <strong>KARIBU10</strong> in your basket for 10% off.`;
  if (q.includes('refurb') || q.includes('iphone') || q.includes('samsung')) {
    const list = allProducts().filter(p => p.category === 'refurbished-phones');
    return `We only refurbish Samsung &amp; iPhone:<div class="mt-2 space-y-1.5">` +
      list.map(p => `<div class="flex items-center justify-between gap-2 themed-soft p-2 rounded-xl border"><div><div class="font-semibold text-xs">${escapeHtml(p.name)}</div><div class="text-[11px] themed-muted">${formatKSh(p.price)}</div></div><button type="button" data-add="${p.id}" class="px-2.5 py-1 rounded-full themed-ink-bg text-[10px] font-semibold">Add</button></div>`).join('') + `</div>`;
  }
  return `Ask about returns (5 days), order tracking, selling an item, delivery fees, or refurbished Samsung &amp; iPhones.`;
}

function sendChatMessage(text) {
  const clean = text.trim();
  if (!clean) return;
  state.chatMessages.push({ role: 'user', text: clean });
  renderChat();
  setTimeout(() => { state.chatMessages.push({ role: 'bot', html: generateBotReply(clean) }); renderChat(); }, 220);
}

function openChat() {
  state.chatOpen = true;
  document.getElementById('chatWindow').classList.remove('hidden');
  renderChat();
  document.getElementById('chatInput').focus();
}

document.addEventListener('click', (e) => {
  const catBtn = e.target.closest('.cat-btn');
  if (catBtn) { state.category = catBtn.dataset.cat; renderCategoryChips(); renderProducts(); return; }
  const condBtn = e.target.closest('.cond-btn');
  if (condBtn) { state.condition = condBtn.dataset.cond; updateConditionButtons(); renderProducts(); return; }
  const jumpCat = e.target.closest('[data-jump-cat]');
  if (jumpCat) { state.category = jumpCat.dataset.jumpCat; state.condition = 'all'; updateConditionButtons(); renderCategoryChips(); renderProducts(); }
  const jumpCond = e.target.closest('[data-jump-condition]');
  if (jumpCond) { state.condition = jumpCond.dataset.jumpCondition; state.category = 'all'; updateConditionButtons(); renderCategoryChips(); renderProducts(); }
  const jumpFilter = e.target.closest('[data-jump-filter]');
  if (jumpFilter) { state.condition = 'all'; state.category = 'all'; updateConditionButtons(); renderCategoryChips(); renderProducts(); }
  const wishBtn = e.target.closest('[data-wish]');
  if (wishBtn) { e.stopPropagation(); toggleWishlist(wishBtn.dataset.wish); return; }
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) { e.stopPropagation(); addToCart(addBtn.dataset.add); return; }
  const qvBtn = e.target.closest('[data-quickview]');
  if (qvBtn) { renderQuickView(qvBtn.dataset.quickview); return; }
  const qvSizeBtn = e.target.closest('[data-qv-size]');
  if (qvSizeBtn) {
    document.querySelectorAll('.qv-size-btn').forEach(b => b.className = 'qv-size-btn px-3.5 py-1.5 rounded-full text-xs font-medium border bg-white themed-border');
    qvSizeBtn.className = 'qv-size-btn px-3.5 py-1.5 rounded-full text-xs font-medium border themed-ink-bg border-transparent';
    document.getElementById('qvAddBtn').dataset.selectedSize = qvSizeBtn.dataset.qvSize;
    return;
  }
  if (e.target.closest('#qvAddBtn')) { const b = e.target.closest('#qvAddBtn'); addToCart(b.dataset.id, b.dataset.selectedSize); document.getElementById('productModal').classList.add('hidden'); return; }
  const qtyDec = e.target.closest('[data-qty-dec]');
  if (qtyDec) { const i = Number(qtyDec.dataset.qtyDec); if (state.cart[i].qty > 1) state.cart[i].qty -= 1; else state.cart.splice(i, 1); persist(); renderCart(); return; }
  const qtyInc = e.target.closest('[data-qty-inc]');
  if (qtyInc) { state.cart[Number(qtyInc.dataset.qtyInc)].qty += 1; persist(); renderCart(); return; }
  const remBtn = e.target.closest('[data-remove]');
  if (remBtn) { state.cart.splice(Number(remBtn.dataset.remove), 1); persist(); renderCart(); return; }
  const payTab = e.target.closest('.pay-tab');
  if (payTab) { setPaymentTab(payTab.dataset.pay); return; }
  const starPick = e.target.closest('[data-pick-star]');
  if (starPick) { state.draftRating = Number(starPick.dataset.pickStar); renderStarPicker(); return; }
  const chatChip = e.target.closest('.chat-chip');
  if (chatChip) { sendChatMessage(chatChip.dataset.q); return; }
  const gTab = e.target.closest('.guide-tab');
  if (gTab) { openGuideModal(gTab.dataset.guideTab); return; }
});

function handleSearchInput(val) {
  state.search = val;
  state.visibleCount = 12;
  document.getElementById('desktopSearch').value = val;
  document.getElementById('mobileSearch').value = val;
  document.getElementById('clearDesktopSearch').classList.toggle('hidden', !val);
  renderProducts();
}
document.getElementById('desktopSearch').addEventListener('input', e => handleSearchInput(e.target.value));
document.getElementById('mobileSearch').addEventListener('input', e => handleSearchInput(e.target.value));
document.getElementById('clearDesktopSearch').addEventListener('click', () => handleSearchInput(''));
document.getElementById('sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderProducts(); });
document.getElementById('resetFiltersBtn').addEventListener('click', () => { state.condition = 'all'; state.category = 'all'; handleSearchInput(''); updateConditionButtons(); renderCategoryChips(); renderProducts(); });
document.getElementById('brandLogoBtn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.getElementById('cartRegion').addEventListener('change', e => { state.region = e.target.value; persist(); renderRegionSelects(); renderCart(); syncCheckoutSummary(); });
document.getElementById('chkRegion').addEventListener('change', e => { state.region = e.target.value; persist(); renderRegionSelects(); renderCart(); syncCheckoutSummary(); });
document.getElementById('applyPromoBtn').addEventListener('click', () => {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  state.promoApplied = code === 'KARIBU10';
  renderCart();
  showToast(state.promoApplied ? 'KARIBU10 applied — 10% off' : 'Code not recognized (try KARIBU10)');
});

document.getElementById('sellPhoto').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    state.sellPhotoDataUrl = ev.target.result;
    document.getElementById('sellPreviewImg').src = state.sellPhotoDataUrl;
    document.getElementById('sellPreviewWrap').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
});

document.getElementById('sellForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('sellName').value.trim();
  const price = Number(document.getElementById('sellPrice').value);
  const category = document.getElementById('sellCategory').value;
  const condition = document.getElementById('sellCondition').value;
  const size = document.getElementById('sellSize').value.trim() || 'One Size';
  const desc = document.getElementById('sellDesc').value.trim();
  if (category === 'refurbished-phones' && !/samsung|galaxy|iphone|apple/i.test(name)) {
    showToast('Refurbished phones must be Samsung or iPhone only');
    return;
  }
  if (/undergarment|underwear|lingerie|bra\b|brief|boxer|bikini|swimwear|swimsuit|wig\b/i.test(name + ' ' + desc) && condition !== 'new') {
    showToast('Undergarments, swimwear & wigs must be strictly Brand New');
    return;
  }
  state.userListings.unshift({
    id: 'seller-' + Date.now(), name, category, condition,
    conditionLabel: condition === 'new' ? 'Brand new · Seller' : (condition === 'refurbished' ? 'Refurbished · Seller' : 'Second-hand · Seller'),
    brand: 'Community seller', price, oldPrice: null, rating: 5.0, reviews: 1,
    image: state.sellPhotoDataUrl || '', sizes: [size], badge: 'Seller listing',
    specs: ['Listed by community seller', 'Checked before dispatch', '5-day easy return'], description: desc
  });
  state.sellPhotoDataUrl = '';
  document.getElementById('sellPreviewWrap').classList.add('hidden');
  document.getElementById('sellForm').reset();
  persist(); populateReviewProductSelect(); renderProducts();
  showToast(`Listed "${name}" in the shop`);
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('trackForm').addEventListener('submit', e => { e.preventDefault(); renderOrderTracker(document.getElementById('trackInput').value); });
document.getElementById('openSizeGuideNav').addEventListener('click', () => openGuideModal('sizes'));
document.getElementById('openSizeGuideMobile').addEventListener('click', () => openGuideModal('sizes'));
document.getElementById('openSizeGuideInline').addEventListener('click', () => openGuideModal('sizes'));
document.getElementById('openSizeGuideFooter').addEventListener('click', () => openGuideModal('sizes'));
document.getElementById('openRefurbGuideBtn').addEventListener('click', () => openGuideModal('grades'));
document.getElementById('closeGuideModal').addEventListener('click', () => document.getElementById('guideModal').classList.add('hidden'));

document.getElementById('cartNavBtn').addEventListener('click', () => { renderCart(); document.getElementById('cartDrawer').classList.remove('hidden'); });
document.getElementById('closeCartBtn').addEventListener('click', () => document.getElementById('cartDrawer').classList.add('hidden'));
document.getElementById('wishlistNavBtn').addEventListener('click', () => { renderWishlist(); document.getElementById('wishlistDrawer').classList.remove('hidden'); });
document.getElementById('closeWishlistBtn').addEventListener('click', () => document.getElementById('wishlistDrawer').classList.add('hidden'));
document.getElementById('closeProductModal').addEventListener('click', () => document.getElementById('productModal').classList.add('hidden'));

document.getElementById('proceedCheckoutBtn').addEventListener('click', () => {
  document.getElementById('cartDrawer').classList.add('hidden');
  document.getElementById('checkoutForm').classList.remove('hidden');
  document.getElementById('orderSuccessView').classList.add('hidden');
  syncCheckoutSummary();
  document.getElementById('checkoutModal').classList.remove('hidden');
});
document.getElementById('closeCheckoutModal').addEventListener('click', () => document.getElementById('checkoutModal').classList.add('hidden'));

document.getElementById('checkoutForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('chkName').value.trim();
  const address = document.getElementById('chkAddress').value.trim();
  const { total, delivery, zone } = calcTotals();
  if (state.paymentMethod === 'mpesa' && document.getElementById('mpesaNumber').value.replace(/\D/g, '').length < 9) {
    showToast('Please enter a valid M-Pesa number'); return;
  }
  if (state.paymentMethod !== 'mpesa' && document.getElementById('cardNumber').value.replace(/\D/g, '').length < 12) {
    showToast('Please enter a valid demo card number'); return;
  }
  const orderId = 'SL-2026-' + Math.floor(1000 + Math.random() * 9000);
  const payLabel = state.paymentMethod === 'mpesa' ? 'M-Pesa (demo)' : (state.paymentMethod === 'credit' ? 'Credit Card' : 'Debit Card');
  state.orders[orderId] = { id: orderId, customer: name, destination: `${address} (${zone.name.replace(' (Free)', '')})`, fee: delivery, total, payment: payLabel, step: 1, eta: zone.eta };
  state.lastOrderId = orderId;
  document.getElementById('orderSuccessText').textContent = `Thanks ${name}. Your demo order is logged and covered by our 5-day easy return policy.`;
  document.getElementById('orderReceiptDetails').innerHTML = `
    <div class="flex justify-between"><span class="themed-muted">Order ID</span><span class="font-semibold">${orderId}</span></div>
    <div class="flex justify-between"><span class="themed-muted">Payment</span><span>${payLabel}</span></div>
    <div class="flex justify-between"><span class="themed-muted">Delivery</span><span>${delivery === 0 ? 'FREE' : formatKSh(delivery)}</span></div>
    <div class="flex justify-between pt-2 border-t themed-border font-bold"><span>Total</span><span>${formatKSh(total)}</span></div>
  `;
  state.cart = []; state.promoApplied = false; document.getElementById('promoInput').value = '';
  persist(); renderCart();
  document.getElementById('checkoutForm').classList.add('hidden');
  document.getElementById('orderSuccessView').classList.remove('hidden');
});

document.getElementById('trackThisOrderBtn').addEventListener('click', () => {
  document.getElementById('checkoutModal').classList.add('hidden');
  if (state.lastOrderId) { document.getElementById('trackInput').value = state.lastOrderId; renderOrderTracker(state.lastOrderId); }
  document.getElementById('track-order').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('continueShoppingBtn').addEventListener('click', () => document.getElementById('checkoutModal').classList.add('hidden'));

document.getElementById('toggleReviewFormBtn').addEventListener('click', () => { document.getElementById('reviewName').focus(); document.getElementById('reviewForm').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
document.getElementById('reviewForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('reviewName').value.trim();
  const product = document.getElementById('reviewProduct').value;
  const text = document.getElementById('reviewText').value.trim();
  if (!name || !text) return;
  state.reviews.unshift({ id: 'rv-' + Date.now(), name, product, rating: state.draftRating, text, date: 'Just now', verified: true });
  persist(); renderReviews(); document.getElementById('reviewForm').reset(); state.draftRating = 5; renderStarPicker(); showToast('Thanks for leaving a note');
});

document.getElementById('cardNumber').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim(); });
document.getElementById('cardExpiry').addEventListener('input', e => { const d = e.target.value.replace(/\D/g, '').slice(0, 4); e.target.value = d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d; });

document.getElementById('chatToggleBtn').addEventListener('click', () => { state.chatOpen ? (state.chatOpen = false, document.getElementById('chatWindow').classList.add('hidden')) : openChat(); });
document.getElementById('closeChatBtn').addEventListener('click', () => { state.chatOpen = false; document.getElementById('chatWindow').classList.add('hidden'); });
document.getElementById('footerChatBtn').addEventListener('click', openChat);
document.getElementById('chatForm').addEventListener('submit', e => { e.preventDefault(); const i = document.getElementById('chatInput'); sendChatMessage(i.value); i.value = ''; });

// Init
renderCategoryChips();
renderProducts();
renderRegionSelects();
renderCart();
renderWishlist();
populateReviewProductSelect();
renderStarPicker();
renderReviews();
renderOrderTracker('SL-2026-1042');
initScrollPalettes();
lucide.createIcons();

// Close open modals and drawers with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  ['cartDrawer', 'wishlistDrawer', 'productModal', 'guideModal', 'checkoutModal', 'chatWidget'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && !el.classList.contains('hidden')) {
      el.classList.add('hidden');
    }
  });
});

const loadMoreBtnEl = document.getElementById('loadMoreBtn');
if (loadMoreBtnEl) {
  loadMoreBtnEl.addEventListener('click', () => {
    state.visibleCount = (state.visibleCount || 12) + 12;
    renderProducts();
  });
}
