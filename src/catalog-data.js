// RichMerry Catalog Data extracted directly from Richmerry_Catalog.pdf

export const BRAND_INFO = {
  name: "RichMerry",
  tagline: "Premium Chocolates, made with love",
  subheading: "Handcrafted Artisanal Blend • 100% Fresh Small-Batch Quality",
  phones: [
    { display: "8689903043", wa: "918689903043", label: "Primary Order & Enquiry" },
    { display: "89280 33913", wa: "918928033913", label: "Concierge & Corporate" }
  ],
  pricingNote: "Price on request • Custom gifting & corporate packages available"
};

export const CHOCOLATE_TYPES = [
  { id: "all", name: "All Creations", count: 11 },
  { id: "milk", name: "Milk Chocolate", count: 3, desc: "Smooth, creamy and classic" },
  { id: "white", name: "White Chocolate", count: 3, desc: "Delicate, sweet and silky" },
  { id: "dark", name: "Dark Chocolate", count: 3, desc: "Rich, bold and intense" },
  { id: "dual", name: "Dual Blends", count: 2, desc: "Half & half harmony in every piece" }
];

export const SHAPES_INFO = {
  heart: {
    name: "Heart Shape",
    inclusion: "Almond + Kaju",
    desc: "Slow-roasted California almonds & golden Goan cashews embedded in a sculpted heart silhouette."
  },
  square: {
    name: "Square Shape",
    inclusion: "Toasted Coconut",
    desc: "Crisp, fragrant tropical coconut flakes layered inside a modern geometric square block."
  },
  flower: {
    name: "Flower Shape",
    inclusion: "Roasted Hazelnut",
    desc: "Aromatic whole and crushed Turkish hazelnuts encased in a delicate sculpted floral blossom."
  }
};

