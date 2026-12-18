# Shop Customization Guide — Antigravity Single Source of Truth

This project is a premium, responsive multi-purpose landing page built with React, Vite, and Tailwind CSS.
To customize this site for **ANY shop type** (a restaurant, clothing store, café, salon, local chiya adda, electronics hub, etc.), you only need to modify one file:
👉 **[siteConfig.ts](file:///Volumes/Prajwal%202/SAAS/app/frontend/src/siteConfig.ts)**

All components, layouts, titles, descriptions, theme colors, navigation links, specials, menus, testimonials, maps, and SEO tags are automatically driven by this file.

---

## 🚀 Quick Setup Templates

Here are ready-to-use configurations for different shop types. Simply replace the content of `src/siteConfig.ts` with any of the templates below.

### 1. Clothing Boutique & Apparel Store
```typescript
export const siteConfig = {
  shopName: 'Threads & Trends',
  tagline: 'CURATED MODERN STREETWEAR',
  description: 'Premium everyday streetwear designed and crafted in Kathmandu. Minimalist designs, premium organic fabrics, unisex fits.',
  locationTag: 'DURBAR MARG · KATHMANDU',
  currency: 'NPR',

  phone: '+9779800000000',
  whatsapp: '9779800000000',
  whatsappMessage: 'Hello Threads & Trends, I want to order a product',
  email: 'hello@threadsntrends.com',

  address: 'Durbar Marg (Next to King Way Court), Kathmandu, Nepal',
  hours: 'Open Daily: 10:00 AM – 8:00 PM',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.2!2d85.3160!3d27.7120!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQyJzQzLjIiTiA4NcKwMTgnNTcuNiJF!5e0!3m2!1sen!2snp!4v1700000000000',

  colors: {
    primary: '#1A1A1A',       // Sleek Matte Black
    secondary: '#D4AF37',     // Premium Gold
    accent: '#D4AF37',        // Highlights
    dark: '#0D0D0D',          // Dark panels
    light: '#F5F5F7',         // Clean canvas light grey
    textDark: '#1C1C1E',      // Dark text
    cta: '#25D366',           // WhatsApp Green
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Collection', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ],

  menuTitle: 'NEW ARRIVALS',
  menuSubtitle: 'Premium collection made for maximum comfort and style',
  menuCategories: {
    Hoodies: [
      { name: 'Oversized Sand Hoodie', description: '450 GSM heavy organic cotton hoodie in desert sand colorway', price: 3200 },
      { name: 'Midnight Cargo Hoodie', description: 'Double-lined hood with side zip pockets and utility loop', price: 3500 },
      { name: 'Classic Arch Hoodie', description: 'Embroidered brand logo across chest, vintage washed finish', price: 3000 },
    ],
    Tees: [
      { name: 'Heavyweight Box Tee', description: '280 GSM dry cotton crewneck tee with drop shoulder silhouette', price: 1500 },
      { name: 'Acid Wash Graphic Tee', description: 'Vintage aesthetic print on mineral-washed heavy tee', price: 1650 },
      { name: 'Minimalist Signature Tee', description: 'Subtle high-density micro logo on left chest', price: 1200 },
    ],
    Pants: [
      { name: 'Relaxed Fit Cargo', description: 'Adjustable cuffs, reinforced knees, 6 pocket functional utility cargo', price: 2800 },
      { name: 'Heavy Fleece Joggers', description: 'Tonal drawcords, deep zip-pockets, cuffed hem fleece pants', price: 2200 },
      { name: 'Baggy Denim', description: 'Thick rigid denim with vintage indigo wash and wide fit', price: 3200 },
    ],
    Accessories: [
      { name: 'Corduroy Bucket Hat', description: 'Soft vintage corduroy fabric with embroidered logo', price: 800 },
      { name: 'Ribbed Knit Beanie', description: 'Double-layer warmth with folded cuff signature patch', price: 600 },
      { name: 'Utility Canvas Tote Bag', description: 'Thick raw canvas tote with inner zip compartment', price: 950 },
    ],
  },

  featuredItem: {
    sectionTitle: 'FEATURED DROP',
    badge: 'LIMITED EDITION',
    name: 'Oversized Sand Hoodie',
    description: '450 GSM ultra-dense loopback French Terry. Features dynamic drop shoulder, double-lined hood, and high-density screen print.',
    price: 3200,
    ctaText: 'Order via WhatsApp',
    note: 'Extremely limited stock. Restocks are not planned.',
  },

  aboutTitle: 'OUR ETHOS',
  aboutParagraphs: [
    'Threads & Trends was born in 2024 out of a desire to create high-quality streetwear that competes globally but is proudly designed in Kathmandu.',
    'We prioritize sourcing sustainable organic cottons, utilizing local artisans, and maintaining transparent manufacturing chains. Every drop is crafted in small batches to maintain unmatched quality.',
  ],
  features: [
    { icon: 'Sparkles', title: 'Premium Quality', description: 'Extra-long staple fibers and heavy GSM' },
    { icon: 'ShoppingBag', title: 'Local Craft', description: 'Designed and manufactured in Kathmandu' },
    { icon: 'RefreshCw', title: 'Easy Returns', description: '7-day hassle-free size exchanges' },
    { icon: 'Truck', title: 'Fast Delivery', description: 'Shipped to your doorstep in 48 hours' },
  ],

  testimonialsTitle: 'VOICES OF THE STREET',
  testimonials: [
    { quote: "The weight of the sand hoodie is unbelievable. It fits perfectly and feels like a $150 designer hoodie.", name: 'Aayush S.', location: 'Lalitpur' },
    { quote: "Super clean packaging, fast delivery, and the heavyweight tees are perfect for Kathmandu weather.", name: 'Nikita M.', location: 'Kathmandu' },
    { quote: "Customer support on WhatsApp was extremely helpful in recommending the right size. Will buy again!", name: 'Pranish T.', location: 'Pokhara' },
  ],

  carouselImages: [
    '/images/clothing-1.jpg',
    '/images/clothing-2.jpg',
    '/images/clothing-3.jpg',
  ],

  footerNote: 'Designed and Crafted in Nepal',

  seo: {
    title: 'Threads & Trends - Streetwear Shop Durbar Marg',
    description: 'Threads & Trends - Premium streetwear and clothing shop in Durbar Marg, Kathmandu. Oversized hoodies, heavyweight tees, custom pants.',
    keywords: 'streetwear Kathmandu, clothing store, oversized hoodies, Durbar Marg shopping, fashion Nepal',
    ogTitle: 'Threads & Trends - Streetwear Shop Durbar Marg',
    ogDescription: 'Premium streetwear proudly designed and crafted in Kathmandu.',
  },
};
```

---

### 2. Specialty Café & Bakery
```typescript
export const siteConfig = {
  shopName: 'Brew & Beans',
  tagline: 'ARTISANAL SPECIALTY COFFEE',
  description: 'Single-origin beans roasted weekly, hand-pulled espresso, and daily freshly baked pastries in Jhamsikhel.',
  locationTag: 'JHAMSIKHEL · LALITPUR',
  currency: 'NPR',

  phone: '+9779811111111',
  whatsapp: '9779811111111',
  whatsappMessage: 'Hello Brew & Beans, I want to order some coffee and pastries',
  email: 'info@brewandbeans.com',

  address: 'Jhamsikhel Rd (Opposite British School), Lalitpur, Nepal',
  hours: 'Open Daily: 7:00 AM – 9:00 PM',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.0!2d85.3110!3d27.6790!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjc1OCcyOC44Ik4gODXCsDE4JzM5LjYiRQ!5e0!3m2!1sen!2snp!4v1700000000000',

  colors: {
    primary: '#7F5539',       // Rich Espresso Brown
    secondary: '#B08968',     // Coffee Latte Latte
    accent: '#DDBDF6',        // Soft pastel highlights
    dark: '#1C1613',          // Deep coffee grounds dark color
    light: '#FDF8F5',         // Milky white warm background
    textDark: '#4A3E3D',      // Roasted beans text
    cta: '#25D366',           // WhatsApp Green
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Our Story', href: '#about' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ],

  menuTitle: 'BREW MENU',
  menuSubtitle: 'Handcrafted espresso beverages and fresh baked treats',
  menuCategories: {
    Coffee: [
      { name: 'Pour Over V60', description: 'Single-origin Ethiopian Yirgacheffe with notes of jasmine and citrus', price: 280 },
      { name: 'Flat White', description: 'Double shot of signature house espresso with silky textured micro-foam', price: 240 },
      { name: 'Cold Brew', description: '18-hour slow steeped specialty coffee served over block ice', price: 260 },
      { name: 'Cortado', description: 'Equal parts double espresso and warm milk, rich and balanced', price: 210 },
    ],
    Bakery: [
      { name: 'Almond Croissant', description: 'Flaky twice-baked butter croissant loaded with almond frangipane', price: 320 },
      { name: 'Sourdough Cinnamon Roll', description: 'Warm pillowy roll with organic Ceylon cinnamon and cream cheese glaze', price: 250 },
      { name: 'Dark Chocolate Fudge Brownie', description: 'Dense, fudgy Belgian dark chocolate brownie topped with sea salt', price: 220 },
    ],
  },

  featuredItem: {
    sectionTitle: 'WEEKLY BEANS',
    badge: 'NEW ARRIVAL',
    name: 'Ethiopian Yirgacheffe Pour Over',
    description: 'Light roast single-origin beans prepared via V60. Vibrant floral aroma with distinct hints of blueberry, bergamot, and sweet honey finish.',
    price: 280,
    ctaText: 'Order Coffee & Pastries',
    note: 'Freshly roasted every Tuesday.',
  },

  aboutTitle: 'OUR BEANS',
  aboutParagraphs: [
    'At Brew & Beans, we believe coffee is a journey. We work directly with small farms in Ilam, Nepal and import premium specialty beans from Ethiopia and Colombia.',
    'Every cup is prepared by certified baristas who calibrate grind settings, water temperature, and brew times daily for coffee perfection.',
  ],
  features: [
    { icon: 'Coffee', title: 'Micro-Roasts', description: 'Roasted in small batches to preserve tasting notes' },
    { icon: 'Smile', title: 'Friendly Baristas', description: 'Always happy to talk tasting profiles and origins' },
    { icon: 'Sun', title: 'Cozy Workspace', description: 'High-speed fiber internet & abundant power plugs' },
    { icon: 'Heart', title: 'Direct Trade', description: 'Paying fair premium prices directly to farmers' },
  ],

  testimonialsTitle: 'COFFEE COMMUNITY',
  testimonials: [
    { quote: "Finally, a cafe in Kathmandu that understands specialty extraction. Their V60 is incredible.", name: 'David L.', location: 'Expats Nepal' },
    { quote: "Best workspace in Jhamsikhel. The cinnamon rolls are out of this world. Super friendly staff!", name: 'Riya B.', location: 'Lalitpur' },
  ],

  carouselImages: [
    '/images/cafe-1.jpg',
    '/images/cafe-2.jpg',
  ],

  footerNote: 'Roasted & Brewed with Love',

  seo: {
    title: 'Brew & Beans - Specialty Coffee Jhamsikhel',
    description: 'Brew & Beans Coffee Shop in Jhamsikhel, Lalitpur. Single-origin pour overs, artisan espresso drinks, and fresh croissants.',
    keywords: 'coffee shop Jhamsikhel, specialty coffee Kathmandu, Lalitpur cafe, sourdough bakery, V60 pour over',
    ogTitle: 'Brew & Beans - Specialty Coffee Jhamsikhel',
    ogDescription: 'Experience handcrafted micro-roasted coffee in a cozy Jhamsikhel garden.',
  },
};
```

---

### 3. Chiya Adda / Local Tea Spot
```typescript
export const siteConfig = {
  shopName: 'Chiya Adda',
  tagline: 'MUD-POT MASALA CHIYA',
  description: 'Traditional slow-brewed milk tea cooked in clay pots over embers. Spiced with fresh cardamom, ginger, black pepper, and love.',
  locationTag: 'BASANTAPUR · KATHMANDU',
  currency: 'NPR',

  phone: '+9779822222222',
  whatsapp: '9779822222222',
  whatsappMessage: 'Hello Chiya Adda, I want to order some hot chiya and snacks',
  email: 'chiya@adda.com',

  address: 'Basantapur Square (Behind Shiva Parvati Temple), Kathmandu, Nepal',
  hours: 'Open Daily: 6:00 AM – 10:00 PM',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.4!2d85.3080!3d27.7040!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjc1NDcxNC40Ik4gODXCsDE4JzI4LjgiRQ!5e0!3m2!1sen!2snp!4v1700000000000',

  colors: {
    primary: '#D97706',       // Warm Clay / Amber Orange
    secondary: '#854D0E',     // Deep Tea Color
    accent: '#FBBF24',        // Rich Yellow
    dark: '#271B11',          // Roasted Clay Brown
    light: '#FFFBEB',         // Creamy Tea Surface Warm Light
    textDark: '#451A03',      // Dark Cinnamon Text
    cta: '#25D366',           // WhatsApp Green
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Chiya Menu', href: '#menu' },
    { label: 'Our Story', href: '#about' },
    { label: 'Adda Spot', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ],

  menuTitle: 'CHIYA & SNACKS',
  menuSubtitle: 'Cooked fresh on charcoal, served in biodegradable clay pots (Matka)',
  menuCategories: {
    Chiya: [
      { name: 'Matka Masala Chiya', description: 'Thick creamy milk tea infused with 5 secret spices, cooked in clay mud pots', price: 60 },
      { name: 'Kesar Elaichi Chiya', description: 'Rich milk tea flavored with premium saffron threads and cardamom', price: 90 },
      { name: 'Kalo Chiya (Black)', description: 'Nepali mountain orthodox black tea leaves with fresh ginger and lemon juice', price: 40 },
      { name: 'Butter Tea', description: 'Traditional Himalayan salty butter tea blended hot', price: 100 },
    ],
    Eats: [
      { name: 'Samosa Chat', description: 'Crushed samosas topped with spicy yellow peas gravy, sweet curd, and chutneys', price: 120 },
      { name: 'Aloo Dum & Puri Set', description: 'Spicy Darjeeling-style potato curry served with 3 fluffy puris', price: 140 },
      { name: 'Chiya Biscuit Platter', description: 'Assorted sweet & salty bakery biscuits perfect for dipping in hot chiya', price: 50 },
      { name: 'Gwarchha (Newari Snack)', description: 'Traditional thick pancake made from rice flour and cumin seeds', price: 80 },
    ],
  },

  featuredItem: {
    sectionTitle: 'SIGNATURE BREW',
    badge: 'MUST TRY',
    name: 'Matka Masala Chiya',
    description: 'Our slow-brewed milk tea cooked over authentic charcoal, served in handcrafted clay pots that add a distinct earthy aroma.',
    price: 60,
    ctaText: 'Order Matka Chiya',
    note: 'Mud cups are 100% biodegradable and organic!',
  },

  aboutTitle: 'OUR ADDA',
  aboutParagraphs: [
    'Chiya Adda is more than just a tea shop. It is a community space where ideas are born, friendships are cemented, and conversations flow over steaming hot matkas.',
    'We source our loose orthodox tea leaves from small farmers in Dhankuta and use organic buffalo milk to give our tea its signature rich and creamy texture.',
  ],
  features: [
    { icon: 'Flame', title: 'Charcoal Brewed', description: 'Cooked slowly on hot coal embers for rich flavor infusion' },
    { icon: 'Coffee', title: 'Clay Pots (Matka)', description: 'Served in traditional clay cups that impart an earthy taste' },
    { icon: 'Users', title: 'Adda Culture', description: 'Cozy seating spots designed to foster long conversations' },
    { icon: 'ShieldCheck', title: 'Pure Ingredients', description: '100% organic tea leaves, spices, and fresh milk' },
  ],

  testimonialsTitle: 'ADDA MEMORIES',
  testimonials: [
    { quote: "There is nothing like sipping their Matka Chiya in Basantapur on a rainy evening. Absolutely magical.", name: 'Suman P.', location: 'Kathmandu' },
    { quote: "Authentic mud pot flavor. Reminds me of traditional roadside stalls in Darjeeling. Prices are super honest.", name: 'Karuna K.', location: 'Bhaktapur' },
  ],

  carouselImages: [
    '/images/tea-1.jpg',
    '/images/tea-2.jpg',
  ],

  footerNote: 'Gather, Sip, and Converse',

  seo: {
    title: 'Chiya Adda - Mud-Pot Masala Tea Basantapur',
    description: 'Chiya Adda - Traditional mud pot masala milk tea (Matka Chiya) in Basantapur, Kathmandu. Fresh samosas, tea biscuits, and authentic tea spots.',
    keywords: 'Matka Chiya Kathmandu, masala tea Basantapur, Newari snacks, tea shop Nepal, local hangout spots',
    ogTitle: 'Chiya Adda - Mud-Pot Masala Tea Basantapur',
    ogDescription: 'Gather over charcoal cooked mud-pot tea at the heart of Basantapur Square.',
  },
};
```

---

## 🛠️ Customization Details for Future Agents (Antigravity Reference)

1. **Colors**: Defined dynamically in `siteConfig.colors` and injected into sections. If you change colors, the site immediately adapts its headers, backgrounds, links, highlights, and icons.
2. **Icons**: Icons are dynamically resolved from `lucide-react` using `* as LucideIcons` import (in `About.tsx`). Ensure the feature string matches a valid Lucide icon name (e.g. `Flame`, `ShieldCheck`, `Coffee`, `Sparkles`, `Users`).
3. **Currency & Prices**: Handled dynamically in the Menu and Special sections.
4. **WhatsApp**: The Floating CTA and individual order buttons automatically construct `https://wa.me/[phone]?text=[encodedMessage]` links.
5. **No Code Edits**: To switch shop layouts, **never rewrite the UI code** — simply edit `src/siteConfig.ts` with the new data/colors.
