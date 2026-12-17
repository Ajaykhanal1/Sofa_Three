// Generated catalog data for Sofa Two Kathmandu.
export type Badge = { label: string; tone: "brand" | "sale" | "sky" };

export type Product = {
  id: string;
  vendor: string;
  title: string;
  category: string;
  tags: string[];
  image: string;
  gallery: string[];
  price: number;
  compareAt?: number | null;
  rating: number;
  reviews: number;
  badge?: Badge;
  colors: string[];
  stock: number;
  sku: string;
  featured: boolean;
  description: string;
  details: string[];
  status?: "active" | "inactive";
  updatedAt?: string;
};

export type Collection = {
  name: string;
  slug: string;
  image: string;
  count?: number;
  filter: string;
  id?: string;
  status?: "active" | "inactive";
  createdAt?: string;
  updatedAt?: string;
};

export const site = {
    "seoTitle": "Sofa Two Kathmandu - Sofas, Beds & Wardrobes",
    "seoDescription": "Shop handcrafted sofas, beds, wardrobes and dining furniture in Kathmandu.",
    "hero": {
        "bed": "/images/products/royal-carved-bed-0.webp",
        "main": "/images/home/hero-1.webp",
        "sofa": "/images/products/luxury-l-shape-sofa-set-0.webp",
        "wardrobe": "/images/home/wardrobe-banner.jpg"
    },
    "name": "Sofa Two",
    "email": "info@sofatwokathmandu.com",
    "phone": "+977 9851152589",
    "promos": [
        {
            "off": "30%",
            "image": "/images/home/hero-2.webp",
            "title": "Sofa Week",
            "detail": "Up to 30% off sofa sets"
        },
        {
            "off": "20%",
            "image": "/images/home/hero-3.webp",
            "title": "Royal Collection",
            "detail": "Handcrafted teak furniture"
        },
        {
            "off": "25%",
            "image": "/images/home/bed-banner.webp",
            "title": "Bedroom Refresh",
            "detail": "Beds & mattresses"
        },
        {
            "off": "Extra",
            "image": "/images/home/dining-banner.webp",
            "title": "Dining & Storage",
            "detail": "Sets from Rs. 45,000"
        }
    ],
    "address": "Kathmandu, Nepal",
    "currency": "Rs.",
    "fullName": "Sofa Two Kathmandu",
    "phoneHref": "tel:+9779851152589"
}

export const shopCategories: Omit<Collection, "filter">[] = [
    {
        "name": "Sofa",
        "slug": "sofa",
        "count": 19,
        "image": "/images/categories/category-sofa-0.webp"
    },
    {
        "name": "Bed",
        "slug": "bed",
        "count": 15,
        "image": "/images/categories/category-bed-0.webp"
    },
    {
        "name": "Wardrobe",
        "slug": "wardrobe",
        "count": 20,
        "image": "/images/categories/category-wardrobe-0.webp"
    },
    {
        "name": "Dining Table",
        "slug": "dining-table",
        "count": 8,
        "image": "/images/categories/category-dining-table-0.webp"
    },
    {
        "name": "TV Racks",
        "slug": "tv-racks",
        "count": 12,
        "image": "/images/categories/category-tv-racks-0.webp"
    }
]

export const collections: Collection[] = [
    {
        "name": "Sofa Sets",
        "slug": "sofa-sets",
        "count": 19,
        "image": "/images/products/modern-muda-corner-sofa-set-0.webp",
        "filter": "Sofa"
    },
    {
        "name": "L Shape Sofas",
        "slug": "l-shape-sofas",
        "count": 6,
        "image": "/images/products/l-sofa-0.webp",
        "filter": "L Shape Sofas"
    },
    {
        "name": "Corner Sofas",
        "slug": "corner-sofas",
        "count": 8,
        "image": "/images/products/modern-muda-corner-sofa-set-0.webp",
        "filter": "Corner Sofas"
    },
    {
        "name": "Fabric & Leather",
        "slug": "fabric-leather",
        "count": 1,
        "image": "/images/products/2-seater-reign-leather-sofa-0.webp",
        "filter": "Fabric & Leather"
    },
    {
        "name": "Royal Collection",
        "slug": "royal-collection",
        "count": 24,
        "image": "/images/products/premium-royal-sofa-set-handmade-from-indian-teak-wood-0.webp",
        "filter": "Royal Collection"
    },
    {
        "name": "Beds",
        "slug": "beds",
        "count": 17,
        "image": "/images/products/4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame-0.webp",
        "filter": "Bed"
    },
    {
        "name": "Wooden Beds",
        "slug": "wooden-beds",
        "count": 15,
        "image": "/images/products/4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame-0.webp",
        "filter": "Wooden Beds"
    },
    {
        "name": "Wardrobes",
        "slug": "wardrobes",
        "count": 20,
        "image": "/images/products/apple-design-wardrobe-with-mirror-storage-drawers-0.webp",
        "filter": "Wardrobe"
    },
    {
        "name": "Dining Sets",
        "slug": "dining-sets",
        "count": 8,
        "image": "/images/products/affordable-4-seater-round-wooden-dining-tabl-0.webp",
        "filter": "Dining Table"
    },
    {
        "name": "TV Racks",
        "slug": "tv-racks",
        "count": 12,
        "image": "/images/products/modern-55-inch-wooden-tv-cabinet-0.webp",
        "filter": "TV Racks"
    },
    {
        "name": "Storage & Racks",
        "slug": "storage-racks",
        "count": 11,
        "image": "/images/products/new-dressing-daraz-0.webp",
        "filter": "Storage & Racks"
    },
    {
        "name": "Sale & Offers",
        "slug": "sale-offers",
        "count": 69,
        "image": "/images/products/modern-muda-corner-sofa-set-0.webp",
        "filter": "Sale & Offers"
    }
]

export const categories = collections.map((c) => ({ name: c.name, image: c.image }));