export const PRODUCTS = [
  // MILK CHOCOLATE
  {
    id: "milk-heart",
    name: "Milk Almond + Kaju",
    type: "milk",
    typeName: "Milk Chocolate",
    shape: "heart",
    shapeName: "Heart Shape",
    inclusions: "Almond + Kaju",
    tagline: "Smooth, creamy and classic",
    tastingNotes: "Warm caramel notes, velvety milk melt, followed by the crisp crunch of slow-roasted almonds and buttery cashews.",
    cocoaPercent: "38% Belgian Cocoa",
    image: "/assets/products/milk_heart_almond_kaju.png",
    thumb: "/assets/products/thumb_milk_heart.png",
    badge: "Bestseller",
    priceTag: "Price on Request"
  },
  {
    id: "milk-square",
    name: "Milk Coconut",
    type: "milk",
    typeName: "Milk Chocolate",
    shape: "square",
    shapeName: "Square Shape",
    inclusions: "Toasted Coconut",
    tagline: "Silky indulgence with tropical texture",
    tastingNotes: "Lush milk chocolate richness balanced with the chewy, naturally sweet aroma of golden toasted coconut flakes.",
    cocoaPercent: "38% Belgian Cocoa",
    image: "/assets/products/milk_square_coconut.png",
    thumb: "/assets/products/thumb_milk_square.png",
    badge: "Classic",
    priceTag: "Price on Request"
  },
  {
    id: "milk-flower",
    name: "Milk Hazelnut",
    type: "milk",
    typeName: "Milk Chocolate",
    shape: "flower",
    shapeName: "Flower Shape",
    inclusions: "Hazelnut",
    tagline: "A floral bloom of roasted praline",
    tastingNotes: "Floral blossom aesthetic delivering roasted nutty warmth, creamy chocolate melt, and an elegant hazelnut finish.",
    cocoaPercent: "38% Belgian Cocoa",
    image: "/assets/products/milk_flower_hazelnut.png",
    thumb: "/assets/products/thumb_milk_flower.png",
    badge: "Signature",
    priceTag: "Price on Request"
  },

  // WHITE CHOCOLATE
  {
    id: "white-heart",
    name: "White Almond + Kaju",
    type: "white",
    typeName: "White Chocolate",
    shape: "heart",
    shapeName: "Heart Shape",
    inclusions: "Almond + Kaju",
    tagline: "Delicate, sweet and silky",
    tastingNotes: "Fragrant vanilla and rich white chocolate accented by salted roasted almond crunch and sweet cashew cream.",
    cocoaPercent: "Ivory White Blend",
    image: "/assets/products/white_heart_almond_kaju.png",
    thumb: "/assets/products/thumb_white_heart.png",
    badge: "Delicate",
    priceTag: "Price on Request"
  },
  {
    id: "white-square",
    name: "White Coconut",
    type: "white",
    typeName: "White Chocolate",
    shape: "square",
    shapeName: "Square Shape",
    inclusions: "Toasted Coconut",
    tagline: "Ivory silk meets tropical bliss",
    tastingNotes: "Sublime ivory chocolate infused with crisp toasted coconut, evoking sunlit beaches and buttery decadence.",
    cocoaPercent: "Ivory White Blend",
    image: "/assets/products/white_square_coconut.png",
    thumb: "/assets/products/thumb_white_square.png",
    badge: "Exotic",
    priceTag: "Price on Request"
  },
  {
    id: "white-flower",
    name: "White Hazelnut",
    type: "white",
    typeName: "White Chocolate",
    shape: "flower",
    shapeName: "Flower Shape",
    inclusions: "Hazelnut",
    tagline: "Silky floral elegance with praline heart",
    tastingNotes: "Gently sweet milk solids and smooth white chocolate melting around a rich core of golden roasted hazelnuts.",
    cocoaPercent: "Ivory White Blend",
    image: "/assets/products/white_flower_hazelnut.png",
    thumb: "/assets/products/thumb_white_flower.png",
    badge: "Artisanal",
    priceTag: "Price on Request"
  },

  // DARK CHOCOLATE
  {
    id: "dark-heart",
    name: "Dark Almond + Kaju",
    type: "dark",
    typeName: "Dark Chocolate",
    shape: "heart",
    shapeName: "Heart Shape",
    inclusions: "Almond + Kaju",
    tagline: "Rich, bold and intense",
    tastingNotes: "Deep, bittersweet 70% dark cocoa notes with earthy roasted undertones, perfectly complemented by dense nuttiness.",
    cocoaPercent: "70% Single Origin Blend",
    image: "/assets/products/dark_heart_almond_kaju.png",
    thumb: "/assets/products/thumb_dark_heart.png",
    badge: "Connoisseur Choice",
    priceTag: "Price on Request"
  },
  {
    id: "dark-square",
    name: "Dark Coconut",
    type: "dark",
    typeName: "Dark Chocolate",
    shape: "square",
    shapeName: "Square Shape",
    inclusions: "Toasted Coconut",
    tagline: "Bold cacao intensity with chewy sweet coconut",
    tastingNotes: "A dramatic contrast between brooding dark cacao tannins and chewy, aromatic roasted coconut shards.",
    cocoaPercent: "70% Single Origin Blend",
    image: "/assets/products/dark_square_coconut.png",
    thumb: "/assets/products/thumb_dark_square.png",
    badge: "Bold",
    priceTag: "Price on Request"
  },
  {
    id: "dark-flower",
    name: "Dark Hazelnut",
    type: "dark",
    typeName: "Dark Chocolate",
    shape: "flower",
    shapeName: "Flower Shape",
    inclusions: "Hazelnut",
    tagline: "A dark blossom of deep roasted praline",
    tastingNotes: "Sophisticated bitterness of dark chocolate harmonized with the natural oils and aroma of whole Turkish hazelnuts.",
    cocoaPercent: "70% Single Origin Blend",
    image: "/assets/products/dark_flower_hazelnut.png",
    thumb: "/assets/products/thumb_dark_flower.png",
    badge: "Chef Pick",
    priceTag: "Price on Request"
  },

  // DUAL BLENDS
  {
    id: "dual-dark-white",
    name: "Dark + White Chocolate",
    type: "dual",
    typeName: "Dual Blend",
    shape: "heart",
    shapeName: "Multi-Shape (Heart / Square / Flower)",
    inclusions: "Almond + Kaju / Coconut / Hazelnut",
    tagline: "Half dark, half white in every piece",
    tastingNotes: "The ultimate duel of opposites: intense, brooding dark chocolate married seamlessly with silky, sweet ivory white chocolate in a single sculpted piece.",
    cocoaPercent: "Dual Harmony Blend",
    image: "/assets/products/dual_dark_white.png",
    thumb: "/assets/products/thumb_dual_dark_white.png",
    badge: "Innovative",
    priceTag: "Price on Request"
  },
  {
    id: "dual-milk-white",
    name: "Milk + White Chocolate",
    type: "dual",
    typeName: "Dual Blend",
    shape: "heart",
    shapeName: "Multi-Shape (Heart / Square / Flower)",
    inclusions: "Almond + Kaju / Coconut / Hazelnut",
    tagline: "Half milk, half white in every piece",
    tastingNotes: "A dual swirl of comforting creamy milk chocolate and fragrant white chocolate that dissolves on your tongue in sheer luxury.",
    cocoaPercent: "Creamy Duo Blend",
    image: "/assets/products/dual_milk_white.png",
    thumb: "/assets/products/thumb_dual_milk_white.png",
    badge: "Crowd Favorite",
    priceTag: "Price on Request"
  }
];

