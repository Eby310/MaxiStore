# Maxistore — Nigerian Gadget Store Template

Clean, minimal gadget store website for a Nigerian business.  
Built with vanilla HTML, CSS, and JavaScript — zero dependencies, zero build steps.

## Project Structure

```
maxistore/
├── index.html              # Homepage
├── shop.html               # Product catalogue with filter + search
├── product.html            # Single product detail page
├── contact.html            # Contact page
├── assets/
│   ├── css/
│   │   ├── main.css        # Global styles (variables, reset, nav, footer, cart)
│   │   ├── home.css        # Homepage styles
│   │   ├── shop.css        # Shop page styles
│   │   ├── product.css     # Product detail styles
│   │   └── contact.css     # Contact page styles
│   ├── js/
│   │   ├── data.js         # 20 products across 4 categories
│   │   ├── main.js         # Navigation, cart drawer, WhatsApp utils, animations
│   │   ├── home.js         # Homepage rendering
│   │   ├── shop.js         # Filter, search, sort logic
│   │   └── product.js      # Product detail rendering
│   └── favicon.svg
└── README.md
```

## Features (v1)

- [x] Homepage with hero banner, featured products, categories
- [x] Full product catalogue with category filter + search + sort
- [x] Single product detail page with WhatsApp order button
- [x] Cart drawer — add items, view list, send bulk WhatsApp enquiry
- [x] Contact page with store info + WhatsApp CTA
- [x] Fully responsive — mobile first
- [x] Smooth scroll animations via IntersectionObserver
- [ ] No login / accounts
- [ ] No checkout / payment

## How to Customize

### Store Info

Edit the `STORE` constant at the top of `assets/js/main.js`:

```js
const STORE = {
  name: "Maxistore",
  whatsapp: "2348012345678",
  email: "hello@maxistore.ng",
  address: "14 Rumuola Road, Port Harcourt, Rivers State",
  instagram: "https://instagram.com/maxistore.ng",
  tiktok: "https://tiktok.com/@maxistore"
};
```

### Products

Edit the `window.PRODUCTS` array in `assets/js/data.js`.  
Each product object follows this shape:

```js
{
  id: "p001",
  name: "Samsung Galaxy A55 5G – 8GB + 256GB",
  category: "Phones",         // "Phones" | "Laptops" | "Audio" | "Accessories"
  brand: "Samsung",
  price: 487000,
  originalPrice: 520000,      // null if not on sale
  badge: "Sale",              // "New" | "Sale" | "Hot" | null
  inStock: true,
  stockLevel: "in-stock",     // "in-stock" | "low" | "out"
  description: "...",
  specs: ["..."],
  image: "https://...",
  whatsappText: "Hi Maxistore!..."
}
```

### Colors

All colors are defined as CSS custom properties in `assets/css/main.css`:

```css
--color-accent: #0052CC;
--color-whatsapp: #25D366;
--color-bg: #FFFFFF;
--color-surface: #F7F8FA;
/* etc */
```

## How to Run

Open `index.html` in any browser.  
No server, no build step, no setup required.

## License

MIT