export const products: Product[] = [
    {
        "id": "modern-muda-corner-sofa-set",
        "sku": "MCS-03",
        "tags": [
            "Corner Sofas",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/modern-muda-corner-sofa-set-0.webp",
        "price": 35000,
        "stock": 29,
        "title": "Modern Muda Corner Sofa Set",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 5,
        "vendor": "Sofa Two",
        "details": [
            "🪑 Premium Build Quality: Crafted with a solid local wood frame for long-lasting durability.",
            "🧸 High-Density Foam: Ensures superior comfort and long-term shape retention.",
            "🎨 Dual-Tone Velvet Fabric: Adds a luxurious look with a smooth, soft touch.",
            "🛋️ Space-Saving Corner Design: Perfect for small or large living rooms, maximizing seating space.",
            "🧩 Matching Stools & Cushions: Comes with color-coordinated stools and cushions for a complete aesthetic.",
            "🏡 Modern Yet Local Style: Blends Nepali craftsmanship with a stylish, contemporary design.",
            "🧼 Easy Maintenance: Removable, easy-to-clean velvet fabric for long-term use."
        ],
        "gallery": [
            "/images/products/modern-muda-corner-sofa-set-1.webp",
            "/images/products/modern-muda-corner-sofa-set-2.webp",
            "/images/products/modern-muda-corner-sofa-set-3.webp",
            "/images/products/modern-muda-corner-sofa-set-4.webp"
        ],
        "reviews": 5,
        "category": "Sofa",
        "featured": false,
        "compareAt": null,
        "updatedAt": "2026-12-16T18:52:35.000Z",
        "description": "Luxurious Muda Corner Sofa with matching stools and cushions — handcrafted locally with modern design, high comfort, and durable quality."
    },
    {
        "id": "l-sofa",
        "sku": "LS-01",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/l-sofa-0.webp",
        "price": 60000,
        "stock": 100,
        "title": "L Sofa",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "status": "active",
        "vendor": "Sofa Two",
        "details": [],
        "gallery": [
            "/images/products/l-sofa-1.webp",
            "/images/products/l-sofa-2.webp",
            "/images/products/l-sofa-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 70000,
        "updatedAt": "2026-12-15T17:49:21.000Z",
        "description": "L Sofa – Stylish Comfort with 15-Year WarrantyExperience spacious seating with our premium L Sofa, crafted with high-quality fabric and durable design. Enjoy a 15-year warranty, free delivery in Kathmandu Valley and branch cities, plus nationwide shipping. Grab a Rs. 10,000 discount now! Perfect for modern homes seeking comfort and style."
    },
    {
        "id": "luxury-u-shaped-sofa",
        "sku": "US-05",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "brand",
            "label": "Best Seller"
        },
        "image": "/images/products/luxury-u-shaped-sofa-0.webp",
        "price": 99000,
        "stock": 22,
        "title": "Luxury U-Shaped Sofa",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🧩 Spacious U-Shape Design — Perfect for large living rooms or lounges",
            "⚡ Built-in Charging Plug — Charge your phone or devices easily",
            "☕ Cup Holder Included — Keep your drinks within reach",
            "🪑 Complete Set — 4 stools, 1 table, and 8 premium cushions",
            "🧵 Premium Fabric Upholstery — Soft, durable, and easy to clean",
            "🪵 Solid Wood Frame — Strong structure with 15-year warranty",
            "🪶 High-Density Foam — 10-year warranty for long-lasting comfort",
            "🏡 Modern Dual-Tone Design — Beautiful teal and cream combination",
            "Type: U-Shaped Modular Sofa",
            "Seating Capacity: 8–10 People",
            "Material: Velvet-Linen Fabric & Solid Wood Frame",
            "Color: Teal Green and Cream",
            "Foam Warranty: 10 Years",
            "Wood Warranty: 15 Years",
            "Included Items: Sofa Set, 4 Stools, 1 Center Table, 8 Cushions",
            "Special Features: Charging Plug, Cup Holder, Modular Design"
        ],
        "gallery": [
            "/images/products/luxury-u-shaped-sofa-1.webp",
            "/images/products/luxury-u-shaped-sofa-2.webp",
            "/images/products/luxury-u-shaped-sofa-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": true,
        "compareAt": 120000,
        "description": "Experience luxury and comfort with this U-Shaped Sofa Set featuring 4 stools, 1 center table, 8 soft cushions, built-in charging ports, and cup holders. Comes with a 10-year foam warranty and 15-year wood warranty."
    },
    {
        "id": "luxury-l-shape-sofa-set",
        "sku": "MS-07",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "brand",
            "label": "Best Seller"
        },
        "image": "/images/products/luxury-l-shape-sofa-set-0.webp",
        "price": 80000,
        "stock": 22,
        "title": "Luxury L Shape Sofa Set",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🧩 Modular Design: Easily adjustable to fit any room layout",
            "🪶 High-Density Cushions: Soft, supportive, and long-lasting",
            "🧵 Premium Upholstery: Velvet and linen mix with elegant diamond stitching",
            "🪟 Complete Set: Includes a glass-top center table and two matching ottomans",
            "🏡 Versatile Use: Perfect for living rooms, lounges, or office waiting areas",
            "Shape: L-Shaped Modular Sofa",
            "Seating Capacity: 6–7 people",
            "Frame Material: Solid wood construction",
            "Upholstery: Premium fabric (Velvet & Linen blend)",
            "Color: Grey and Beige",
            "Included Items: 1 Sofa Set, 1 Center Table, 2 Ottomans, 6 Cushions"
        ],
        "gallery": [
            "/images/products/luxury-l-shape-sofa-set-1.webp",
            "/images/products/luxury-l-shape-sofa-set-2.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": true,
        "compareAt": 90000,
        "description": "Upgrade your living space with this Luxury Modular L-Shaped Sofa Set, crafted with premium velvet-linen fabric and high-density foam for ultimate comfort and durability. The elegant grey and beige design includes a glass-top center table and two ottomans, making it perfect for modern homes, lounges, or offices."
    },
    {
        "id": "folding-sofa-bed",
        "sku": "SCB-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/folding-sofa-bed-0.webp",
        "price": 45000,
        "stock": 30,
        "title": "Folding Sofa Bed",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🛏️ Converts easily from sofa to bed in seconds",
            "🪵 Strong and durable wooden frame",
            "🧽 High-density foam cushioning for extra comfort",
            "🪡 Premium fabric ",
            "🧺 Easy to clean and maintain",
            "🎨 Available in multiple colors and sizes",
            "🏠 Ideal for home, office, or studio apartments",
            "🛏️ Available for custom orders — made just the way you want!"
        ],
        "gallery": [
            "/images/products/folding-sofa-bed-1.webp",
            "/images/products/folding-sofa-bed-2.webp",
            "/images/products/folding-sofa-bed-3.webp",
            "/images/products/folding-sofa-bed-4.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 50000,
        "description": "Upgrade your space with this stylish Sofa Cum Bed, designed for comfort and convenience. It easily transforms from a cozy sofa into a spacious bed, making it ideal for small apartments, guest rooms, or modern homes. Built with a sturdy wooden frame and premium foam cushions, this multifunctional piece offers durability, elegance, and relaxation — all in one smart design."
    },
    {
        "id": "affordable-debaan-sofa",
        "sku": "DS-02",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/affordable-debaan-sofa-0.webp",
        "price": 12000,
        "stock": 100,
        "title": "Affordable Debaan Sofa",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [],
        "gallery": [
            "/images/products/affordable-debaan-sofa-1.webp",
            "/images/products/affordable-debaan-sofa-2.webp",
            "/images/products/affordable-debaan-sofa-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 15000,
        "description": "The Debaan Sofa is a stylish, affordable, and customizable 5-seater sofa with a 5-year warranty. Priced at just NPR 12,000, it includes free delivery across Nepal and the option for personalized design, color, and size—even with free home measurement service."
    },
    {
        "id": "new-221-button-barfi-reign-sofa",
        "sku": "BBS-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/new-221-button-barfi-reign-sofa-0.webp",
        "price": 20000,
        "stock": 21,
        "title": "New 221 Button Barfi Reign Sofa",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✔️ 5-Seater Capacity – Perfect for a family or living room",
            "✔️ Button Barfi Tufted Design – Premium, timeless and luxurious look",
            "✔️ High-Quality Reign Leather – Durable, smooth, and long-lasting",
            "✔️ Customizable Material Option – Can be made in fabric upon order",
            "✔️ Comfortable Cushioning – Soft, supportive premium foam",
            "✔️ Elegant White Finish – Brightens and enhances room aesthetics",
            "✔️ Strong Build Quality – Designed for long-term use"
        ],
        "gallery": [
            "/images/products/new-221-button-barfi-reign-sofa-1.webp",
            "/images/products/new-221-button-barfi-reign-sofa-2.webp",
            "/images/products/new-221-button-barfi-reign-sofa-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 25000,
        "description": "A premium 5-seater white button-barfi sofa made with high-quality Reign leather. Stylish, durable, and customizable in fabric upon order."
    },
    {
        "id": "luxury-heavy-5-seater-sofa",
        "sku": "5SS-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/luxury-heavy-5-seater-sofa-0.webp",
        "price": 70000,
        "stock": 2,
        "title": "Luxury Heavy 5-Seater Sofa",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪑 Type: 221 Luxury Heavy Sofa (5-Seater)",
            "🛋️ Seating Capacity: 2 + 2 + 1",
            "🛠️ Construction: Solid hardwood frame with high-density premium foam",
            "🇮🇳 Origin: Expertly handcrafted by skilled Indian artisans",
            "🧵 Upholstery: Soft-touch premium fabric (custom color options available)",
            "🪵 Warranty:15 years on wood structure",
            "10 years on foam durability",
            "No warranty on fabric",
            "🚚 Delivery: Free delivery available in all branch locations",
            "⚙️ Customization: Order-based production — available in multiple colors and fabric types"
        ],
        "gallery": [
            "/images/products/luxury-heavy-5-seater-sofa-1.webp",
            "/images/products/luxury-heavy-5-seater-sofa-2.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 75000,
        "description": "Add a touch of timeless elegance to your home with the 221 Luxury Heavy 5-Seater Sofa — beautifully handcrafted, built to last, and designed for luxurious comfort."
    },
    {
        "id": "221-double-bag-sofa",
        "sku": "DBS",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/221-double-bag-sofa-0.webp",
        "price": 24000,
        "stock": 15,
        "title": "221 Double-Bag Sofa",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✔ 5-Seater Set (2 + 2 + 1 Design)",
            "✔ Premium Long-Lasting Fabric Material",
            "✔ Double-Bag Cushion Design for Extra Comfort",
            "✔ Thick Foam Padding & Strong Wooden Frame",
            "✔ Spacious and Comfortable for 5 Adults",
            "✔ Modern & Elegant Look Suitable for Any Interior",
            "✔ Easy to Clean and Maintain",
            "✔ Available in Reign/Royal Material on Order",
            "✔ Fully Customizable Color and Fabric Options"
        ],
        "gallery": [
            "/images/products/221-double-bag-sofa-1.webp",
            "/images/products/221-double-bag-sofa-2.webp",
            "/images/products/221-double-bag-sofa-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 28000,
        "description": "A premium 5-seater double-bag sofa set made with high-quality fabric, offering extra comfort, durability, and a modern elegant look. Customizable on order."
    },
    {
        "id": "221-design-putali-5-seater-sofa-set",
        "sku": "PS-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "brand",
            "label": "Best Seller"
        },
        "image": "/images/products/221-design-putali-5-seater-sofa-set-0.webp",
        "price": 22000,
        "stock": 10,
        "title": "221 Design Putali 5-Seater Sofa Set",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "5-Seater Set – (2 + 2 + 1 modern design)",
            "Premium Long-Lasting Fabric with elegant Putali pattern",
            "Double-Bag Cushion Design for enhanced comfort & support",
            "Thick Foam Padding for a soft and comfortable seating experience",
            "Strong Wooden Frame ensuring durability and stability",
            "Spacious Layout – comfortable for 5 adults",
            "Modern & Elegant Look suitable for any interior décor",
            "Easy to Clean & Maintain",
            "Available in Reign/Royal Material upon order",
            "Fully Customizable in fabric, reign, color & design"
        ],
        "gallery": [
            "/images/products/221-design-putali-5-seater-sofa-set-1.webp",
            "/images/products/221-design-putali-5-seater-sofa-set-2.webp",
            "/images/products/221-design-putali-5-seater-sofa-set-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": true,
        "compareAt": 24000,
        "description": "Premium 221 Design Putali 5-Seater Sofa Set with double-bag cushions, thick foam, and a strong wooden frame. Elegant design, customizable material options, and perfect for modern interiors."
    },
    {
        "id": "5-seater-salman-sofa",
        "sku": "SS-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/5-seater-salman-sofa-0.webp",
        "price": 16000,
        "stock": 10,
        "title": "5-Seater Salman Sofa",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "5-Seater Set – (2 + 2 + 1 configuration)",
            "Premium Long-Lasting Fabric Material",
            "Double-Bag Cushion Design for advanced comfort",
            "Thick Foam Padding for soft, supportive seating",
            "Strong Wooden Frame ensuring durability",
            "Spacious Seating Space for 5 adults",
            "Modern & Elegant Salman Design",
            "Easy to Clean & Maintain",
            "Available in Reign/Royal Material on order",
            "Fully Customizable Color & Fabric Options"
        ],
        "gallery": [
            "/images/products/5-seater-salman-sofa-1.webp",
            "/images/products/5-seater-salman-sofa-2.webp",
            "/images/products/5-seater-salman-sofa-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 20000,
        "description": "Premium 221 Design Salman 5-Seater Sofa with double-bag cushions, premium fabric, strong wooden frame, and full customization options. Ideal for modern interiors."
    },
    {
        "id": "2-seater-reign-leather-sofa",
        "sku": "2S",
        "tags": [
            "Fabric & Leather",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/2-seater-reign-leather-sofa-0.webp",
        "price": 10000,
        "stock": 10,
        "title": "2-Seater Reign Leather Sofa",
        "colors": [
            "oklch(0.42 0.12 30)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✔️ 2-Seater Capacity – Comfortable seating for two adults",
            "✔️ Reign Leather Upholstery – High-quality, long-lasting, and easy to clean",
            "✔️ Modern & Minimalist Design – Blends well with any interior theme",
            "✔️ Premium Foam Padding – Provides excellent bounce and long-term comfort",
            "✔️ Sturdy Build Quality – Ensures reliability for everyday use",
            "✔️ Low-Maintenance Surface – Simple to wipe and maintain"
        ],
        "gallery": [
            "/images/products/2-seater-reign-leather-sofa-1.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 14000,
        "description": "A stylish and durable 2-seater sofa made from premium Reign leather, offering comfortable seating for two and a modern look perfect for any room."
    },
    {
        "id": "premium-royal-sofa-set-handmade-from-indian-teak-wood",
        "sku": "RS-03",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/premium-royal-sofa-set-handmade-from-indian-teak-wood-0.webp",
        "price": 600000,
        "stock": 25,
        "title": "Premium Royal Sofa Set – Handmade from Indian Teak Wood",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪵 Material: High-quality Indian Teak Wood (strong and termite-resistant)",
            "🛋️ Design: Classic royal carving with premium floral fabric upholstery",
            "🧵 Cushioning: High-density foam for lasting comfort",
            "✨ Warranty: 20 years on wood structure",
            "🚚 Delivery: Free delivery available all over Nepal",
            "🏡 Ideal for: Living rooms, villas, hotels, and reception areas",
            "🎨 Finish: Hand-polished glossy wooden finish for a luxurious look"
        ],
        "gallery": [
            "/images/products/premium-royal-sofa-set-handmade-from-indian-teak-wood-1.webp",
            "/images/products/premium-royal-sofa-set-handmade-from-indian-teak-wood-2.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 650000,
        "description": "Elegant Royal Sofa Set made from premium Indian Teak Wood with 20-year warranty. Durable, luxurious, and includes free delivery across Nepal."
    },
    {
        "id": "local-corner-sofa-set",
        "sku": "MCS-02",
        "tags": [
            "Corner Sofas",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "brand",
            "label": "Best Seller"
        },
        "image": "/images/products/local-corner-sofa-set-0.webp",
        "price": 35000,
        "stock": 100,
        "title": "Local Corner Sofa Set",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ 10-Year Warranty – In case the foam compresses or the wooden structure breaks within the warranty period, we offer free repair or exchange.",
            "✅ Free Delivery – Enjoy free delivery within the Kathmandu Valley and cities where our branches are located. We also offer nationwide delivery across Nepal.",
            "✅ Design & Color Customization – Available in your preferred design and color.",
            "✅ Size & Shape as Per Your Space – We can custom-make the sofa based on your room size or layout.🔸 If you want a sofa that matches your home's interior design, our experienced carpenter will visit your home for measurements free of cost.",
            "✅ High Quality Build – Made using durable wood, high-density foam, and top-quality fabric.",
            "🔸 Specially crafted to suit both traditional and modern Nepali home interiors.",
            "🔸 Perfect for family gatherings with its comfortable L-shaped design.",
            "🔸 Easy-to-clean fabric and robust frame ensure longevity.",
            "🔸 Affordable price with premium quality and service.",
            "🔸 Convertible designs available – including L-shape, U-shape, or modular forms as needed."
        ],
        "gallery": [
            "/images/products/local-corner-sofa-set-1.webp",
            "/images/products/local-corner-sofa-set-2.webp",
            "/images/products/local-corner-sofa-set-3.webp",
            "/images/products/local-corner-sofa-set-4.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": true,
        "compareAt": 40000,
        "description": "Muda Corner Sofa (Local Sofa) – A high-quality, customizable sofa perfect for Nepali homes. Comes with a 10-year warranty, free delivery in Kathmandu Valley and branch cities, and nationwide delivery. Available in your choice of design, color, and size, with free home visit for measurements. Built with strong wood and premium fabric for long-lasting comfort and style."
    },
    {
        "id": "l-sofa-creamy-design",
        "sku": "LS-02",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "brand",
            "label": "Best Seller"
        },
        "image": "/images/products/l-sofa-creamy-design-0.webp",
        "price": 60000,
        "stock": 99,
        "title": "L Sofa - Creamy Design",
        "colors": [
            "oklch(0.94 0.01 90)",
            "oklch(0.78 0.04 80)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [],
        "gallery": [
            "/images/products/l-sofa-creamy-design-1.webp",
            "/images/products/l-sofa-creamy-design-2.webp",
            "/images/products/l-sofa-creamy-design-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": true,
        "compareAt": 70000,
        "description": "Experience spacious seating with our premium L Sofa, crafted with high-quality fabric and durable design. Enjoy a 15-year warranty, free delivery in Kathmandu Valley and branch cities, plus nationwide shipping. Grab a Rs. 10,000 discount now! Perfect for modern homes seeking comfort and style."
    },
    {
        "id": "u-luxury-sofa",
        "sku": "US-01",
        "tags": [
            "L Shape Sofas",
            "Corner Sofas",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/u-luxury-sofa-0.webp",
        "price": 99000,
        "stock": 100,
        "title": "U Luxury Sofa",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ Free Delivery Across Nepal – Kathmandu, Pokhara, Biratnagar & more",
            "✅ 15-Years Warranty – Covers both foam and wood structure",
            "✅ Free Center Table Included",
            "✅ 8 Soft Cushions – Free",
            "✅ 4 Strong Mudas (Stools) – Free",
            "✅ Free Repair or Exchange for foam or wood issues within 15 years"
        ],
        "gallery": [
            "/images/products/u-luxury-sofa-1.webp",
            "/images/products/u-luxury-sofa-2.webp",
            "/images/products/u-luxury-sofa-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 120000,
        "description": "Get a stylish U-shaped sofa with free table, 8 cushions, and 4 mudas. Enjoy free repair or exchange on foam and wood issues for up to 15 years. Nationwide delivery across Nepal!"
    },
    {
        "id": "luxury-modular-sofa",
        "sku": "MS-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/luxury-modular-sofa-0.webp",
        "price": 80000,
        "stock": 100,
        "title": "Luxury Modular Sofa",
        "colors": [
            "oklch(0.72 0.01 260)",
            "oklch(0.35 0.01 260)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Customizable Layouts: Arrange the sofa the way you want – L-shape, U-shape, or detached sections.",
            "Space-Smart Design: Ideal for both compact and large rooms.",
            "Modern Aesthetic: Clean lines and neutral tones suit every interior.",
            "Comfort for All: Designed for long hours of relaxation, hosting, or lounging."
        ],
        "gallery": [
            "/images/products/luxury-modular-sofa-1.webp",
            "/images/products/luxury-modular-sofa-2.webp",
            "/images/products/luxury-modular-sofa-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 85000,
        "description": "Modular Sofa – Smart Comfort with 15-Year WarrantyEnjoy premium seating with our Modular Sofa, made from high-quality fabric and hardwood.✔️ 15-Year Warranty (foam & wood damage covered)✔️ Free Delivery in Kathmandu Valley & Branch Cities✔️ All Nepal Delivery Available✔️ Rs. 10,000 Discount – Limited Time!Flexible, stylish, and built to last — perfect for modern homes."
    },
    {
        "id": "modern-convertible-sofa-cum-bed-durable-wood-foam",
        "sku": "SCB-03",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-0.webp",
        "price": 45000,
        "stock": 20,
        "title": "Modern Convertible Sofa Cum Bed – Durable Wood & Foam",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🛏️ Converts easily from sofa to bed in seconds",
            "🪵 Strong and durable wooden frame",
            "🧽 High-density foam cushioning for extra comfort",
            "🪡 Premium fabric ",
            "🧺 Easy to clean and maintain",
            "🎨 Available in multiple colors and sizes",
            "🏠 Ideal for home, office, or studio apartments",
            "🛏️ Available for custom orders — made just the way you want!"
        ],
        "gallery": [
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-1.webp",
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-2.webp",
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-3.webp",
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-4.webp",
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-5.webp",
            "/images/products/modern-convertible-sofa-cum-bed-durable-wood-foam-6.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 50000,
        "description": "Upgrade your space with this stylish Sofa Cum Bed, designed for comfort and convenience. It easily transforms from a cozy sofa into a spacious bed, making it ideal for small apartments, guest rooms, or modern homes. Built with a sturdy wooden frame and premium foam cushions, this multifunctional piece offers durability, elegance, and relaxation — all in one smart design."
    },
    {
        "id": "debaan-budget-sofa",
        "sku": "DS-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/debaan-budget-sofa-0.webp",
        "price": 12000,
        "stock": 100,
        "title": "Debaan Budget Sofa",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [],
        "gallery": [
            "/images/products/debaan-budget-sofa-1.webp",
            "/images/products/debaan-budget-sofa-2.webp",
            "/images/products/debaan-budget-sofa-3.webp"
        ],
        "reviews": 0,
        "category": "Sofa",
        "featured": false,
        "compareAt": 15000,
        "description": "The Debaan Sofa is a stylish, affordable, and customizable 5-seater sofa with a 5-year warranty. Priced at just NPR 12,000, it includes free delivery across Nepal and the option for personalized design, color, and size—even with free home measurement service."
    },
    {
        "id": "4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame",
        "sku": "LBD-01",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame-0.webp",
        "price": 13000,
        "stock": 30,
        "title": "4x6 Apple Design Low Bed – Cheapest Modern Wooden Bed Frame",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Size: 4 feet x 6 feet (Standard Single/Small Double Bed)",
            "Material: Durable engineered wood with laminated finish",
            "Design: Modern Apple logo pattern on headboard and side panels",
            "Style: Low-height structure for a minimal, sleek look",
            "Color: Rich woodgrain polish with smooth surface",
            "Easy to clean and maintain",
            "Perfect for bedrooms, guest rooms, or hostels",
            "Cheapest price guaranteed!"
        ],
        "gallery": [
            "/images/products/4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame-1.webp",
            "/images/products/4x6-apple-design-low-bed-cheapest-modern-wooden-bed-frame-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 15000,
        "description": "Upgrade your bedroom with this stylish 4x6 Apple Design Low Bed. Crafted with a sleek wooden finish, it combines modern aesthetics with affordability — perfect for those seeking a budget-friendly yet elegant bed frame."
    },
    {
        "id": "modern-apple-design-single-low-bed",
        "sku": "LBS-01",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/modern-apple-design-single-low-bed-0.webp",
        "price": 10000,
        "stock": 25,
        "title": "Modern Apple Design Single Low Bed",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Elegant low-profile modern design",
            "Crafted from high-quality laminated engineered wood",
            "Distinctive Apple logo design on headboard & footboard",
            "Smooth surface and easy-to-clean finish",
            "Space-saving and sturdy single-size bed",
            "Minimalist look ideal for modern bedrooms",
            "Easy to assemble and maintain"
        ],
        "gallery": [
            "/images/products/modern-apple-design-single-low-bed-1.webp",
            "/images/products/modern-apple-design-single-low-bed-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 13000,
        "description": "Stylish single low bed with Apple logo design. Made from durable laminated wood with a minimalist modern look — perfect for compact bedrooms."
    },
    {
        "id": "premium-indian-board-bed",
        "sku": "DSB-01",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/premium-indian-board-bed-0.webp",
        "price": 60000,
        "stock": 25,
        "title": "Premium Indian Board Bed",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Type: Double Storage Bed",
            "Material: High-quality Indian Board",
            "Design: Modern two-tone style with geometric detailing",
            "Storage: Spacious under-bed compartments for clothes, bedding & essentials",
            "Finish: Smooth laminated surface, scratch-resistant",
            "Durability: Strong frame with 10-year warranty",
            "Maintenance: Easy to clean and long-lasting",
            "Ideal For: Bedrooms, family homes, apartments"
        ],
        "gallery": [
            "/images/products/premium-indian-board-bed-1.webp",
            "/images/products/premium-indian-board-bed-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 70000,
        "description": "Stylish and durable double storage bed made from premium Indian board. Features a modern two-tone design, strong build, and 10-year warranty for lasting comfort."
    },
    {
        "id": "premium-pure-sisau-king-size-bed",
        "sku": "KSB",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/premium-pure-sisau-king-size-bed-0.webp",
        "price": 70000,
        "stock": 25,
        "title": "Premium Pure Sisau King Size Bed",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Made from 100% Pure Solid Sisau Wood",
            "King Size Dimensions: 7.5ft (Length) x 6.5ft (Width)",
            "Handcrafted carved design on headboard & footboard",
            "Upholstered leather headrest for comfort and elegance",
            "Strong, sturdy structure for long-term durability",
            "Elegant wood grain finish with natural polish",
            "Eco-friendly, termite-resistant, and moisture-protected",
            "Ideal for luxury and traditional home interiors"
        ],
        "gallery": [
            "/images/products/premium-pure-sisau-king-size-bed-1.webp",
            "/images/products/premium-pure-sisau-king-size-bed-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 75000,
        "description": "Handcrafted 100% Pure Sisau wood king-size bed with elegant carved design and upholstered headrest. Durable, stylish, and built for long-lasting luxury."
    },
    {
        "id": "pure-sisau-wooden-queen-size-bed",
        "sku": "QSB",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/pure-sisau-wooden-queen-size-bed-0.webp",
        "price": 70000,
        "stock": 25,
        "title": "Pure Sisau Wooden Queen Size Bed",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Crafted from 100% pure Sisau solid wood",
            "Elegant hand-carved headboard and footboard design",
            "Premium natural polish highlighting rich wood texture",
            "Comfortable upholstered headrest",
            "Highly durable and termite-resistant",
            "Strong, stable, and long-lasting construction",
            "Spacious 5.5ft x 6.5ft Queen size",
            "Perfect for classic and modern interiors alike"
        ],
        "gallery": [
            "/images/products/pure-sisau-wooden-queen-size-bed-1.webp",
            "/images/products/pure-sisau-wooden-queen-size-bed-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 75000,
        "description": "Handcrafted pure Sisau wood queen-size bed with carved design and soft headrest. Strong, elegant, and built to last — perfect for your dream bedroom."
    },
    {
        "id": "premium-royal-bed",
        "sku": "RB-01",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "brand",
            "label": "Best Seller"
        },
        "image": "/images/products/premium-royal-bed-0.webp",
        "price": 90000,
        "stock": 99,
        "title": "Premium Royal Bed",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪵 Premium Hardwood Construction – Built to last for generations with a solid, durable wooden frame.",
            "🎨 Hand-Carved Detailing – Intricate traditional motifs carved by master artisans.",
            "👑 High Headboard Design – Offers regal aesthetics and cushioned back support.",
            "✨ Gold or Silver Leaf Accents – Luxurious metallic touches for a royal finish.",
            "🛏️ Luxury Mattress Compatibility – Supports high-quality, thick mattresses for optimal comfort.",
            "🧵 Upholstered Panels – Headboard and footboard include fabric or leather upholstery options.",
            "🛠️ Customizable Sizes & Finishes – Available in King, Queen, or custom dimensions with various finish choices.",
            "🏛️ Perfect for Classic or Contemporary Interiors – Blends well with both traditional and modern luxury décor."
        ],
        "gallery": [
            "/images/products/premium-royal-bed-1.webp",
            "/images/products/premium-royal-bed-2.webp",
            "/images/products/premium-royal-bed-3.webp",
            "/images/products/premium-royal-bed-4.webp",
            "/images/products/premium-royal-bed-5.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": true,
        "compareAt": 100000,
        "description": "Royal Bed – Elegant. Majestic. Timeless.Crafted from premium hardwood with hand-carved details and luxurious finishes, the Royal Bed brings a touch of regal elegance to any bedroom. Featuring a grand upholstered headboard, gold or silver accents, and customizable sizes, it combines classic craftsmanship with modern comfort — the perfect throne for your dreams."
    },
    {
        "id": "premium-double-storage-bed",
        "sku": "DSB-02",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/premium-double-storage-bed-0.webp",
        "price": 60000,
        "stock": 20,
        "title": "Premium Double Storage Bed",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Strong and durable engineered board construction",
            "Dual-top lift storage for organized living",
            "Elegant dark wood finish with floral metal detailing",
            "Ergonomic headboard for comfort and style",
            "Termite and moisture-resistant body",
            "Suitable for modern bedrooms, apartments, and guest rooms"
        ],
        "gallery": [
            "/images/products/premium-double-storage-bed-1.webp",
            "/images/products/premium-double-storage-bed-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 65000,
        "description": "Elegant double storage bed made from durable engineered board. Features dual lift storage, stylish detailing, and a smooth wooden finish — perfect for modern homes."
    },
    {
        "id": "premium-wooden-bed",
        "sku": "QS-01",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/premium-wooden-bed-0.webp",
        "price": 44000,
        "stock": 20,
        "title": "Premium Wooden Bed",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "High-Quality Mixed Wood Construction:Made from durable and strong mixed woods, this bed offers excellent strength and long-lasting performance. The quality materials ensure minimal wear and tear over time.",
            "Elegant and Timeless Design:The design suits both modern and traditional interiors, making it a perfect choice for bedrooms in homes, hotels, and guest houses.",
            "Spacious Structure:The bed is designed with enough space to provide maximum comfort for a good night's sleep. Ideal for individuals, couples, or guests.",
            "Smooth Finish and Craftsmanship:Carefully crafted with attention to detail, the bed has a fine finish that enhances its overall aesthetic appeal and adds elegance to any room.",
            "Sturdy and Stable Frame:The strong base ensures stability and safety, reducing noise or movement while sleeping.",
            "Free Delivery Service:Enjoy the convenience of free delivery right to your doorstep, saving you time and extra cost.",
            "Multi-purpose Use:Whether for personal use at home, commercial use in hotels, or for accommodating guests in a guest house, this bed fits all purposes seamlessly."
        ],
        "gallery": [
            "/images/products/premium-wooden-bed-1.webp",
            "/images/products/premium-wooden-bed-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 47000,
        "description": "Spacious and durable wooden bed made with premium mixed woods. Ideal for homes, hotels, or guest houses. Free delivery included."
    },
    {
        "id": "luxury-royal-bed",
        "sku": "RB-02",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/luxury-royal-bed-0.webp",
        "price": 90000,
        "stock": 5,
        "title": "Luxury Royal Bed",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪵 Premium Hardwood Construction – Built to last for generations with a solid, durable wooden frame.",
            "🎨 Hand-Carved Detailing – Intricate traditional motifs carved by master artisans.",
            "👑 High Headboard Design – Offers regal aesthetics and cushioned back support.",
            "✨ Gold or Silver Leaf Accents – Luxurious metallic touches for a royal finish.",
            "🛏️ Luxury Mattress Compatibility – Supports high-quality, thick mattresses for optimal comfort.",
            "🧵 Upholstered Panels – Headboard and footboard include fabric or leather upholstery options.",
            "🛠️ Customizable Sizes & Finishes – Available in King, Queen, or custom dimensions with various finish choices.",
            "🏛️ Perfect for Classic or Contemporary Interiors – Blends well with both traditional and modern luxury décor."
        ],
        "gallery": [
            "/images/products/luxury-royal-bed-1.webp",
            "/images/products/luxury-royal-bed-2.webp",
            "/images/products/luxury-royal-bed-3.webp",
            "/images/products/luxury-royal-bed-4.webp",
            "/images/products/luxury-royal-bed-5.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 100000,
        "description": "Royal Bed – Elegant. Majestic. Timeless.Crafted from premium hardwood with hand-carved details and luxurious finishes, the Royal Bed brings a touch of regal elegance to any bedroom. Featuring a grand upholstered headboard, gold or silver accents, and customizable sizes, it combines classic craftsmanship with modern comfort — the perfect throne for your dreams."
    },
    {
        "id": "elegant-hydraulic-storage-double-bed",
        "sku": "DSB-03",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/elegant-hydraulic-storage-double-bed-0.webp",
        "price": 70000,
        "stock": 15,
        "title": "Elegant Hydraulic Storage Double Bed",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [],
        "gallery": [
            "/images/products/elegant-hydraulic-storage-double-bed-1.webp",
            "/images/products/elegant-hydraulic-storage-double-bed-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 80000,
        "description": "Modern hydraulic double bed made from premium Indian teak board. Features large under-bed storage, elegant design, and a 10-year structural warranty."
    },
    {
        "id": "luxury-white-royal-bed",
        "sku": "RB-03",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/luxury-white-royal-bed-0.webp",
        "price": 90000,
        "stock": 4,
        "title": "Luxury White Royal Bed",
        "colors": [
            "oklch(0.94 0.01 90)",
            "oklch(0.78 0.04 80)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪵 Premium Hardwood Construction – Built to last for generations with a solid, durable wooden frame.",
            "🎨 Hand-Carved Detailing – Intricate traditional motifs carved by master artisans.",
            "👑 High Headboard Design – Offers regal aesthetics and cushioned back support.",
            "✨ Gold or Silver Leaf Accents – Luxurious metallic touches for a royal finish.",
            "🛏️ Luxury Mattress Compatibility – Supports high-quality, thick mattresses for optimal comfort.",
            "🧵 Upholstered Panels – Headboard and footboard include fabric or leather upholstery options.",
            "🛠️ Customizable Sizes & Finishes – Available in King, Queen, or custom dimensions with various finish choices.",
            "🏛️ Perfect for Classic or Contemporary Interiors – Blends well with both traditional and modern luxury décor."
        ],
        "gallery": [
            "/images/products/luxury-white-royal-bed-1.webp",
            "/images/products/luxury-white-royal-bed-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 100000,
        "description": "Royal Bed – Elegant. Majestic. Timeless.Crafted from premium hardwood with hand-carved details and luxurious finishes, the Royal Bed brings a touch of regal elegance to any bedroom. Featuring a grand upholstered headboard, gold or silver accents, and customizable sizes, it combines classic craftsmanship with modern comfort — the perfect throne for your dreams."
    },
    {
        "id": "modern-design-double-storage-bed",
        "sku": "DSB-03-1",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/modern-design-double-storage-bed-0.webp",
        "price": 45000,
        "stock": 10,
        "title": "Modern Design Double Storage Bed",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✔ Size: 5×6.5 feet (Standard Double Size)",
            "✔ Premium Upholstered Design with luxurious padded headboard",
            "✔ Large Under-Storage Space for clothes, quilts & bedroom essentials",
            "✔ Durable Wooden Structure for long-lasting stability",
            "✔ Two Side Boxes (Optional): Used for decoration, sold separately",
            "✔ Mattress Sold Separately",
            "✔ Smooth & Modern Finish suitable for any interior décor",
            "✔ Easy to Clean & Maintain"
        ],
        "gallery": [
            "/images/products/modern-design-double-storage-bed-1.webp",
            "/images/products/modern-design-double-storage-bed-2.webp",
            "/images/products/modern-design-double-storage-bed-3.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 65000,
        "description": "Modern 5×6.5 ft double bed with spacious storage, premium upholstered design, and stylish headboard. Side boxes and mattress must be purchased separately."
    },
    {
        "id": "royal-carved-bed",
        "sku": "RB-04",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/royal-carved-bed-0.webp",
        "price": 90000,
        "stock": 5,
        "title": "Royal Carved Bed",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪵 Premium Hardwood Construction – Built to last for generations with a solid, durable wooden frame.",
            "🎨 Hand-Carved Detailing – Intricate traditional motifs carved by master artisans.",
            "👑 High Headboard Design – Offers regal aesthetics and cushioned back support.",
            "🛏️ Luxury Mattress Compatibility – Supports high-quality, thick mattresses for optimal comfort.",
            "🧵 Upholstered Panels – Headboard and footboard include fabric or leather upholstery options.",
            "🛠️ Customizable Sizes & Finishes – Available in King, Queen, or custom dimensions with various finish choices.",
            "🏛️ Perfect for Classic or Contemporary Interiors – Blends well with both traditional and modern luxury décor."
        ],
        "gallery": [
            "/images/products/royal-carved-bed-1.webp",
            "/images/products/royal-carved-bed-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 100000,
        "description": "Royal Bed – Elegant. Majestic. Timeless.Crafted from premium hardwood with hand-carved details and luxurious finishes, the Royal Bed brings a touch of regal elegance to any bedroom. Featuring a grand upholstered headboard, gold or silver accents, and customizable sizes, it combines classic craftsmanship with modern comfort — the perfect throne for your dreams."
    },
    {
        "id": "white-color-luxury-bed",
        "sku": "DSB-04",
        "tags": [
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/white-color-luxury-bed-0.webp",
        "price": 45000,
        "stock": 10,
        "title": "White Color Luxury Bed",
        "colors": [
            "oklch(0.94 0.01 90)",
            "oklch(0.78 0.04 80)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✔ Size: 5×6.5 feet (Standard Double Size)",
            "✔ Premium Upholstered Design with luxurious padded headboard",
            "✔ Large Under-Storage Space for clothes, quilts & bedroom essentials",
            "✔ Durable Wooden Structure for long-lasting stability",
            "✔ Two Side Boxes (Optional): Used for decoration, sold separately",
            "✔ Mattress Sold Separately",
            "✔ Smooth & Modern Finish suitable for any interior décor",
            "✔ Easy to Clean & Maintain"
        ],
        "gallery": [
            "/images/products/white-color-luxury-bed-1.webp",
            "/images/products/white-color-luxury-bed-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 65000,
        "description": "Modern 5×6.5 ft double bed with spacious storage, premium upholstered design, and stylish headboard. Side boxes and mattress must be purchased separately."
    },
    {
        "id": "teak-wood-royal-bed-king-size",
        "sku": "RB-05",
        "tags": [
            "Royal Collection",
            "Wooden Beds",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/teak-wood-royal-bed-king-size-0.webp",
        "price": 170000,
        "stock": 2,
        "title": "Teak Wood Royal Bed - King Size",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪵 Premium Hardwood Construction – Built to last for generations with a solid, durable wooden frame.",
            "🎨 Hand-Carved Detailing – Intricate traditional motifs carved by master artisans.",
            "👑 High Headboard Design – Offers regal aesthetics and cushioned back support.",
            "✨ Gold or Silver Leaf Accents – Luxurious metallic touches for a royal finish.",
            "🛏️ Luxury Mattress Compatibility – Supports high-quality, thick mattresses for optimal comfort.",
            "🧵 Upholstered Panels – Headboard and footboard include fabric or leather upholstery options.",
            "🛠️ Customizable Sizes & Finishes – Available in King, Queen, or custom dimensions with various finish choices.",
            "🏛️ Perfect for Classic or Contemporary Interiors – Blends well with both traditional and modern luxury décor."
        ],
        "gallery": [
            "/images/products/teak-wood-royal-bed-king-size-1.webp",
            "/images/products/teak-wood-royal-bed-king-size-2.webp"
        ],
        "reviews": 0,
        "category": "Bed",
        "featured": false,
        "compareAt": 200000,
        "description": "Royal Bed – Elegant. Majestic. Timeless.Crafted from premium hardwood with hand-carved details and luxurious finishes, the Royal Bed brings a touch of regal elegance to any bedroom. Featuring a grand upholstered headboard, gold or silver accents, and customizable sizes, it combines classic craftsmanship with modern comfort — the perfect throne for your dreams."
    },
    {
        "id": "apple-design-wardrobe-with-mirror-storage-drawers",
        "sku": "1PCSD-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/apple-design-wardrobe-with-mirror-storage-drawers-0.webp",
        "price": 14000,
        "stock": 30,
        "title": "Apple Design Wardrobe with Mirror & Storage Drawers",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ Modern Apple Design: Unique Apple-inspired front pattern adds a classy, tech-inspired vibe to your room decor.",
            "✅ Space-Saving Structure: Single-door design perfect for smaller spaces without compromising storage capacity.",
            "✅ Built-In Mirror: Full-length mirror for daily grooming, adding brightness and depth to your room.",
            "✅ Multi-Storage Layout: Includes a hanging section, internal shelf, lockable compartment, and two deep drawers for accessories or folded clothes.",
            "✅ Durable Construction: Made from high-quality engineered wood with a smooth laminated finish for long-lasting use.",
            "✅ Elegant Finish: Dual-tone beige and black color combination enhances visual appeal.",
            "✅ Secure Lock System: Keep your essentials safe with a reliable locking mechanism.",
            "✅ Low Maintenance: Glossy lamination makes it easy to clean and resistant to dust and scratches."
        ],
        "gallery": [
            "/images/products/apple-design-wardrobe-with-mirror-storage-drawers-1.webp",
            "/images/products/apple-design-wardrobe-with-mirror-storage-drawers-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 18000,
        "description": "Stylish single-door wooden wardrobe with mirror, drawers, and secure lock. Features Apple design, durable wood build, and elegant glossy finish — perfect for modern compact spaces."
    },
    {
        "id": "luxury-double-door-2pcs-wooden-daraz",
        "sku": "2PCSD-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/luxury-double-door-2pcs-wooden-daraz-0.webp",
        "price": 24000,
        "stock": 30,
        "title": "Luxury Double Door 2PCS Wooden Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ Premium 2-Door Design: Elegant and symmetrical layout featuring a modern dual-door system for better organization and convenience.",
            "✅ Built-In LED Lighting: Soft, energy-efficient LED lights inside the wardrobe illuminate your clothes and accessories for an effortless experience, even in low light.",
            "✅ Spacious Storage Sections: Includes multiple shelves, a hanging rod, and two lower drawers to store clothes, bedding, and personal items neatly.",
            "✅ Attached Mirror Panel: A full-size mirror on the front door enhances functionality and adds brightness and depth to your room.",
            "✅ Contemporary Finish: Smooth woodgrain laminate in beige tones with stylish dark-brown wave accents for a unique designer appeal.",
            "✅ Durable Construction: Made from high-quality engineered wood, offering strength, stability, and long-lasting performance.",
            "✅ User-Friendly Design: Easy to clean, scratch-resistant surface, and compact size ideal for modern homes or apartments.",
            "✅ Safe & Secure: Fitted with a reliable locking system to protect your personal belongings."
        ],
        "gallery": [
            "/images/products/luxury-double-door-2pcs-wooden-daraz-1.webp",
            "/images/products/luxury-double-door-2pcs-wooden-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 28000,
        "description": "Modern 2-door wooden wardrobe with mirror, LED lighting, drawers, and elegant wave design. Durable, stylish, and ideal for contemporary bedrooms."
    },
    {
        "id": "elegant-3pcs-sisau-finish-wooden-daraz",
        "sku": "3PCSD-01",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/elegant-3pcs-sisau-finish-wooden-daraz-0.webp",
        "price": 45000,
        "stock": 25,
        "title": "Elegant 3PCS Sisau Finish Wooden Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Triple Door Design: Spacious 3PCS layout offers versatile storage for clothes, accessories, and valuables.",
            "High-Quality Finish: Beautiful Sisau-style glossy polish for a timeless and rich wooden look.",
            "Full-Length Mirror: Convenient mirror on one side for daily use and added visual depth.",
            "Designer Carving: Unique white floral and bird design gives a modern decorative appeal.",
            "Ample Storage Space: Multiple shelves and sections, including a lockable safe unit for security.",
            "Three Bottom Drawers: Smooth-sliding drawers for extra organization and storage ease.",
            "Center Glass Door Section: Elegant central display with glass panels adds aesthetic charm.",
            "Durable Build: Made from high-quality engineered board, designed to last for years.",
            "Smooth Handles & Locks: Chrome finish handles with a premium touch and safe locking system."
        ],
        "gallery": [
            "/images/products/elegant-3pcs-sisau-finish-wooden-daraz-1.webp",
            "/images/products/elegant-3pcs-sisau-finish-wooden-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 50000,
        "description": "Modern 3PCS Sisau Finish Wooden Daraz with mirror, designer carving, glass center, and three drawers — a perfect blend of elegance and everyday functionality."
    },
    {
        "id": "4pcs-premium-sisau-wooden-daraz",
        "sku": "4PCSD-1",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "brand",
            "label": "Best Seller"
        },
        "image": "/images/products/4pcs-premium-sisau-wooden-daraz-0.webp",
        "price": 85000,
        "stock": 18,
        "title": "4PCS Premium Sisau Wooden Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Elegant 4PCS Design: Thoughtfully divided sections with top storage cabinets, main compartments, and lower drawers.",
            "Mirror Door Feature: A full-length mirror on the center door adds convenience for daily grooming.",
            "Rich Wooden Finish: Natural Sisau texture with a glossy polish enhances your room’s aesthetic appeal.",
            "Spacious Interior: Ample space for clothes, accessories, valuables, and more — perfect for organized living.",
            "Premium Hardware: Smooth metal handles, durable locks, and strong hinges ensure lasting reliability.",
            "Intricate Carving Details: Artistic handcrafted carvings on each panel add a royal and luxurious look.",
            "Durability You Can Trust: Built with high-quality solid Sisau wood for decades of use without warping or fading.",
            "Eco-Friendly Choice: Made from natural, sustainable wood with non-toxic polish for a safe home environment."
        ],
        "gallery": [
            "/images/products/4pcs-premium-sisau-wooden-daraz-1.webp",
            "/images/products/4pcs-premium-sisau-wooden-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": true,
        "compareAt": 90000,
        "description": "Elegant 4PCS Sisau Wooden Daraz with mirror, drawers, and carved detailing — strong, stylish, and built for modern Nepali homes."
    },
    {
        "id": "4-door-royal-sisau-darz",
        "sku": "RD-01",
        "tags": [
            "Royal Collection"
        ],
        "image": "/images/products/4-door-royal-sisau-darz-0.webp",
        "price": 110000,
        "stock": 4,
        "title": "4 Door Royal Sisau Darz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Premium royal sisau wood texture with elegant dark finish",
            "Large 5 by 6.5 feet size for maximum storage",
            "4-door wardrobe design ideal for family bedrooms",
            "Strong, long-lasting wooden structure",
            "Smooth opening with high-quality hinges",
            "Secure central locking system for valuables",
            "Modern and durable metal handles",
            "Spacious shelves, hanging section & multipurpose compartments",
            "Easy to clean, scratch-resistant surface"
        ],
        "gallery": [
            "/images/products/4-door-royal-sisau-darz-1.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "description": "The 4 Door Royal Sisau Daraz is a premium, durable, and stylish wardrobe designed with a rich sisau wood finish. It offers spacious storage, secure locking, and smooth functionality—perfect for modern homes seeking elegance and long-lasting quality."
    },
    {
        "id": "1pcs-modern-laminated-wooden-daraz",
        "sku": "1PCSD-02",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/1pcs-modern-laminated-wooden-daraz-0.webp",
        "price": 14000,
        "stock": 30,
        "title": "1PCS Modern Laminated Wooden Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ 1PCS Compact Design: Perfectly suited for small to medium bedrooms.",
            "✅ Premium Laminated Surface: Scratch-resistant, glossy, and easy to maintain.",
            "✅ Full-Length Mirror: Ideal for grooming and dressing convenience.",
            "✅ Spacious Storage: Includes multiple compartments and 2 bottom drawers.",
            "✅ Stylish Dual-Tone Finish: Light wood shade paired with dark brown edges for a modern aesthetic.",
            "✅ Durable Construction: Built with strong engineered wood for long-lasting performance.",
            "✅ Secure Lock System: High-quality metal locks ensure safety for your personal belongings.",
            "✅ Elegant Hardware: Golden handles and locks for a premium touch.",
            "✅ Termite & Moisture Resistant: Protected surface ensures long life and easy cleaning."
        ],
        "gallery": [
            "/images/products/1pcs-modern-laminated-wooden-daraz-1.webp",
            "/images/products/1pcs-modern-laminated-wooden-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 18000,
        "description": "Stylish 1PCS laminated wooden daraz with mirror, dual drawers & dual-tone design — elegant, durable, and perfect for modern bedrooms."
    },
    {
        "id": "classic-2-pcs-sisau-wood-double-door-daraz",
        "sku": "2PCSD-02",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/classic-2-pcs-sisau-wood-double-door-daraz-0.webp",
        "price": 42000,
        "stock": 15,
        "title": "Classic 2 PCS Sisau Wood Double Door Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Premium Material: Made from 100% Sisau wood, known for its longevity, termite resistance, and natural grain texture.",
            "Double Door Design: Offers ample storage for clothing, accessories, and essentials.",
            "Built-in Mirror: Elegant full-length mirror for daily use and added room aesthetics.",
            "Spacious Compartments: Multiple shelves and hanging space for organized storage.",
            "Dual Bottom Drawers: Ideal for extra storage – from linens to seasonal wear.",
            "Lockable Section: Comes with secure lock & key for personal valuables.",
            "Classic Craftsmanship: Hand-carved decorative top adds a royal and traditional finish.",
            "Smooth Polish Finish: Gives a refined shine while maintaining natural wood texture."
        ],
        "gallery": [
            "/images/products/classic-2-pcs-sisau-wood-double-door-daraz-1.webp",
            "/images/products/classic-2-pcs-sisau-wood-double-door-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 45000,
        "description": "Premium Sisau wood double door wardrobe with dual drawers and mirror — handcrafted for elegance, durability, and organized storage. A timeless addition to your bedroom."
    },
    {
        "id": "3pcs-modern-laminated-wooden-daraz",
        "sku": "3PCSD-03",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/3pcs-modern-laminated-wooden-daraz-0.webp",
        "price": 45000,
        "stock": 25,
        "title": "3PCS Modern Laminated Wooden Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ 3PCS Multi-Functional Design: Center mirror section with multiple storage compartments and drawers.",
            "✅ Premium Laminated Finish: Elegant white and brown tone that adds a luxurious touch to your bedroom.",
            "✅ Spacious Storage: Ample compartments for clothes, accessories, and personal items.",
            "✅ Smooth Functionality: Quality hinges, handles, and lock system for daily convenience.",
            "✅ Mirror Section: Built-in mirror for grooming and dressing needs.",
            "✅ Elegant Door Design: Artistic oval and floral patterns add charm and sophistication.",
            "✅ Durable Material: Made with high-grade engineered wood for long-term use.",
            "✅ Termite & Moisture Resistant: Laminated surface protects against dust and humidity.",
            "✅ Perfect for Modern Homes: Compact yet spacious design fits perfectly in bedrooms or guest rooms."
        ],
        "gallery": [
            "/images/products/3pcs-modern-laminated-wooden-daraz-1.webp",
            "/images/products/3pcs-modern-laminated-wooden-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 50000,
        "description": "3PCS Modern Laminated Wooden Daraz with mirror, drawers & elegant white-brown finish — stylish, durable, and perfect for bedrooms."
    },
    {
        "id": "5-door-sisau-royal-daraz",
        "sku": "RD-02",
        "tags": [
            "Royal Collection"
        ],
        "image": "/images/products/5-door-sisau-royal-daraz-0.webp",
        "price": 118000,
        "stock": 4,
        "title": "5 Door Sisau Royal Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Premium royal sisau wood texture with rich dark finish",
            "Large 5-door wardrobe ideal for family bedrooms",
            "Size: 6.5 ft (width) × 6.55 ft (height)",
            "Center full-size mirror for daily use",
            "Smooth door movement with high-quality hinges",
            "Secure locking system on multiple doors",
            "Spacious interior with shelves, hanging rod & compartments",
            "3 bottom drawers for extra storage convenience",
            "Scratch-resistant, easy-to-clean surface",
            "Modern, sturdy metallic handles"
        ],
        "gallery": [
            "/images/products/5-door-sisau-royal-daraz-1.webp",
            "/images/products/5-door-sisau-royal-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "description": "The 5 Door Sisau Royal Daraz, sized 6.5 × 6.55 ft, offers premium storage with a center mirror, durable sisau finish, and a strong build—perfect for spacious modern bedrooms requiring elegant and long-lasting furniture."
    },
    {
        "id": "1pcs-peacock-design-modern-wooden-daraz",
        "sku": "1PCSD-03",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/1pcs-peacock-design-modern-wooden-daraz-0.webp",
        "price": 14000,
        "stock": 30,
        "title": "1PCS Peacock Design Modern Wooden Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🦚 Exclusive Peacock Carving Design: Elegant, artistic, and eye-catching centerpiece for your bedroom.",
            "✅ 1PCS Compact Unit: Space-saving design perfect for urban and modern homes.",
            "✅ Full-Length Mirror: Convenient for dressing and grooming.",
            "✅ Ample Storage Space: Two main compartments and dual bottom drawers for clothes, accessories & essentials.",
            "✅ Premium Finish: Dual-tone light and dark laminate for a classy, modern appearance.",
            "✅ Durable Build Quality: Made from high-grade laminated engineered wood.",
            "✅ Smooth & Glossy Surface: Scratch and stain-resistant for long-term use.",
            "✅ Secure Locks & Handles: Elegant gold-tone hardware ensures style with safety.",
            "✅ Termite & Moisture Resistant: Designed for durability in all weather conditions."
        ],
        "gallery": [
            "/images/products/1pcs-peacock-design-modern-wooden-daraz-1.webp",
            "/images/products/1pcs-peacock-design-modern-wooden-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 18000,
        "description": "1PCS Peacock Design Wooden Daraz with mirror, drawers, and artistic carving. Elegant dual-tone finish and premium storage solution for modern bedrooms."
    },
    {
        "id": "new-dressing-daraz",
        "sku": "2PCSD-03",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/new-dressing-daraz-0.webp",
        "price": 22999,
        "stock": 10,
        "title": "New Dressing Daraz",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "2 Pcs wooden daraj set with dressing mirror",
            "Full-length mirror for daily grooming",
            "Multiple shelves for organized storage",
            "Spacious hanging section for clothes",
            "Smooth sliding drawers for accessories",
            "Strong locks and durable metal handles",
            "Premium wooden finish for elegant look",
            "Ideal for bedroom and dressing area"
        ],
        "gallery": [
            "/images/products/new-dressing-daraz-1.webp",
            "/images/products/new-dressing-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 28000,
        "description": "This 2 Pcs Wooden Daraj with Dressing features a spacious wardrobe and a mirror dressing unit, offering smart storage, durability, and a stylish wooden finish for modern bedrooms."
    },
    {
        "id": "3pcs-premium-sisau-wooden-daraz",
        "sku": "3PCSD-02",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/3pcs-premium-sisau-wooden-daraz-0.webp",
        "price": 60000,
        "stock": 25,
        "title": "3PCS Premium Sisau Wooden Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Premium Sisau Wood Build: Crafted from 100% solid Sisau wood known for its strength, shine, and long life.",
            "3PCS Design: Central glass door section with side compartments for better organization.",
            "Natural Glossy Finish: Beautifully polished to bring out the natural wood grains and warmth of Sisau.",
            "Spacious Storage: Includes top cabinets, middle compartments, and lower drawers for multipurpose use.",
            "Metal Handles & Locks: Smooth and durable fittings for a secure and easy experience.",
            "Elegant Design: Subtle curves and symmetry give it a modern yet traditional Nepali furniture appeal.",
            "Perfect for Bedrooms: Ideal for modern homes that value beauty, storage, and long-lasting wood furniture.",
            "Termite Resistant: Treated and polished for extra protection and longevity."
        ],
        "gallery": [
            "/images/products/3pcs-premium-sisau-wooden-daraz-1.webp",
            "/images/products/3pcs-premium-sisau-wooden-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 70000,
        "description": "Stylish 3PCS Sisau Wooden Daraz with glass doors, drawers, and elegant detailing — durable, spacious, and perfect for modern Nepali homes."
    },
    {
        "id": "4-door-royal-daraz-with-mirror",
        "sku": "RD-03",
        "tags": [
            "Royal Collection"
        ],
        "image": "/images/products/4-door-royal-daraz-with-mirror-0.webp",
        "price": 110000,
        "stock": 7,
        "title": "4 Door Royal Daraz with Mirror",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Premium royal sisau wood texture with rich dark finish",
            "4-door wardrobe design ideal for small to medium bedrooms",
            "Center full-size mirror for grooming convenience",
            "Strong, long-lasting build quality",
            "Smooth door movement with heavy-duty hinges",
            "Secure locking system for added safety",
            "Spacious shelves, hanging rod & multipurpose compartments",
            "Durable metallic handles with modern appeal",
            "Easy-to-clean and scratch-resistant surface",
            "Perfect blend of elegance, durability, and utility"
        ],
        "gallery": [
            "/images/products/4-door-royal-daraz-with-mirror-1.webp",
            "/images/products/4-door-royal-daraz-with-mirror-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "description": "The 4 Door Royal Daraz with Mirror offers elegance, durability, and spacious storage with a premium sisau finish. Its center mirror adds convenience and enhances the overall bedroom aesthetic."
    },
    {
        "id": "premium-looks-1pcs-daraz",
        "sku": "1PCSD - 04",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/premium-looks-1pcs-daraz-0.webp",
        "price": 14000,
        "stock": 10,
        "title": "Premium Looks 1PCS Daraz",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ Size : 3ft by 6ft",
            "✅ 1PCS Compact Design: Perfectly suited for small to medium bedrooms.",
            "✅ Premium Laminated Surface: Scratch-resistant, glossy, and easy to maintain.",
            "✅ Full-Length Mirror: Ideal for grooming and dressing convenience.",
            "✅ Spacious Storage: Includes multiple compartments and 2 bottom drawers.",
            "✅ Stylish Dual-Tone Finish: Light wood shade paired with dark brown edges for a modern aesthetic.",
            "✅ Durable Construction: Built with strong engineered wood for long-lasting performance.",
            "✅ Secure Lock System: High-quality metal locks ensure safety for your personal belongings.",
            "✅ Elegant Hardware: Golden handles and locks for a premium touch.",
            "✅ Termite & Moisture Resistant: Protected surface ensures long life and easy cleaning."
        ],
        "gallery": [
            "/images/products/premium-looks-1pcs-daraz-1.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 18000,
        "description": "Stylish 1PCS laminated wooden daraz with mirror, dual drawers & dual-tone design — elegant, durable, and perfect for modern bedrooms."
    },
    {
        "id": "wooden-2pcs-daraj-with-dressing",
        "sku": "2PCSD-04",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/wooden-2pcs-daraj-with-dressing-0.webp",
        "price": 24000,
        "stock": 10,
        "title": "Wooden 2PCS Daraj with Dressing",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "2 Pcs wooden daraj set with dressing mirror",
            "Full-length mirror for daily grooming",
            "Multiple shelves for organized storage",
            "Spacious hanging section for clothes",
            "Smooth sliding drawers for accessories",
            "Strong locks and durable metal handles",
            "Premium wooden finish for elegant look",
            "Ideal for bedroom and dressing area"
        ],
        "gallery": [
            "/images/products/wooden-2pcs-daraj-with-dressing-1.webp",
            "/images/products/wooden-2pcs-daraj-with-dressing-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 28000,
        "description": "This 2 Pcs Wooden Daraj with Dressing features a spacious wardrobe and a mirror dressing unit, offering smart storage, durability, and a stylish wooden finish for modern bedrooms."
    },
    {
        "id": "wooden-daraj-with-dressing",
        "sku": "3PCSD-04",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/wooden-daraj-with-dressing-0.webp",
        "price": 48000,
        "stock": 12,
        "title": "Wooden Daraj with Dressing",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ 3PCS Multi-Functional Design: Center mirror section with multiple storage compartments and drawers.",
            "✅ Premium Laminated Finish: Elegant white and brown tone that adds a luxurious touch to your bedroom.",
            "✅ Spacious Storage: Ample compartments for clothes, accessories, and personal items.",
            "✅ Smooth Functionality: Quality hinges, handles, and lock system for daily convenience.",
            "✅ Mirror Section: Built-in mirror for grooming and dressing needs.",
            "✅ Elegant Door Design: Artistic oval and floral patterns add charm and sophistication.",
            "✅ Durable Material: Made with high-grade engineered wood for long-term use.",
            "✅ Termite & Moisture Resistant: Laminated surface protects against dust and humidity.",
            "✅ Perfect for Modern Homes: Compact yet spacious design fits perfectly in bedrooms or guest rooms."
        ],
        "gallery": [
            "/images/products/wooden-daraj-with-dressing-1.webp",
            "/images/products/wooden-daraj-with-dressing-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 52000,
        "description": "3PCS Modern Laminated Wooden Daraz with mirror, drawers & elegant white-brown finish — stylish, durable, and perfect for bedrooms."
    },
    {
        "id": "luxury-5-door-royal-daraz",
        "sku": "RD-04",
        "tags": [
            "Royal Collection"
        ],
        "image": "/images/products/luxury-5-door-royal-daraz-0.webp",
        "price": 118000,
        "stock": 5,
        "title": "Luxury 5 Door Royal Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Premium royal sisau wood texture with rich dark finish",
            "Large 5-door wardrobe ideal for family bedrooms",
            "Size: 6.5 ft (width) × 6.55 ft (height)",
            "Center full-size mirror for daily use",
            "Smooth door movement with high-quality hinges",
            "Secure locking system on multiple doors",
            "Spacious interior with shelves, hanging rod & compartments",
            "3 bottom drawers for extra storage convenience",
            "Scratch-resistant, easy-to-clean surface",
            "Modern, sturdy metallic handles"
        ],
        "gallery": [
            "/images/products/luxury-5-door-royal-daraz-1.webp",
            "/images/products/luxury-5-door-royal-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "description": "The 5 Door Sisau Royal Daraz, sized 6.5 × 6.55 ft, offers premium storage with a center mirror, durable sisau finish, and a strong build—perfect for spacious modern bedrooms requiring elegant and long-lasting furniture."
    },
    {
        "id": "plain-single-daraz",
        "sku": "1PCSD - 05",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/plain-single-daraz-0.webp",
        "price": 14000,
        "stock": 15,
        "title": "Plain Single Daraz",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ Size : 3ft by 6ft",
            "✅ 1PCS Compact Design: Perfectly suited for small to medium bedrooms.",
            "✅ Premium Laminated Surface: Scratch-resistant, glossy, and easy to maintain.",
            "✅ Full-Length Mirror: Ideal for grooming and dressing convenience.",
            "✅ Spacious Storage: Includes multiple compartments and 2 bottom drawers.",
            "✅ Stylish Dual-Tone Finish: Light wood shade paired with dark brown edges for a modern aesthetic.",
            "✅ Durable Construction: Built with strong engineered wood for long-lasting performance.",
            "✅ Secure Lock System: High-quality metal locks ensure safety for your personal belongings.",
            "✅ Elegant Hardware: Golden handles and locks for a premium touch.",
            "✅ Termite & Moisture Resistant: Protected surface ensures long life and easy cleaning."
        ],
        "gallery": [
            "/images/products/plain-single-daraz-1.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 18000,
        "description": "Stylish 1PCS laminated wooden daraz with mirror, dual drawers & dual-tone design — elegant, durable, and perfect for modern bedrooms."
    },
    {
        "id": "elegant-3pcs-sisau-daraz",
        "sku": "3PCSD-05",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/elegant-3pcs-sisau-daraz-0.webp",
        "price": 68000,
        "stock": 18,
        "title": "Elegant 3PCS Sisau Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Premium Sisau Wood Build: Crafted from 100% solid Sisau wood known for its strength, shine, and long life.",
            "3PCS Design: Central glass door section with side compartments for better organization.",
            "Natural Glossy Finish: Beautifully polished to bring out the natural wood grains and warmth of Sisau.",
            "Spacious Storage: Includes top cabinets, middle compartments, and lower drawers for multipurpose use.",
            "Metal Handles & Locks: Smooth and durable fittings for a secure and easy experience.",
            "Elegant Design: Subtle curves and symmetry give it a modern yet traditional Nepali furniture appeal.",
            "Perfect for Bedrooms: Ideal for modern homes that value beauty, storage, and long-lasting wood furniture.",
            "Termite Resistant: Treated and polished for extra protection and longevity."
        ],
        "gallery": [
            "/images/products/elegant-3pcs-sisau-daraz-1.webp",
            "/images/products/elegant-3pcs-sisau-daraz-2.webp",
            "/images/products/elegant-3pcs-sisau-daraz-3.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "compareAt": 75000,
        "description": "Stylish 3PCS Sisau Wooden Daraz with glass doors, drawers, and elegant detailing — durable, spacious, and perfect for modern Nepali homes."
    },
    {
        "id": "premium-5-door-royal-daraz",
        "sku": "SH-WARDROBE",
        "tags": [
            "Royal Collection"
        ],
        "image": "/images/products/premium-5-door-royal-daraz-0.webp",
        "price": 118000,
        "stock": 10,
        "title": "Premium 5 Door Royal Daraz",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Premium royal sisau wood texture with rich dark finish",
            "Large 5-door wardrobe ideal for family bedrooms",
            "Size: 6.5 ft (width) × 6.55 ft (height)",
            "Center full-size mirror for daily use",
            "Smooth door movement with high-quality hinges",
            "Secure locking system on multiple doors",
            "Spacious interior with shelves, hanging rod & compartments",
            "3 bottom drawers for extra storage convenience",
            "Scratch-resistant, easy-to-clean surface",
            "Modern, sturdy metallic handles"
        ],
        "gallery": [
            "/images/products/premium-5-door-royal-daraz-1.webp",
            "/images/products/premium-5-door-royal-daraz-2.webp"
        ],
        "reviews": 0,
        "category": "Wardrobe",
        "featured": false,
        "description": "The 5 Door Sisau Royal Daraz, sized 6.5 × 6.55 ft, offers premium storage with a center mirror, durable sisau finish, and a strong build—perfect for spacious modern bedrooms requiring elegant and long-lasting furniture."
    },
    {
        "id": "affordable-4-seater-round-wooden-dining-tabl",
        "sku": "CDT-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/affordable-4-seater-round-wooden-dining-tabl-0.webp",
        "price": 15000,
        "stock": 25,
        "title": "Affordable 4-Seater Round Wooden Dining Tabl",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ Premium Hardwood Build: Crafted from durable, high-quality polished hardwood for long-lasting use.",
            "✅ Elegant Glossy Finish: Smooth, shiny surface with a natural wood texture that resists stains and scratches.",
            "✅ Compact & Space-Saving Design: Perfect for small dining spaces, family kitchens, or apartments.",
            "✅ 4 Comfortable Chairs: Comes with four strong, cushioned chairs that offer superior comfort and support.",
            "✅ Easy to Clean: Simply wipe with a damp or dry cloth to maintain the polished shine.",
            "✅ Affordable & Durable: Combines quality craftsmanship with a price that fits every budget.",
            "✅ Versatile Look: Neutral wooden tone complements both modern and traditional interiors.",
            "Perfect for everyday family meals or guest gatherings.",
            "Adds a touch of warmth and elegance to your dining room.",
            "Designed for those who seek style, functionality, and value in one package."
        ],
        "gallery": [
            "/images/products/affordable-4-seater-round-wooden-dining-tabl-1.webp",
            "/images/products/affordable-4-seater-round-wooden-dining-tabl-2.webp"
        ],
        "reviews": 0,
        "category": "Dining Table",
        "featured": false,
        "compareAt": 21000,
        "description": "Stylish 4-seater round dining table made from polished hardwood. Durable, space-saving, and ideal for everyday family use at an affordable price."
    },
    {
        "id": "6-seater-round-sisau-wood-dining-table",
        "sku": "SDT-02",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/6-seater-round-sisau-wood-dining-table-0.webp",
        "price": 42000,
        "stock": 25,
        "title": "6-Seater Round Sisau Wood Dining Table",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Material: 100% Solid Sisau Wood (Sheesham)",
            "Seating Capacity: 6 Persons",
            "Table Design: Elegant Round Shape with Polished Finish",
            "Chair Design: Stylish Back Support with Soft Cushioned Seats",
            "Finish: Natural Wooden Texture with Smooth Polish",
            "Durability: Resistant to wear and easy to maintain",
            "Perfect for: Homes, Cafes, and Restaurants",
            "Blends seamlessly with both classic and modern interiors",
            "Long-lasting build quality with termite resistance",
            "Easy to clean and maintain",
            "Designed for comfort and daily usability"
        ],
        "gallery": [
            "/images/products/6-seater-round-sisau-wood-dining-table-1.webp",
            "/images/products/6-seater-round-sisau-wood-dining-table-2.webp",
            "/images/products/6-seater-round-sisau-wood-dining-table-3.webp"
        ],
        "reviews": 0,
        "category": "Dining Table",
        "featured": false,
        "compareAt": 50000,
        "description": "Beautiful 6-seater round dining table made from solid Sisau wood with cushioned chairs. Elegant design, durable build, and perfect for family dining spaces."
    },
    {
        "id": "royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top",
        "sku": "RD-02-1",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top-0.webp",
        "price": 110000,
        "stock": 1,
        "title": "Royal Marble Round Dining Table – 4 Seater Wooden Base | Elegant White Stone Top",
        "colors": [
            "oklch(0.94 0.01 90)",
            "oklch(0.78 0.04 80)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Premium Marble Top: Smooth, white marble surface with natural texture and elegant finish",
            "Sturdy Hardwood Frame: Durable base crafted for strength and stability",
            "4 Comfortable Chairs: Cushioned seats with supportive wooden backs and elegant detailing",
            "Timeless Look: Neutral color palette fits with both traditional and contemporary interiors",
            "Easy to Clean Surface: Marble top resists stains and is easy to wipe clean",
            "Space-Saving Design: Round table suitable for smaller dining areas or kitchens",
            "Table Diameter: ~3.5 to 4 ft",
            "Chair Height: Standard, ergonomically designed for comfort",
            "Free Delivery within Kathmandu Valley and cities with store branches",
            "Delivery Available All Over Nepal",
            "Easy self-assembly or optional assistance on request"
        ],
        "gallery": [
            "/images/products/royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top-1.webp",
            "/images/products/royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top-2.webp",
            "/images/products/royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top-3.webp",
            "/images/products/royal-marble-round-dining-table-4-seater-wooden-base-elegant-white-stone-top-4.webp"
        ],
        "reviews": 0,
        "category": "Dining Table",
        "featured": false,
        "compareAt": 120000,
        "description": "Luxurious 4-seater Royal Dining Table with a smooth white marble top and sturdy hardwood frame. Comfortable cushioned chairs, perfect for compact and elegant dining areas."
    },
    {
        "id": "8-seater-round-royal-dining-sets",
        "sku": "RD-01-1",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "brand",
            "label": "Best Seller"
        },
        "image": "/images/products/8-seater-round-royal-dining-sets-0.webp",
        "price": 160000,
        "stock": 9,
        "title": "8 Seater Round Royal Dining Sets",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "360° Rotating Center Tray (Lazy Susan): Effortlessly serve food across the table without reaching over others.",
            "Seating Capacity: Comfortable seating for 8 people, ideal for big families or gatherings.",
            "Premium Solid Wood Construction: Built with durable hardwood for long-term strength and stability.",
            "Luxurious Look: Rich walnut polish and upholstered beige chairs that add elegance to any room.",
            "Comfort Cushioned Chairs: Soft, ergonomic padding for extended sitting comfort.",
            "Sturdy Central Pedestal Base: Enhances legroom and supports weight evenly.",
            "Perfect for Homes, Restaurants & Banquets: Versatile design suited for both residential and commercial use.",
            "Table Diameter: 5.5 ft (with rotating center)",
            "Chair Height: Standard comfortable height with padded support",
            "Free Delivery inside Kathmandu Valley and branch-available cities",
            "Nationwide Delivery available across Nepal",
            "Easy assembly with assistance provided if required"
        ],
        "gallery": [
            "/images/products/8-seater-round-royal-dining-sets-1.webp",
            "/images/products/8-seater-round-royal-dining-sets-2.webp",
            "/images/products/8-seater-round-royal-dining-sets-3.webp",
            "/images/products/8-seater-round-royal-dining-sets-4.webp",
            "/images/products/8-seater-round-royal-dining-sets-5.webp"
        ],
        "reviews": 0,
        "category": "Dining Table",
        "featured": false,
        "compareAt": 170000,
        "description": "Elegant and durable 8-seater Royal Round Dining Table with a smooth 360° rotating center for easy serving. Crafted from premium wood with cushioned chairs – perfect for stylish family dining."
    },
    {
        "id": "premium-4-seater-round-sisau-wood-dining-table",
        "sku": "SDT-01",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/premium-4-seater-round-sisau-wood-dining-table-0.webp",
        "price": 32000,
        "stock": 25,
        "title": "Premium 4-Seater Round Sisau Wood Dining Table",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "✅ High-Quality Sisau Wood: Made from solid Sisau hardwood, ensuring superior strength and long-lasting durability.",
            "✅ Elegant Round Design: Smooth, space-efficient table shape ideal for small to medium dining spaces.",
            "✅ Comfortable Back-Support Chairs: Ergonomic chairs with curved wooden slats and padded leatherette seats for maximum comfort.",
            "✅ Handcrafted Detailing: Beautiful wood grain pattern and natural polish that highlight the craftsmanship.",
            "✅ Stable & Sturdy Base: Thick pedestal design ensures reliable support and balance.",
            "✅ Mid-Range Price Point: Offers premium quality and design at a moderate price — great value for money.",
            "✅ Easy to Maintain: Resistant to stains and simple to clean with a soft damp cloth.",
            "✅ Perfect for Family Dining: Ideal for daily meals, small gatherings, or elegant dinner settings."
        ],
        "gallery": [
            "/images/products/premium-4-seater-round-sisau-wood-dining-table-1.webp",
            "/images/products/premium-4-seater-round-sisau-wood-dining-table-2.webp",
            "/images/products/premium-4-seater-round-sisau-wood-dining-table-3.webp",
            "/images/products/premium-4-seater-round-sisau-wood-dining-table-4.webp"
        ],
        "reviews": 0,
        "category": "Dining Table",
        "featured": false,
        "compareAt": 40000,
        "description": "Stylish 4-seater Sisau wood dining table with cushioned chairs and curved back support. Durable, elegant, and perfect for modern Nepali homes."
    },
    {
        "id": "elegant-6-seater-rectangular-sisau-wood-dining-table-set",
        "sku": "SDT-03",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/elegant-6-seater-rectangular-sisau-wood-dining-table-set-0.webp",
        "price": 42000,
        "stock": 25,
        "title": "Elegant 6-Seater Rectangular Sisau Wood Dining Table Set",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Material: 100% Solid Sisau Wood",
            "Design: Rectangular Dining Table with Smooth Rounded Edges",
            "Seating Capacity: 6 Persons",
            "Chair Design: Stylish Vertical Slat Backrest with Padded Cushions",
            "Finish: Premium Polish Highlighting Natural Wood Grain",
            "Durability: Termite-resistant, strong, and long-lasting",
            "Comfort: Ergonomic backrest and cushioned seating",
            "Ideal for: Homes, Cafés, and Restaurants",
            "Perfect combination of elegance and strength",
            "Ample space for comfortable dining",
            "Crafted for long-term durability and daily use",
            "Easy to clean and maintain"
        ],
        "gallery": [
            "/images/products/elegant-6-seater-rectangular-sisau-wood-dining-table-set-1.webp",
            "/images/products/elegant-6-seater-rectangular-sisau-wood-dining-table-set-2.webp",
            "/images/products/elegant-6-seater-rectangular-sisau-wood-dining-table-set-3.webp"
        ],
        "reviews": 0,
        "category": "Dining Table",
        "featured": false,
        "compareAt": 50000,
        "description": "Stylish 6-seater rectangular dining table made from solid Sisau wood with cushioned chairs. Strong, elegant, and ideal for family dining or gatherings."
    },
    {
        "id": "4-seater-sisau-dining-set",
        "sku": "FDT-03",
        "tags": [
            "Royal Collection",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/4-seater-sisau-dining-set-0.webp",
        "price": 32000,
        "stock": 13,
        "title": "4 Seater Sisau Dining Set",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Solid Sisau wood construction for strength and durability",
            "Square table design for balanced seating and space efficiency",
            "Smooth polished finish with visible natural wood grain",
            "Ergonomic chairs with curved back support",
            "Comfortable cushioned seats for extended seating",
            "Handcrafted detailing with traditional aesthetics",
            "Strong and stable pedestal base for long-term use",
            "Mid-range pricing with premium quality finish",
            "Easy to clean and maintain",
            "Ideal for everyday dining and family gatherings"
        ],
        "gallery": [
            "/images/products/4-seater-sisau-dining-set-1.webp",
            "/images/products/4-seater-sisau-dining-set-2.webp"
        ],
        "reviews": 0,
        "category": "Dining Table",
        "featured": false,
        "compareAt": 35000,
        "description": "This Premium 4-Seater Square Sisau Wood Dining Table Set offers durability, comfort, and elegant design. A perfect mid-range dining solution with solid wood craftsmanship and cushioned seating."
    },
    {
        "id": "6-seater-round-wooden-dining-set",
        "sku": "SDT-01-1",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/6-seater-round-wooden-dining-set-0.webp",
        "price": 22000,
        "stock": 3,
        "title": "6-Seater Round Wooden Dining Set",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [],
        "gallery": [
            "/images/products/6-seater-round-wooden-dining-set-1.webp",
            "/images/products/6-seater-round-wooden-dining-set-2.webp",
            "/images/products/6-seater-round-wooden-dining-set-3.webp"
        ],
        "reviews": 0,
        "category": "Dining Table",
        "featured": false,
        "compareAt": 30000,
        "description": "Premium 6-seater round wooden dining table set made from polished hardwood with cushioned chairs, glossy finish, and compact space-saving design."
    },
    {
        "id": "modern-55-inch-wooden-tv-cabinet",
        "sku": "TVC-03",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/modern-55-inch-wooden-tv-cabinet-0.webp",
        "price": 65000,
        "stock": 25,
        "title": "Modern 55 Inch Wooden TV Cabinet",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪵 Premium Build Quality: Made from strong and high-quality engineered wood, ensuring long-lasting durability and a refined finish.",
            "🖥️ Perfect Fit for 55-Inch TVs: Spacious central area designed to comfortably accommodate up to a 55-inch LED or Smart TV.",
            "🎨 Elegant Dual-Tone Design: Features a stylish cream and dark grey combination, giving your interior a sophisticated and modern touch.",
            "🔍 Ample Storage Space: Equipped with six lower cabinets, two drawers, and multiple glass-door display shelves — perfect for books, décor, and accessories.",
            "💡 Modern Glass Display Units: Transparent glass panels on both sides and upper sections allow elegant display of collectibles or decorative items.",
            "🧭 Functional Layout: A well-organized design with open and closed storage options — ideal for maintaining a clean, clutter-free entertainment setup.",
            "🏡 Perfect for Nepali Homes: Ideal for living rooms, lounges, and apartments in Kathmandu, Pokhara, Lalitpur, and other cities.",
            "⚙️ Durable & Easy to Maintain: Scratch-resistant, termite-proof surface with smooth laminate finish for easy cleaning and upkeep.",
            "🚪 Pre-Assembled Convenience: Delivered pre-fitted or with minimal assembly required — ready to enhance your space instantly."
        ],
        "gallery": [
            "/images/products/modern-55-inch-wooden-tv-cabinet-1.webp",
            "/images/products/modern-55-inch-wooden-tv-cabinet-2.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 70000,
        "description": "Stylish 55-inch wooden TV cabinet with glass display shelves, ample storage, and a modern dual-tone finish — perfect for elegant Nepali homes."
    },
    {
        "id": "double-door-shoe-rack",
        "sku": "SR-01",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/double-door-shoe-rack-0.webp",
        "price": 11500,
        "stock": 13,
        "title": "Double Door Shoe Rack",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Holds 8+ pairs of shoes and slippers",
            "Closed door design for dust-free storage",
            "Ventilation panels for airflow and odor control",
            "Strong and durable construction",
            "Compact size, suitable for small spaces",
            "Modern and elegant appearance",
            "Easy to open and close doors"
        ],
        "gallery": [
            "/images/products/double-door-shoe-rack-1.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 15000,
        "description": "This door shoe rack with ventilation offers organized, dust-free storage for 8+ pairs of shoes and slippers. Durable, compact, and stylish—perfect for any home."
    },
    {
        "id": "premium-tesa-board-kitchen-showcase-rack",
        "sku": "KC-01",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/premium-tesa-board-kitchen-showcase-rack-0.webp",
        "price": 42000,
        "stock": 25,
        "title": "Premium Tesa Board Kitchen Showcase Rack",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪵 Made from Indian Tesa Board: High-quality waterproof and termite-resistant Tesa board ensures long-lasting durability and strength.",
            "🛡️ 10-Year Warranty: Guaranteed performance and quality backed by Lux Sofa Kathmandu’s 10-year warranty.",
            "🍽️ Dual-Level Storage: Upper section with transparent glass doors for crockery display and lower cabinets for pots, pans, and utensils.",
            "💎 Elegant Modern Design: Sleek white body with black top border — a stylish fit for modern Nepali modular kitchens.",
            "🧂 Ample Storage Capacity: Multiple adjustable shelves, smooth hinges, and secure doors make it practical and easy to use.",
            "💧 Easy to Clean: Glossy laminated surface resists stains and moisture, perfect for daily kitchen use in Nepal.",
            "🏡 Ideal for Nepali Homes: Perfect for kitchens, dining rooms, and apartments across Kathmandu, Pokhara, and other cities.",
            "⚙️ Ready to Use: Fully assembled unit — no complicated installation needed."
        ],
        "gallery": [
            "/images/products/premium-tesa-board-kitchen-showcase-rack-1.webp",
            "/images/products/premium-tesa-board-kitchen-showcase-rack-2.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 50000,
        "description": "Durable Tesa board kitchen showcase with glass doors, ample storage, and 10-year warranty. Perfect for organizing crockery and utensils in style."
    },
    {
        "id": "premium-wooden-computer-table",
        "sku": "CT-01",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/premium-wooden-computer-table-0.webp",
        "price": 9000,
        "stock": 20,
        "title": "Premium Wooden Computer Table",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Spacious Work Surface: Large tabletop perfect for laptops, desktops, and office accessories.",
            "3 Functional Drawers: Keep files, documents, and stationery neatly organized.",
            "Smooth Wooden Finish: Elegant dark tone with polished texture that complements any interior.",
            "Sturdy Construction: Built with high-quality engineered wood for long-lasting durability.",
            "Ergonomic Design: Ample leg space ensures comfort during long working hours.",
            "Multi-purpose Use: Ideal for studying, computing, or office work.",
            "Compact Design: Fits easily in bedrooms, study rooms, or office corners."
        ],
        "gallery": [
            "/images/products/premium-wooden-computer-table-1.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 15000,
        "description": "Stylish and durable wooden computer table with 3 drawers, spacious top, and elegant dark finish — perfect for home or office use."
    },
    {
        "id": "modern-wooden-dressing-table-with-mirror-and-storage",
        "sku": "DT-01",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/modern-wooden-dressing-table-with-mirror-and-storage-0.webp",
        "price": 24000,
        "stock": 25,
        "title": "Modern Wooden Dressing Table with Mirror and Storage",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Elegant Design: Smooth laminate surface with glass-front cabinet adds a sophisticated touch.",
            "Ample Storage: Includes top glass shelves, closed bottom cabinets, and a side display rack for cosmetics, accessories, and essentials.",
            "Spacious Countertop: Provides enough surface area for your daily grooming and decorative items.",
            "Durable Build: Made with premium quality engineered wood for long-lasting performance.",
            "Easy to Maintain: Smooth wipe-clean finish ensures effortless maintenance.",
            "Versatile Look: Perfect for modern bedrooms, guest rooms, or dressing corners."
        ],
        "gallery": [
            "/images/products/modern-wooden-dressing-table-with-mirror-and-storage-1.webp",
            "/images/products/modern-wooden-dressing-table-with-mirror-and-storage-2.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 28000,
        "description": "Stylish mid-range wooden dressing table featuring mirror, glass shelves, and ample storage. Perfect addition to any modern bedroom setup."
    },
    {
        "id": "wooden-tv-cabinet-with-storage",
        "sku": "TVC-04",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "brand",
            "label": "Best Seller"
        },
        "image": "/images/products/wooden-tv-cabinet-with-storage-0.webp",
        "price": 65000,
        "stock": 24,
        "title": "Wooden TV Cabinet with Storage",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Spacious Design: Fits up to 55-inch TVs comfortably, making it ideal for modern homes.",
            "Ample Storage: Includes multiple cabinets, drawers, and open shelves for books, decor items, and multimedia devices.",
            "Premium Finish: Glossy surface with a dual-tone wood texture that enhances any interior décor.",
            "Display Shelves: Glass-fronted side panels for decorative items or trophies, adding a sophisticated touch.",
            "Sturdy Construction: Built from high-quality engineered wood for durability and long-lasting performance.",
            "Cable Management: Designed with back openings for clean and easy wire organization.",
            "Smooth Drawers & Hinges: Soft-close mechanisms ensure smooth daily use.",
            "Versatile Style: Neutral color palette that fits into both modern and contemporary homes."
        ],
        "gallery": [
            "/images/products/wooden-tv-cabinet-with-storage-1.webp",
            "/images/products/wooden-tv-cabinet-with-storage-2.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 70000,
        "description": "Stylish wooden TV cabinet for up to 55-inch TVs with ample storage, elegant finish, and premium design — perfect for modern living rooms."
    },
    {
        "id": "cheapest-shoe-rack",
        "sku": "SR-02",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/cheapest-shoe-rack-0.webp",
        "price": 2200,
        "stock": 14,
        "title": "Cheapest Shoe Rack",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Open design without doors for quick and easy access",
            "Budget-friendly and economical shoe storage solution",
            "Proper ventilation to reduce odor buildup",
            "Lightweight and easy to move",
            "Suitable for daily use in homes, hostels, and offices",
            "Simple design that fits in small or narrow spaces"
        ],
        "gallery": [
            "/images/products/cheapest-shoe-rack-1.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 3500,
        "description": "This open shoe rack without a door is the cheapest and most practical option for everyday shoe storage. Its open design ensures easy access, good ventilation, and efficient space utilization."
    },
    {
        "id": "tesa-board-kitchen-rack",
        "sku": "KS-02",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/tesa-board-kitchen-rack-0.webp",
        "price": 55000,
        "stock": 3,
        "title": "Tesa Board Kitchen Rack",
        "colors": [
            "oklch(0.68 0.03 75)",
            "oklch(0.88 0.02 75)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Made from premium Indian Tesa Board",
            "10 Years Warranty for durability and quality assurance",
            "Upper glass-door display cabinets",
            "Lower closed cabinets for extra storage",
            "Strong, sturdy, and long-lasting structure",
            "Moisture-resistant and easy to maintain",
            "Elegant and modern kitchen design",
            "Suitable for kitchen or dining space"
        ],
        "gallery": [
            "/images/products/tesa-board-kitchen-rack-1.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 60000,
        "description": "This kitchen showcase made from Indian Tesa Board features glass display cabinets, ample storage space, and a premium finish. Comes with a 10-year warranty for long-term use."
    },
    {
        "id": "modern-wooden-computer-table-with-storage-drawers",
        "sku": "CT-O2",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/modern-wooden-computer-table-with-storage-drawers-0.webp",
        "price": 9000,
        "stock": 25,
        "title": "Modern Wooden Computer Table with Storage Drawers",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "Durable engineered wood construction with smooth matte finish",
            "Spacious tabletop for laptop, books, and workspace essentials",
            "Three lockable drawers for secure organization",
            "Built-in footrest for comfort",
            "Keyboard tray for ergonomic typing position",
            "Suitable for office, study, or home use",
            "Easy to clean and maintain surface"
        ],
        "gallery": [
            "/images/products/modern-wooden-computer-table-with-storage-drawers-1.webp",
            "/images/products/modern-wooden-computer-table-with-storage-drawers-2.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 15000,
        "description": "Stylish and durable wooden computer table with lockable drawers, keyboard tray, and footrest. Ideal for office or home workspace—combines functionality with a modern aesthetic."
    },
    {
        "id": "elegant-wooden-dressing-table-with-mirror-storage",
        "sku": "DT-02",
        "tags": [
            "Storage & Racks",
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/elegant-wooden-dressing-table-with-mirror-storage-0.webp",
        "price": 24000,
        "stock": 23,
        "title": "Elegant Wooden Dressing Table with Mirror & Storage",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "High-quality engineered wood construction",
            "Elegant dark walnut polish finish",
            "Full-length mirror with smooth edges",
            "Multiple open shelves for easy access",
            "Lockable cabinet and drawers for safe storage",
            "Floral design on the front panel for a stylish look",
            "Compact design suitable for modern bedrooms"
        ],
        "gallery": [
            "/images/products/elegant-wooden-dressing-table-with-mirror-storage-1.webp",
            "/images/products/elegant-wooden-dressing-table-with-mirror-storage-2.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 28000,
        "description": "Stylish and functional mid-range wooden dressing table with mirror, shelves, and storage compartments — perfect for organizing your beauty essentials with elegance."
    },
    {
        "id": "modern-wooden-tv-cabinet-for-55-inch-tv",
        "sku": "TVC-01",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/modern-wooden-tv-cabinet-for-55-inch-tv-0.webp",
        "price": 62000,
        "stock": 19,
        "title": "Modern Wooden TV Cabinet for 55 Inch TV",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪵 High-Quality Craftsmanship: Made from durable engineered wood, this TV cabinet is strong, stylish, and built to last — ideal for Nepali homes.",
            "🖥️ Fits 55-Inch TV: Specially designed to support up to a 55-inch LED or Smart TV, creating a perfect viewing setup for your living area.",
            "🎨 Elegant Dual Finish: Features a premium light grey frame with a rich walnut back panel, blending beautifully with modern and classic interiors.",
            "🔍 Glass Display Shelves: Two side glass cabinets provide elegant space to display decorative items, awards, or traditional showpieces.",
            "🗄️ Spacious Storage Options: Includes 4 lower cabinets, 1 smooth center drawer, and 1 open shelf for set-top boxes, speakers, or game consoles.",
            "🧭 Perfect for Kathmandu Homes: Designed with functionality and style in mind — perfect for apartments, family houses, or offices in Kathmandu and across Nepal.",
            "💡 Easy to Clean & Maintain: Termite-resistant surface with a glossy finish that wipes clean easily — ensuring long-lasting shine.",
            "🏠 Modern & Functional Design: Combines open and closed storage for a clean, organized, and luxurious TV setup.",
            "⚙️ Pre-Assembled Convenience: Delivered mostly assembled for quick and easy installation at your home."
        ],
        "gallery": [
            "/images/products/modern-wooden-tv-cabinet-for-55-inch-tv-1.webp",
            "/images/products/modern-wooden-tv-cabinet-for-55-inch-tv-2.webp",
            "/images/products/modern-wooden-tv-cabinet-for-55-inch-tv-3.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 70000,
        "description": "Spacious 55-inch TV cabinet with glass displays, closed storage, and center drawer — perfect blend of elegance, durability, and functiona"
    },
    {
        "id": "modern-wooden-tv-cabinet-for-32-inch-tv",
        "sku": "TVC-02",
        "tags": [
            "Sale & Offers"
        ],
        "badge": {
            "tone": "sale",
            "label": "Hot Deal"
        },
        "image": "/images/products/modern-wooden-tv-cabinet-for-32-inch-tv-0.webp",
        "price": 55000,
        "stock": 25,
        "title": "Modern Wooden TV Cabinet for 32 Inch TV",
        "colors": [
            "oklch(0.55 0.09 60)",
            "oklch(0.32 0.07 55)"
        ],
        "rating": 0,
        "vendor": "Sofa Two",
        "details": [
            "🪵 Premium Material Quality: Crafted from strong and durable engineered wood with a natural wood-grain finish and sleek black borders.",
            "🖥️ Perfect for 32-Inch TVs: Designed to comfortably fit up to a 32-inch LED or Smart TV — ideal for small to mid-sized living rooms and bedrooms.",
            "🗄️ Smart Storage Design: Includes 2 lower drawers, 2 side cabinets, and open center shelves for set-top boxes, consoles, and accessories.",
            "🔍 Stylish Display Space: Comes with glass door shelves and open corner racks to display decorative items, vases, books, or small indoor plants.",
            "🎨 Contemporary Finish: Elegant combination of light oak wood color with matte black edges, adding a sophisticated modern look to your décor.",
            "🏡 Perfect for Nepali Homes: Compact and practical, suitable for apartments and houses in Kathmandu, Pokhara, and across Nepal.",
            "💡 Durable & Easy Maintenance: Scratch-resistant, termite-proof surface that is easy to clean and built for long-lasting performance.",
            "⚙️ Easy Setup: Delivered pre-assembled or with minimal fitting required — ready to upgrade your living space instantly."
        ],
        "gallery": [
            "/images/products/modern-wooden-tv-cabinet-for-32-inch-tv-1.webp",
            "/images/products/modern-wooden-tv-cabinet-for-32-inch-tv-2.webp"
        ],
        "reviews": 0,
        "category": "TV Racks",
        "featured": false,
        "compareAt": 60000,
        "description": "Compact 32-inch wooden TV cabinet with glass display, drawers, and open shelves — stylish, durable, and perfect for modern Nepali homes."
    }
]

export const featuredProducts = products.filter((p) => p.featured);

export const saleProducts = products.filter((p) => p.compareAt);

export function findProduct(slug: string) {
  return products.find((p) => p.id === slug);
}

export function relatedProducts(product: Product, limit = 4) {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.tags.some((t) => product.tags.includes(t))),
    )
    .slice(0, limit);
}