export const GIFT_BOXES = [
  {
    id: "box-6",
    name: "6 Cavity Petite Box",
    capacity: 6,
    dimensions: "3 × 2 Cavity Grid",
    image: "/assets/products/gift_box_9_cavity.png",
    tagline: "An intimate sampler of 6 hand-poured artisanal pieces",
    desc: "A refined rigid presentation box featuring 6 custom gold-foil cavities. Ideal for festive favors, thank-you gifts, and personal tasting.",
    recommendedMix: ["milk-heart", "milk-square", "dark-heart", "dark-flower", "white-heart", "dual-dark-white"],
    priceTag: "Price on Request"
  },
  {
    id: "box-9",
    name: "9 Cavity Signature Box",
    capacity: 9,
    dimensions: "3 × 3 Cavity Grid",
    image: "/assets/products/gift_box_9_cavity.png",
    tagline: "The perfect introduction to the RichMerry 9 Signature Pieces",
    desc: "An exquisite rigid presentation box featuring 9 custom gold-foil cavities. Perfect for intimate gifting, corporate thank-yous, and personal indulgence.",
    recommendedMix: ["milk-heart", "milk-square", "milk-flower", "white-heart", "white-square", "white-flower", "dark-heart", "dark-square", "dark-flower"],
    priceTag: "Price on Request"
  },
  {
    id: "box-12",
    name: "12 Cavity Grand Luxe Box",
    capacity: 12,
    dimensions: "4 × 3 Cavity Grid",
    image: "/assets/products/gift_box_12_cavity.png",
    tagline: "The complete artisanal collection plus signature dual blends",
    desc: "A statement gift box with 12 handcrafted pieces. Accommodates the entire 9 signature pieces plus our exclusive Dark+White and Milk+White creations.",
    recommendedMix: ["milk-heart", "milk-square", "milk-flower", "white-heart", "white-square", "white-flower", "dark-heart", "dark-square", "dark-flower", "dual-dark-white", "dual-milk-white", "dark-heart"],
    priceTag: "Price on Request"
  }
];

