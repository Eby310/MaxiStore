/* ============================================
   DATA.JS — Product data for Maxistore
   All product data lives here as a global
   ============================================ */

window.PRODUCTS = [
  // ============ PHONES (7) ============
  {
    id: "p001",
    name: "iPhone 15 – 128GB",
    category: "Phones",
    brand: "Apple",
    price: 1050000,
    originalPrice: null,
    badge: "Hot",
    inStock: true,
    stockLevel: "in-stock",
    description: "Apple's latest flagship brings the Dynamic Island, a 48MP main camera with 2x optical zoom, and the blazing A16 Bionic chip. Experience pro-level photography and seamless performance — all day battery life included.",
    specs: [
      "6.1-inch Super Retina XDR OLED, 60Hz",
      "48MP + 12MP Dual Camera System",
      "A16 Bionic Chip, 6-core CPU",
      "128GB Internal Storage",
      "USB-C, 20W Fast Charge",
      "iOS 17 with Standby Mode"
    ],
    image: "https://images.unsplash.com/photo-1696443042180-22c6f37f4f34?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the iPhone 15 – 128GB (₦1,050,000). Is it available?"
  },
  {
    id: "p002",
    name: "iPhone 14 – 128GB",
    category: "Phones",
    brand: "Apple",
    price: 820000,
    originalPrice: null,
    badge: null,
    inStock: true,
    stockLevel: "in-stock",
    description: "The iPhone 14 delivers a powerful A15 Bionic chip, advanced dual-camera system with improved low-light performance, and Crash Detection. A reliable flagship at a more accessible price point for Nigerians.",
    specs: [
      "6.1-inch Super Retina XDR OLED",
      "12MP + 12MP Dual Camera",
      "A15 Bionic Chip",
      "128GB Storage",
      "4K Dolby Vision Recording",
      "Face ID, IP68 Water Resistant"
    ],
    image: "https://images.unsplash.com/photo-1678685888221-cda7a2f0a100?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the iPhone 14 – 128GB (₦820,000). Is it available?"
  },
  {
    id: "p003",
    name: "Samsung Galaxy A55 5G – 8GB + 256GB",
    category: "Phones",
    brand: "Samsung",
    price: 487000,
    originalPrice: 520000,
    badge: "Sale",
    inStock: true,
    stockLevel: "in-stock",
    description: "The Samsung Galaxy A55 5G packs a 50MP main camera, Exynos 1480 chip, and a gorgeous 6.6-inch AMOLED display. Perfect for the Nigerian who wants flagship features without flagship prices.",
    specs: [
      "6.6-inch FHD+ AMOLED, 120Hz",
      "50MP + 12MP + 5MP Triple Camera",
      "8GB RAM / 256GB Storage",
      "5000mAh Battery, 25W Fast Charge",
      "Android 14, One UI 6.1",
      "IP67 Dust & Water Resistant"
    ],
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Samsung Galaxy A55 5G (₦487,000). Is it available?"
  },
  {
    id: "p004",
    name: "Samsung Galaxy A35 – 6GB + 128GB",
    category: "Phones",
    brand: "Samsung",
    price: 312000,
    originalPrice: null,
    badge: "New",
    inStock: true,
    stockLevel: "in-stock",
    description: "The Galaxy A35 offers a vibrant Super AMOLED display, solid 50MP camera, and Samsung's trusted One UI experience. Built for everyday Nigerian users who want style and substance on a budget.",
    specs: [
      "6.6-inch FHD+ Super AMOLED, 90Hz",
      "50MP + 8MP + 5MP Triple Camera",
      "6GB RAM / 128GB Storage",
      "5000mAh Battery, 25W Fast Charge",
      "Android 14, One UI 6.1",
      "Expandable Storage up to 1TB"
    ],
    image: "https://images.unsplash.com/photo-1611523658822-385aa008324c?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Samsung Galaxy A35 (₦312,000). Is it available?"
  },
  {
    id: "p005",
    name: "Tecno Phantom X2 – 8GB + 256GB",
    category: "Phones",
    brand: "Tecno",
    price: 285000,
    originalPrice: null,
    badge: null,
    inStock: true,
    stockLevel: "in-stock",
    description: "Tecno's premium Phantom X2 features a stunning 64MP retractable portrait lens and curved AMOLED display. Designed for photography lovers, it brings flagship innovation at a Nigerian-friendly price.",
    specs: [
      "6.7-inch FHD+ Curved AMOLED, 120Hz",
      "64MP Retractable Portrait + 50MP Main + 13MP",
      "8GB RAM / 256GB Storage",
      "5160mAh Battery, 45W Fast Charge",
      "Android 12, HiOS 12",
      "Dual SIM, 4G LTE"
    ],
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Tecno Phantom X2 (₦285,000). Is it available?"
  },
  {
    id: "p006",
    name: "Infinix Note 40 Pro – 8GB + 256GB",
    category: "Phones",
    brand: "Infinix",
    price: 198000,
    originalPrice: 230000,
    badge: "Sale",
    inStock: true,
    stockLevel: "in-stock",
    description: "The Infinix Note 40 Pro delivers a 108MP camera, 120Hz curved AMOLED, and 33W fast charging. Get more storage, more speed, and more value — purpose-built for the Nigerian market.",
    specs: [
      "6.78-inch FHD+ Curved AMOLED, 120Hz",
      "108MP + 2MP + 2MP Triple Camera",
      "8GB RAM / 256GB Storage",
      "5000mAh Battery, 33W Fast Charge",
      "Android 13, XOS 13",
      "Dual Speaker, NFC"
    ],
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Infinix Note 40 Pro (₦198,000). Is it available?"
  },
  {
    id: "p007",
    name: "Tecno Spark 30 Pro – 8GB + 128GB",
    category: "Phones",
    brand: "Tecno",
    price: 148000,
    originalPrice: null,
    badge: "New",
    inStock: true,
    stockLevel: "in-stock",
    description: "The Tecno Spark 30 Pro brings a 108mm main camera, 120Hz display, and 5000mAh battery at an unbeatable price. The best budget smartphone for Nigerian students and young professionals.",
    specs: [
      "6.78-inch FHD+ IPS, 120Hz",
      "108MP + 2MP Dual Camera",
      "8GB RAM / 128GB Storage",
      "5000mAh Battery, 18W Fast Charge",
      "Android 14, HiOS 14",
      "Side Fingerprint Scanner"
    ],
    image: "https://images.unsplash.com/photo-1589496934918-475d6a8916c4?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Tecno Spark 30 Pro (₦148,000). Is it available?"
  },

  // ============ LAPTOPS (5) ============
  {
    id: "p008",
    name: "MacBook Air M2 – 8GB + 256GB",
    category: "Laptops",
    brand: "Apple",
    price: 1380000,
    originalPrice: null,
    badge: "Hot",
    inStock: true,
    stockLevel: "low",
    description: "The MacBook Air M2 is轻薄, silent, and impossibly fast. With the M2 chip, a 13.6-inch Liquid Retina display, and all-day battery, it's the ultimate laptop for professionals and students across Nigeria.",
    specs: [
      "Apple M2 Chip, 8-core CPU, 8-core GPU",
      "13.6-inch Liquid Retina Display",
      "8GB Unified Memory / 256GB SSD",
      "18-hour Battery Life",
      "Two Thunderbolt 4 Ports",
      "MagSafe Charging, 1080p FaceTime HD"
    ],
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the MacBook Air M2 (₦1,380,000). Is it available?"
  },
  {
    id: "p009",
    name: "HP Victus 15 Gaming – 16GB + 512GB",
    category: "Laptops",
    brand: "HP",
    price: 748000,
    originalPrice: null,
    badge: null,
    inStock: true,
    stockLevel: "in-stock",
    description: "The HP Victus 15 brings serious gaming power with an AMD Ryzen 5, NVIDIA GTX 1650, and a 144Hz display. Dominate your games in Port Harcourt and beyond.",
    specs: [
      "AMD Ryzen 5 7535HS, 6-core",
      "NVIDIA GeForce GTX 1650, 4GB VRAM",
      "16GB DDR5 RAM / 512GB SSD",
      "15.6-inch FHD, 144Hz IPS",
      "Windows 11 Home",
      "Backlit Keyboard, Dual Speakers"
    ],
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the HP Victus 15 Gaming (₦748,000). Is it available?"
  },
  {
    id: "p010",
    name: "Dell Inspiron 15 – 8GB + 256GB",
    category: "Laptops",
    brand: "Dell",
    price: 520000,
    originalPrice: 580000,
    badge: "Sale",
    inStock: true,
    stockLevel: "in-stock",
    description: "The Dell Inspiron 15 is a reliable workhorse for everyday computing. With a 12th Gen Intel Core i5, ample storage, and Dell's signature build quality, it's perfect for work and study.",
    specs: [
      "Intel Core i5-1235U, 10-core",
      "Intel UHD Graphics",
      "8GB DDR4 RAM / 256GB SSD",
      "15.6-inch FHD Anti-glare Display",
      "Windows 11 Home",
      "Full-sized Keyboard, Wi-Fi 6"
    ],
    image: "https://images.unsplash.com/photo-1504707748692-419802cf939d?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Dell Inspiron 15 (₦520,000). Is it available?"
  },
  {
    id: "p011",
    name: "Lenovo IdeaPad Slim 3 – 8GB + 512GB",
    category: "Laptops",
    brand: "Lenovo",
    price: 445000,
    originalPrice: null,
    badge: "New",
    inStock: true,
    stockLevel: "in-stock",
    description: "The Lenovo IdeaPad Slim 3 combines a sleek design with powerful AMD Ryzen performance. Perfect for Nigerian students and professionals who need a reliable laptop for everyday productivity.",
    specs: [
      "AMD Ryzen 5 7520U, 4-core",
      "AMD Radeon Graphics",
      "8GB LPDDR5 RAM / 512GB SSD",
      "15.6-inch FHD TN Display",
      "Windows 11 Home",
      "Dual Array Mics, Privacy Shutter"
    ],
    image: "https://images.unsplash.com/photo-1603302576837-37561b2f2302?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Lenovo IdeaPad Slim 3 (₦445,000). Is it available?"
  },
  {
    id: "p012",
    name: "HP 250 G9 – 4GB + 256GB",
    category: "Laptops",
    brand: "HP",
    price: 310000,
    originalPrice: null,
    badge: null,
    inStock: true,
    stockLevel: "in-stock",
    description: "The HP 250 G9 is an affordable yet capable laptop for basic computing needs. Browse the web, work on documents, and stay connected — all without breaking the bank.",
    specs: [
      "Intel Core i3-1215U, 6-core",
      "Intel UHD Graphics",
      "4GB DDR4 RAM / 256GB SSD",
      "15.6-inch FHD Display",
      "Windows 11 Home",
      "HP Fast Charge, Wi-Fi 5"
    ],
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the HP 250 G9 (₦310,000). Is it available?"
  },

  // ============ AUDIO (4) ============
  {
    id: "p013",
    name: "JBL Tune 770NC – Wireless ANC Headphones",
    category: "Audio",
    brand: "JBL",
    price: 78000,
    originalPrice: null,
    badge: "Hot",
    inStock: true,
    stockLevel: "in-stock",
    description: "Immerse yourself in pure JBL Sound with Adaptive Noise Cancelling. The Tune 770NC delivers up to 70 hours of playback and crystal-clear calls. Essential for commuters in Lagos and PH.",
    specs: [
      "40mm Drivers, JBL Pure Bass Sound",
      "Adaptive Noise Cancelling",
      "70-hour Battery Life",
      "Bluetooth 5.3, Multipoint Connection",
      "Fast Charge: 5 min = 3 hours",
      "Foldable Design, Carrying Case"
    ],
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the JBL Tune 770NC Headphones (₦78,000). Is it available?"
  },
  {
    id: "p014",
    name: "Anker Soundcore Life Q30 – ANC Headphones",
    category: "Audio",
    brand: "Anker",
    price: 54000,
    originalPrice: null,
    badge: null,
    inStock: true,
    stockLevel: "in-stock",
    description: "The Anker Soundcore Life Q30 offers premium ANC at a fraction of the price. With 40-hour battery life and Hi-Res Audio certification, enjoy studio quality anywhere in Nigeria.",
    specs: [
      "40mm Drivers, Hi-Res Audio Certified",
      "Hybrid Active Noise Cancelling",
      "40-hour Battery Life (ANC on)",
      "Bluetooth 5.0, NFC Pairing",
      "BassUp Mode, 4 Built-in Mics",
      "Foldable, Weight: 260g"
    ],
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Anker Soundcore Life Q30 (₦54,000). Is it available?"
  },
  {
    id: "p015",
    name: "JBL Go 4 – Portable Bluetooth Speaker",
    category: "Audio",
    brand: "JBL",
    price: 38500,
    originalPrice: 45000,
    badge: "Sale",
    inStock: true,
    stockLevel: "in-stock",
    description: "The JBL Go 4 is a pocket-sized powerhouse with JBL Pro Sound and deep bass. Waterproof, dustproof, and perfect for carrying around PH — from the living room to the beach.",
    specs: [
      "JBL Pro Sound, Deep Bass",
      "IP67 Waterproof & Dustproof",
      "7-hour Playtime",
      "Bluetooth 5.3",
      "Built-in Noise-cancelling Speakerphone",
      "Weight: 190g, Ultra Portable"
    ],
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the JBL Go 4 Speaker (₦38,500). Is it available?"
  },
  {
    id: "p016",
    name: "Oraimo FreePods 4 – TWS Earbuds",
    category: "Audio",
    brand: "Oraimo",
    price: 24000,
    originalPrice: null,
    badge: "New",
    inStock: true,
    stockLevel: "in-stock",
    description: "The Oraimo FreePods 4 delivers rich sound, ENC call noise cancellation, and 34 hours of total playtime. The go-to wireless earbuds for Nigerians who want quality on a budget.",
    specs: [
      "13mm Dynamic Driver, Rich Bass",
      "ENC Call Noise Cancellation",
      "34h Total Playtime (6h + 28h case)",
      "Bluetooth 5.3, Low Latency",
      "Touch Controls, IPX5 Sweatproof",
      "USB-C Charging, Wireless Charging Case"
    ],
    image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Oraimo FreePods 4 (₦24,000). Is it available?"
  },

  // ============ ACCESSORIES (4) ============
  {
    id: "p017",
    name: "Anker 65W GaN 3-Port Charger",
    category: "Accessories",
    brand: "Anker",
    price: 22500,
    originalPrice: null,
    badge: null,
    inStock: true,
    stockLevel: "in-stock",
    description: "Charge your MacBook, iPhone, and Android phone simultaneously with Anker's compact GaN technology. Small enough to carry anywhere in Port Harcourt, powerful enough for all your devices.",
    specs: [
      "65W Total Output (USB-C: 45W + 20W)",
      "3 Ports: 2x USB-C, 1x USB-A",
      "GaN Technology, Compact Design",
      "Compatible with iPhone 15, MacBook, Samsung",
      "MultiProtect Safety System",
      "Foldable Plug, Travel Friendly"
    ],
    image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Anker 65W GaN Charger (₦22,500). Is it available?"
  },
  {
    id: "p018",
    name: "20,000mAh Power Bank – 22.5W Fast Charge",
    category: "Accessories",
    brand: "Generic",
    price: 28000,
    originalPrice: 33000,
    badge: "Sale",
    inStock: true,
    stockLevel: "in-stock",
    description: "Never run out of battery with this 20,000mAh power bank featuring 22.5W fast charging. Charge your phone 4x over — essential for long days in PH, Lagos, or Abuja.",
    specs: [
      "20,000mAh High Capacity",
      "22.5W USB-C Fast Charge (PD)",
      "Dual Output: USB-C + USB-A",
      "LED Battery Indicator",
      "Compatible with iPhone 15, Samsung, Tecno",
      "Premium Aluminum Build"
    ],
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the 20,000mAh Power Bank (₦28,000). Is it available?"
  },
  {
    id: "p019",
    name: "USB-C to USB-C 100W Braided Cable – 2m",
    category: "Accessories",
    brand: "Generic",
    price: 7500,
    originalPrice: null,
    badge: null,
    inStock: true,
    stockLevel: "in-stock",
    description: "A premium braided USB-C cable that supports 100W fast charging and high-speed data transfer. Tough enough for daily Nigerian use, long enough to reach your bedside socket.",
    specs: [
      "100W Power Delivery (PD)",
      "USB 3.2 Gen 2 Data Transfer (10Gbps)",
      "Braided Nylon, Tangle-free",
      "2m Length",
      "Reinforced Connectors",
      "Compatible with All USB-C Devices"
    ],
    image: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the USB-C Cable 100W (₦7,500). Is it available?"
  },
  {
    id: "p020",
    name: "Ring Light 26cm with Phone Holder",
    category: "Accessories",
    brand: "Generic",
    price: 19500,
    originalPrice: null,
    badge: "New",
    inStock: true,
    stockLevel: "in-stock",
    description: "Perfect for content creators, selfies, and video calls. This 26cm ring light with adjustable phone holder gives you studio-quality lighting anywhere in your home or office.",
    specs: [
      "26cm Diameter, Dimmable LEDs",
      "3 Colour Modes: Warm, Cool, Mixed",
      "Adjustable Phone Holder (up to 6.8\")",
      "Adjustable Tripod Stand",
      "USB Powered",
      "Remote Control Included"
    ],
    image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=600",
    whatsappText: "Hi Maxistore! I'd like to order the Ring Light 26cm (₦19,500). Is it available?"
  }
];

window.CATEGORIES = [
  { name: "Phones", icon: "fa-mobile-screen-button" },
  { name: "Laptops", icon: "fa-laptop" },
  { name: "Audio", icon: "fa-headphones" },
  { name: "Accessories", icon: "fa-plug" }
];