export const HAMPERS = [
  {
    id: "hamper-curated",
    name: "Bespoke Celebration Gift Hamper",
    tagline: "A beautiful curated gift hamper for celebratory milestones",
    images: [
      "/assets/products/gift_hamper_1.png",
      "/assets/products/gift_hamper_2.png"
    ],
    desc: "A breathtaking presentation set packed in a rigid keepsake chest tied with satin ribbon. Curated with our finest signature chocolate boxes, artisanal roasted nuts jars, scented festive candle, and custom handwritten message card.",
    features: [
      "Rigid handcrafted presentation keepsake hamper",
      "Choice of 6, 9 or 12 Cavity Artisanal Chocolate Box",
      "Double satin luxury bow & personalized calligraphy card",
      "Custom branding available for weddings & corporate events",
      "Temperature-controlled all-India courier shipping"
    ],
    priceTag: "Price on Request"
  }
];

export const COMPARISON_DATA = [
  {
    feature: "Artisanal Craft & Preparation",
    richmerry: "Freshly hand-poured in small batches (Zero Chemical Preservatives)",
    commercial: "Mass-manufactured on industrial conveyor belts with chemical preservatives",
    winner: true
  },
  {
    feature: "Nut Inclusions & Freshness",
    richmerry: "Slow-roasted whole California Almonds, Goan Cashews & Hazelnuts",
    commercial: "Crushed nut dust, peanut adulterants, or artificial nut essences",
    winner: true
  },
  {
    feature: "Tempering & Texture",
    richmerry: "Handcrafted small-batch tempering for a crisp acoustic snap & velvety melt",
    commercial: "Mass-produced factory conveyor batches with artificial flavorings",
    winner: true
  },
  {
    feature: "Mouthfeel & Aftertaste",
    richmerry: "Smooth, velvety mouthfeel with rich, authentic cocoa-roasted finish",
    commercial: "Heavy sugar cloy designed to mask artificial additives",
    winner: true
  },
  {
    feature: "Presentation & Gifting",
    richmerry: "Luxe rigid keepsake boxes with gold divider trays & bespoke ribbons",
    commercial: "Flimsy disposable foil and plastic shrink wrap",
    winner: true
  },
  {
    feature: "Customization & Freshness",
    richmerry: "Custom-made fresh on order with tailored flavor assortments",
    commercial: "Warehouse-stocked for 6–12 months with synthetic preservatives",
    winner: true
  }
];

export const FAQS = [
  {
    q: "How can I order and customize my chocolate box?",
    a: "You can use our interactive 'Build Your Box' configurator right here on the website! Select your desired box size (6, 9 or 12 cavity), click your favorite pieces, and hit 'Order via WhatsApp'. You will connect directly with us with your exact assortment ready. You can also call us directly at 8689903043 or 89280 33913."
  },
  {
    q: "What makes RichMerry chocolates truly artisanal?",
    a: "Unlike factory-made commercial chocolates that sit on warehouse shelves for months with chemical preservatives, RichMerry chocolates are freshly handcrafted in small batches. We use only premium whole roasted California almonds, Goan cashews, Turkish hazelnuts, and shredded coconut, presenting each piece in bespoke gold-divided keepsake gift boxes."
  },
  {
    q: "Do you cater to corporate gifting and wedding favors?",
    a: "Yes! We specialize in bespoke corporate hampers, festive Diwali/New Year gifts, and luxury wedding favors. We offer customized packaging with your corporate logo, ribbon color matching, and custom flavor assortments. Contact us via WhatsApp for bulk quotation catalogs."
  },
  {
    q: "What is the shelf life and how should they be stored?",
    a: "Our chocolates are freshly prepared without chemical preservatives. For optimal flavor and texture, consume within 90 days. Store in a cool, dry place between 18°C – 22°C (away from direct sunlight and strong odors). Avoid freezing."
  },
  {
    q: "How do you deliver chocolates safely in warm weather?",
    a: "We ship all across India using insulated thermal packaging and reusable ice packs to ensure your chocolates arrive in pristine, temper-perfect condition regardless of the outdoor temperature."
  }
];
