export interface ProductImage {
  id: string;
  src: string;
  alt: string;
}

export interface Size {
  size: string;
  inStock: boolean;
}

export interface ProductVariant {
  color: string;
  colorHex: string;
  images: ProductImage[];
  sizes: Size[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: string;
  subcategory: string;
  gender: 'men';
  description: string;
  details: string[];
  price: number;
  comparePrice: number | null;
  variants: ProductVariant[];
  tags: string[];
  isNew: boolean;
  isSale: boolean;
  isBestSeller: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  variantIndex: number;
  size: string;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}

const products: Product[] = [
  {
    id: "LK-001",
    name: "Classic White Leather Sneaker",
    slug: "classic-white-leather-sneaker",
    brand: "Lakha",
    category: "sneakers",
    subcategory: "casual-sneakers",
    gender: "men",
    description: "Handcrafted premium white leather sneaker with breathable mesh lining and cushioned sole for all-day comfort. Perfect for casual outings and everyday wear.",
    details: [
      "Premium genuine leather upper",
      "Breathable mesh lining",
      "Cushioned memory foam insole",
      "Durable rubber outsole",
      "Stitched sole construction",
      "Available in UK sizes 6-12"
    ],
    price: 5499,
    comparePrice: 7999,
    variants: [
      {
        color: "White",
        colorHex: "#FFFFFF",
        images: [
          { id: "1a", src: "/672299948_18088146197583810_8028823624891738088_n.jpg", alt: "Classic White Sneaker front view" },
          { id: "1b", src: "/670951427_17952623010126514_8497375242597238487_n.jpg", alt: "Classic White Sneaker side view" },
          { id: "1c", src: "/670269410_18077127335450293_7161476779507584400_n.jpg", alt: "Classic White Sneaker back view" },
          { id: "1d", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "Classic White Sneaker on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: false },
          { size: "12", inStock: true }
        ]
      },
      {
        color: "Black",
        colorHex: "#1a1a1a",
        images: [
          { id: "2a", src: "/656025275_18016335608821763_5527544553500755927_n.jpg", alt: "Classic Black Sneaker front view" },
          { id: "2b", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "Classic Black Sneaker side view" },
          { id: "2c", src: "/670951427_17952623010126514_8497375242597238487_n.jpg", alt: "Classic Black Sneaker back view" },
          { id: "2d", src: "/672299948_18088146197583810_8028823624891738088_n.jpg", alt: "Classic Black Sneaker on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: false }
        ]
      }
    ],
    tags: ["sneakers", "white", "leather", "casual", "best-seller"],
    isNew: false,
    isSale: true,
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 124,
    createdAt: "2025-12-01"
  },
  {
    id: "LK-002",
    name: "Tan Brown Formal Oxford",
    slug: "tan-brown-formal-oxford",
    brand: "Lakha",
    category: "formal",
    subcategory: "oxfords",
    gender: "men",
    description: "Classic tan brown Oxford shoe crafted from premium full-grain leather. Features a sleek silhouette, leather sole, and elegant brogue detailing — ideal for formal events and office wear.",
    details: [
      "Full-grain leather upper",
      "Leather lining and insole",
      "Durable leather outsole with rubber heel",
      "Brogue detailing",
      "Lace-up closure",
      "Available in UK sizes 6-12"
    ],
    price: 6999,
    comparePrice: 9999,
    variants: [
      {
        color: "Tan Brown",
        colorHex: "#8B6914",
        images: [
          { id: "3a", src: "/649215314_17885177937356040_3634028559844785988_n.jpg", alt: "Tan Brown Oxford front view" },
          { id: "3b", src: "/649215314_17885177937356040_3634028559844785988_n.jpg", alt: "Tan Brown Oxford side view" },
          { id: "3c", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Tan Brown Oxford detail" },
          { id: "3d", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Tan Brown Oxford pair" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      },
      {
        color: "Black",
        colorHex: "#1a1a1a",
        images: [
          { id: "4a", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Black Oxford front view" },
          { id: "4b", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Black Oxford side view" },
          { id: "4c", src: "/649215314_17885177937356040_3634028559844785988_n.jpg", alt: "Black Oxford detail" },
          { id: "4d", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Black Oxford pair" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: false },
          { size: "12", inStock: false }
        ]
      }
    ],
    tags: ["formal", "oxford", "leather", "brown", "office"],
    isNew: true,
    isSale: false,
    isBestSeller: true,
    rating: 4.6,
    reviewCount: 89,
    createdAt: "2026-01-15"
  },
  {
    id: "LK-003",
    name: "Navy Blue Canvas Slip-On",
    slug: "navy-blue-canvas-slip-on",
    brand: "Lakha",
    category: "casual",
    subcategory: "slip-ons",
    gender: "men",
    description: "Lightweight navy blue canvas slip-on with a comfortable cushioned insole and flexible rubber outsole. Easy to wear, perfect for summer days and relaxed weekends.",
    details: [
      "Breathable canvas upper",
      "Cushioned EVA insole",
      "Flexible rubber outsole",
      "Elastic side panels for easy slip-on",
      "Machine washable",
      "Available in UK sizes 6-11"
    ],
    price: 3499,
    comparePrice: null,
    variants: [
      {
        color: "Navy",
        colorHex: "#000080",
        images: [
          { id: "5a", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Navy Slip-On front view" },
          { id: "5b", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Navy Slip-On side view" },
          { id: "5c", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Navy Slip-On back view" },
          { id: "5d", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "Navy Slip-On on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true }
        ]
      },
      {
        color: "Olive",
        colorHex: "#556B2F",
        images: [
          { id: "6a", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Olive Slip-On front view" },
          { id: "6b", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Olive Slip-On side view" },
          { id: "6c", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Olive Slip-On back view" },
          { id: "6d", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "Olive Slip-On on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: false }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: false }
        ]
      }
    ],
    tags: ["casual", "slip-on", "canvas", "summer", "lightweight"],
    isNew: true,
    isSale: false,
    isBestSeller: false,
    rating: 4.3,
    reviewCount: 56,
    createdAt: "2026-02-01"
  },
  {
    id: "LK-004",
    name: "Black Leather Loafers",
    slug: "black-leather-loafers",
    brand: "Lakha",
    category: "loafers",
    subcategory: "formal-loafers",
    gender: "men",
    description: "Sophisticated black leather loafers with a sleek silhouette. Made from premium calf leather with a comfortable padded insole. Perfect for smart-casual and semi-formal occasions.",
    details: [
      "Premium calf leather upper",
      "Padded leather insole",
      "Rubber outsole with subtle branding",
      "Slip-on design with horsebit detail",
      "Stitched welt construction",
      "Available in UK sizes 6-12"
    ],
    price: 5999,
    comparePrice: 7499,
    variants: [
      {
        color: "Black",
        colorHex: "#0a0a0a",
        images: [
          { id: "7a", src: "/475141335_17895176931140854_6641374317387906490_n.jpg", alt: "Black Loafers front view" },
          { id: "7b", src: "/475141335_17895176931140854_6641374317387906490_n.jpg", alt: "Black Loafers side view" },
          { id: "7c", src: "/475141335_17895176931140854_6641374317387906490_n.jpg", alt: "Black Loafers detail" },
          { id: "7d", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Black Loafers on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["loafers", "leather", "formal", "black", "smart-casual"],
    isNew: false,
    isSale: true,
    isBestSeller: true,
    rating: 4.7,
    reviewCount: 98,
    createdAt: "2025-11-15"
  },
  {
    id: "LK-005",
    name: "Brown Leather Sandals",
    slug: "brown-leather-sandals",
    brand: "Lakha",
    category: "sandals",
    subcategory: "leather-sandals",
    gender: "men",
    description: "Handcrafted brown leather sandals with adjustable buckle straps and a cushioned footbed. Premium quality leather that molds to your feet for ultimate comfort.",
    details: [
      "Genuine leather upper and lining",
      "Cushioned leather footbed",
      "Durable rubber outsole",
      "Adjustable buckle closure",
      "Hand-stitched detailing",
      "Available in UK sizes 6-12"
    ],
    price: 3999,
    comparePrice: 5499,
    variants: [
      {
        color: "Brown",
        colorHex: "#8B4513",
        images: [
          { id: "8a", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Brown Sandals front view" },
          { id: "8b", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Brown Sandals side view" },
          { id: "8c", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Brown Sandals detail" },
          { id: "8d", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Brown Sandals on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: false }
        ]
      },
      {
        color: "Tan",
        colorHex: "#D2B48C",
        images: [
          { id: "9a", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Tan Sandals front view" },
          { id: "9b", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Tan Sandals side view" },
          { id: "9c", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Tan Sandals detail" },
          { id: "9d", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Tan Sandals on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: false }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["sandals", "leather", "brown", "summer", "casual"],
    isNew: false,
    isSale: true,
    isBestSeller: false,
    rating: 4.4,
    reviewCount: 72,
    createdAt: "2025-10-20"
  },
  {
    id: "LK-006",
    name: "White Mesh Running Shoes",
    slug: "white-mesh-running-shoes",
    brand: "Lakha",
    category: "sports",
    subcategory: "running",
    gender: "men",
    description: "Lightweight performance running shoes with breathable mesh upper, responsive cushioning, and a durable traction outsole. Designed for runners who value both speed and comfort.",
    details: [
      "Breathable engineered mesh upper",
      "Responsive midsole cushioning",
      "Rubber outsole with traction pattern",
      "Padded collar and tongue",
      "Reflective details for visibility",
      "Available in UK sizes 6-12"
    ],
    price: 6499,
    comparePrice: 8999,
    variants: [
      {
        color: "White/Blue",
        colorHex: "#FFFFFF",
        images: [
          { id: "10a", src: "/473617639_17893849914140854_7744569041829276639_n.jpg", alt: "White Running Shoes front view" },
          { id: "10b", src: "/473617639_17893849914140854_7744569041829276639_n.jpg", alt: "White Running Shoes side view" },
          { id: "10c", src: "/473617639_17893849914140854_7744569041829276639_n.jpg", alt: "White Running Shoes back view" },
          { id: "10d", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "White Running Shoes on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      },
      {
        color: "Black/Red",
        colorHex: "#1a1a1a",
        images: [
          { id: "11a", src: "/473617639_17893849914140854_7744569041829276639_n.jpg", alt: "Black Running Shoes front view" },
          { id: "11b", src: "/473617639_17893849914140854_7744569041829276639_n.jpg", alt: "Black Running Shoes side view" },
          { id: "11c", src: "/473617639_17893849914140854_7744569041829276639_n.jpg", alt: "Black Running Shoes back view" },
          { id: "11d", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "Black Running Shoes on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: false }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: false }
        ]
      }
    ],
    tags: ["running", "sports", "mesh", "performance", "athletic"],
    isNew: true,
    isSale: false,
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 156,
    createdAt: "2026-03-01"
  },
  {
    id: "LK-007",
    name: "Cognac Brown Brogues",
    slug: "cognac-brown-brogues",
    brand: "Lakha",
    category: "formal",
    subcategory: "brogues",
    gender: "men",
    description: "Elegant cognac brown brogues featuring intricate perforation detailing and a classic wingtip design. Made from premium leather with a comfortable stacked leather heel.",
    details: [
      "Premium leather upper with brogue detailing",
      "Leather lining and insole",
      "Stacked leather heel with rubber insert",
      "Wingtip design with perforations",
      "Lace-up closure",
      "Available in UK sizes 6-12"
    ],
    price: 7499,
    comparePrice: 9999,
    variants: [
      {
        color: "Cognac",
        colorHex: "#9A4303",
        images: [
          { id: "12a", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Cognac Brogues front view" },
          { id: "12b", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Cognac Brogues side view" },
          { id: "12c", src: "/649215314_17885177937356040_3634028559844785988_n.jpg", alt: "Cognac Brogues detail" },
          { id: "12d", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Cognac Brogues pair" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: false }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["brogues", "formal", "cognac", "wingtip", "leather"],
    isNew: false,
    isSale: false,
    isBestSeller: false,
    rating: 4.5,
    reviewCount: 43,
    createdAt: "2025-09-10"
  },
  {
    id: "LK-008",
    name: "Grey Suede Sneakers",
    slug: "grey-suede-sneakers",
    brand: "Lakha",
    category: "sneakers",
    subcategory: "casual-sneakers",
    gender: "men",
    description: "Trendy grey suede sneakers with a clean low-top silhouette. Features a cushioned collar, padded insole, and a durable cup sole. A versatile wardrobe staple.",
    details: [
      "Soft suede upper",
      "Cushioned collar and tongue",
      "Padded memory foam insole",
      "Durable cup sole construction",
      "Cotton lace-up closure",
      "Available in UK sizes 6-12"
    ],
    price: 4999,
    comparePrice: 6499,
    variants: [
      {
        color: "Grey",
        colorHex: "#808080",
        images: [
          { id: "13a", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Grey Suede Sneakers front view" },
          { id: "13b", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Grey Suede Sneakers side view" },
          { id: "13c", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Grey Suede Sneakers back view" },
          { id: "13d", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "Grey Suede Sneakers on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["sneakers", "suede", "grey", "casual", "trendy"],
    isNew: true,
    isSale: false,
    isBestSeller: false,
    rating: 4.2,
    reviewCount: 38,
    createdAt: "2026-02-15"
  },
  {
    id: "LK-009",
    name: "Black Lace-Up Boots",
    slug: "black-lace-up-boots",
    brand: "Lakha",
    category: "formal",
    subcategory: "boots",
    gender: "men",
    description: "Sturdy black leather lace-up boots with a sleek profile. Built with durable construction, a padded collar, and a rugged rubber sole. Perfect for formal occasions or smart-casual styling.",
    details: [
      "Premium leather upper",
      "Padded ankle collar",
      "Textile lining",
      "Cushioned insole",
      "Rugged rubber outsole",
      "Metal eyelet lacing system"
    ],
    price: 7999,
    comparePrice: 10999,
    variants: [
      {
        color: "Black",
        colorHex: "#0a0a0a",
        images: [
          { id: "14a", src: "/672299948_18088146197583810_8028823624891738088_n.jpg", alt: "Black Boots front view" },
          { id: "14b", src: "/672299948_18088146197583810_8028823624891738088_n.jpg", alt: "Black Boots side view" },
          { id: "14c", src: "/672299948_18088146197583810_8028823624891738088_n.jpg", alt: "Black Boots back view" },
          { id: "14d", src: "/672299948_18088146197583810_8028823624891738088_n.jpg", alt: "Black Boots detail" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["boots", "leather", "black", "formal", "winter"],
    isNew: false,
    isSale: true,
    isBestSeller: false,
    rating: 4.6,
    reviewCount: 67,
    createdAt: "2025-11-01"
  },
  {
    id: "LK-010",
    name: "Navy Blue Sports Slides",
    slug: "navy-blue-sports-slides",
    brand: "Lakha",
    category: "sandals",
    subcategory: "slides",
    gender: "men",
    description: "Comfortable and lightweight sports slides with a textured footbed and durable EVA construction. Ideal for post-workout recovery, beach days, and casual lounging.",
    details: [
      "Molded EVA construction",
      "Textured footbed for grip",
      "Lightweight and durable",
      "Quick-dry material",
      "Shock-absorbing outsole",
      "Available in UK sizes 6-12"
    ],
    price: 1999,
    comparePrice: 2999,
    variants: [
      {
        color: "Navy",
        colorHex: "#000080",
        images: [
          { id: "15a", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Navy Slides front view" },
          { id: "15b", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Navy Slides side view" },
          { id: "15c", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Navy Slides back view" },
          { id: "15d", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Navy Slides on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      },
      {
        color: "Black",
        colorHex: "#1a1a1a",
        images: [
          { id: "16a", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Black Slides front view" },
          { id: "16b", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Black Slides side view" },
          { id: "16c", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Black Slides back view" },
          { id: "16d", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Black Slides on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: false }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["slides", "sports", "casual", "summer", "beach"],
    isNew: false,
    isSale: true,
    isBestSeller: false,
    rating: 4.1,
    reviewCount: 115,
    createdAt: "2025-08-15"
  },
  {
    id: "LK-011",
    name: "Tan Leather Desert Boots",
    slug: "tan-leather-desert-boots",
    brand: "Lakha",
    category: "casual",
    subcategory: "boots",
    gender: "men",
    description: "Classic desert boots in tan leather with a crepe rubber sole. A timeless design that pairs effortlessly with chinos, jeans, or casual trousers.",
    details: [
      "Premium suede/leather upper",
      "Crepe rubber sole for comfort",
      "Lace-up closure with two eyelets",
      "Padded ankle collar",
      "Goodyear welt construction",
      "Available in UK sizes 6-12"
    ],
    price: 5999,
    comparePrice: 7999,
    variants: [
      {
        color: "Tan",
        colorHex: "#D2B48C",
        images: [
          { id: "17a", src: "/672299948_18088146197583810_8028823624891738088_n.jpg", alt: "Tan Desert Boots front view" },
          { id: "17b", src: "/672299948_18088146197583810_8028823624891738088_n.jpg", alt: "Tan Desert Boots side view" },
          { id: "17c", src: "/672299948_18088146197583810_8028823624891738088_n.jpg", alt: "Tan Desert Boots back view" },
          { id: "17d", src: "/672299948_18088146197583810_8028823624891738088_n.jpg", alt: "Tan Desert Boots on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: false },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["boots", "desert", "tan", "casual", "leather"],
    isNew: false,
    isSale: false,
    isBestSeller: true,
    rating: 4.7,
    reviewCount: 91,
    createdAt: "2025-10-01"
  },
  {
    id: "LK-012",
    name: "All-Black High-Top Sneakers",
    slug: "all-black-high-top-sneakers",
    brand: "Lakha",
    category: "sneakers",
    subcategory: "high-tops",
    gender: "men",
    description: "Bold all-black high-top sneakers with a contemporary streetwear look. Features a padded ankle, durable canvas upper, and a chunky rubber sole for added edge.",
    details: [
      "Durable canvas and synthetic upper",
      "Padded high-top ankle support",
      "Cushioned insole",
      "Chunky rubber outsole",
      "Metal eyelet lacing",
      "Available in UK sizes 6-12"
    ],
    price: 4499,
    comparePrice: 5999,
    variants: [
      {
        color: "Black",
        colorHex: "#0a0a0a",
        images: [
          { id: "18a", src: "/670269410_18077127335450293_7161476779507584400_n.jpg", alt: "Black High-Tops front view" },
          { id: "18b", src: "/670269410_18077127335450293_7161476779507584400_n.jpg", alt: "Black High-Tops side view" },
          { id: "18c", src: "/670269410_18077127335450293_7161476779507584400_n.jpg", alt: "Black High-Tops back view" },
          { id: "18d", src: "/670269410_18077127335450293_7161476779507584400_n.jpg", alt: "Black High-Tops on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: false }
        ]
      }
    ],
    tags: ["sneakers", "high-top", "black", "streetwear", "trendy"],
    isNew: true,
    isSale: false,
    isBestSeller: false,
    rating: 4.3,
    reviewCount: 47,
    createdAt: "2026-03-10"
  },
  {
    id: "LK-013",
    name: "Brown Leather Monk Strap",
    slug: "brown-leather-monk-strap",
    brand: "Lakha",
    category: "formal",
    subcategory: "monk-strap",
    gender: "men",
    description: "Distinctive brown leather monk strap shoes with a double buckle closure. Hand-finished with a polished toe and sleek European silhouette.",
    details: [
      "Polished calf leather upper",
      "Double monk strap with buckles",
      "Leather lined interior",
      "Leather sole with rubber heel",
      "Hand-finished polish",
      "Available in UK sizes 6-12"
    ],
    price: 8499,
    comparePrice: 11999,
    variants: [
      {
        color: "Brown",
        colorHex: "#5C4033",
        images: [
          { id: "19a", src: "/649215314_17885177937356040_3634028559844785988_n.jpg", alt: "Brown Monk Strap front view" },
          { id: "19b", src: "/649215314_17885177937356040_3634028559844785988_n.jpg", alt: "Brown Monk Strap side view" },
          { id: "19c", src: "/649215314_17885177937356040_3634028559844785988_n.jpg", alt: "Brown Monk Strap detail" },
          { id: "19d", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Brown Monk Strap pair" },
        ],
        sizes: [
          { size: "6", inStock: false }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["monk-strap", "formal", "leather", "brown", "premium"],
    isNew: true,
    isSale: false,
    isBestSeller: false,
    rating: 4.8,
    reviewCount: 29,
    createdAt: "2026-01-20"
  },
  {
    id: "LK-014",
    name: "White Leather Slip-On Sneakers",
    slug: "white-leather-slip-on-sneakers",
    brand: "Lakha",
    category: "loafers",
    subcategory: "slip-on-sneakers",
    gender: "men",
    description: "Minimalist white leather slip-on sneakers with a sleek laceless design. Features a cushioned insole and flexible outsole for effortless everyday style.",
    details: [
      "Smooth leather upper",
      "Elastic gore panels for easy fit",
      "Cushioned memory foam insole",
      "Flexible rubber outsole",
      "Minimal branding",
      "Available in UK sizes 6-12"
    ],
    price: 5499,
    comparePrice: 6999,
    variants: [
      {
        color: "White",
        colorHex: "#FFFFFF",
        images: [
          { id: "20a", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "White Slip-On front view" },
          { id: "20b", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "White Slip-On side view" },
          { id: "20c", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "White Slip-On back view" },
          { id: "20d", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "White Slip-On on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: false }
        ]
      }
    ],
    tags: ["slip-on", "sneakers", "white", "leather", "minimal"],
    isNew: false,
    isSale: true,
    isBestSeller: true,
    rating: 4.5,
    reviewCount: 83,
    createdAt: "2025-11-20"
  },
  {
    id: "LK-015",
    name: "Maroon Velvet Loafers",
    slug: "maroon-velvet-loafers",
    brand: "Lakha",
    category: "loafers",
    subcategory: "dress-loafers",
    gender: "men",
    description: "Luxurious maroon velvet loafers with a refined silhouette. Perfect for weddings, evening events, and formal gatherings where you want to make a statement.",
    details: [
      "Premium velvet upper",
      "Leather lining and insole",
      "Subtle metallic chain detail",
      "Leather sole with rubber grip",
      "Slip-on design",
      "Available in UK sizes 6-12"
    ],
    price: 6999,
    comparePrice: 9499,
    variants: [
      {
        color: "Maroon",
        colorHex: "#800000",
        images: [
          { id: "21a", src: "/475141335_17895176931140854_6641374317387906490_n.jpg", alt: "Maroon Velvet Loafers front view" },
          { id: "21b", src: "/475141335_17895176931140854_6641374317387906490_n.jpg", alt: "Maroon Velvet Loafers side view" },
          { id: "21c", src: "/475141335_17895176931140854_6641374317387906490_n.jpg", alt: "Maroon Velvet Loafers detail" },
          { id: "21d", src: "/475141335_17895176931140854_6641374317387906490_n.jpg", alt: "Maroon Velvet Loafers on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: false },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["loafers", "velvet", "maroon", "formal", "wedding"],
    isNew: true,
    isSale: false,
    isBestSeller: false,
    rating: 4.4,
    reviewCount: 22,
    createdAt: "2026-02-20"
  },
  {
    id: "LK-016",
    name: "Khaki Canvas Sneakers",
    slug: "khaki-canvas-sneakers",
    brand: "Lakha",
    category: "sneakers",
    subcategory: "canvas-sneakers",
    gender: "men",
    description: "Classic khaki canvas sneakers with a retro-inspired design. Lightweight, breathable, and comfortable — the perfect casual sneaker for everyday adventures.",
    details: [
      "Breathable canvas upper",
      "Vulcanized rubber sole",
      "Cushioned cotton insole",
      "Classic lace-up design",
      "Reinforced toe cap",
      "Available in UK sizes 6-12"
    ],
    price: 2999,
    comparePrice: 3999,
    variants: [
      {
        color: "Khaki",
        colorHex: "#C3B091",
        images: [
          { id: "22a", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Khaki Sneakers front view" },
          { id: "22b", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Khaki Sneakers side view" },
          { id: "22c", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "Khaki Sneakers back view" },
          { id: "22d", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "Khaki Sneakers on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["sneakers", "canvas", "khaki", "casual", "retro"],
    isNew: false,
    isSale: false,
    isBestSeller: false,
    rating: 4.0,
    reviewCount: 34,
    createdAt: "2025-09-05"
  },
  {
    id: "LK-017",
    name: "Black Mesh Training Shoes",
    slug: "black-mesh-training-shoes",
    brand: "Lakha",
    category: "sports",
    subcategory: "training",
    gender: "men",
    description: "Versatile black mesh training shoes built for gym workouts and cross-training. Features a supportive midsole, breathable upper, and multi-directional traction.",
    details: [
      "Breathable mesh upper with synthetic overlays",
      "Supportive EVA midsole",
      "Multi-directional rubber outsole",
      "Padded tongue and collar",
      "Flat heel for lifting",
      "Available in UK sizes 6-12"
    ],
    price: 5499,
    comparePrice: 7499,
    variants: [
      {
        color: "Black/Grey",
        colorHex: "#2F4F4F",
        images: [
          { id: "23a", src: "/473617639_17893849914140854_7744569041829276639_n.jpg", alt: "Black Training Shoes front view" },
          { id: "23b", src: "/473617639_17893849914140854_7744569041829276639_n.jpg", alt: "Black Training Shoes side view" },
          { id: "23c", src: "/473617639_17893849914140854_7744569041829276639_n.jpg", alt: "Black Training Shoes back view" },
          { id: "23d", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "Black Training Shoes on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: false }
        ]
      }
    ],
    tags: ["training", "mesh", "black", "gym", "sports"],
    isNew: false,
    isSale: true,
    isBestSeller: false,
    rating: 4.3,
    reviewCount: 61,
    createdAt: "2025-10-10"
  },
  {
    id: "LK-018",
    name: "Brown Woven Leather Sandals",
    slug: "brown-woven-leather-sandals",
    brand: "Lakha",
    category: "sandals",
    subcategory: "woven-sandals",
    gender: "men",
    description: "Artisan brown woven leather sandals with intricate hand-braided straps. Comfortable cork footbed molds to your feet over time for a custom fit.",
    details: [
      "Hand-woven leather straps",
      "Cork and latex footbed",
      "Rubber outsole with tread",
      "Buckle closure at ankle",
      "Molds to foot shape over time",
      "Available in UK sizes 6-12"
    ],
    price: 4499,
    comparePrice: 5999,
    variants: [
      {
        color: "Brown",
        colorHex: "#8B4513",
        images: [
          { id: "24a", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Woven Sandals front view" },
          { id: "24b", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Woven Sandals side view" },
          { id: "24c", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Woven Sandals detail" },
          { id: "24d", src: "/475115717_17895874911140854_1056528714486801153_n.jpg", alt: "Woven Sandals on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["sandals", "woven", "leather", "brown", "artisan"],
    isNew: true,
    isSale: false,
    isBestSeller: false,
    rating: 4.6,
    reviewCount: 18,
    createdAt: "2026-03-05"
  },
  {
    id: "LK-019",
    name: "Navy Blue Derby Shoes",
    slug: "navy-blue-derby-shoes",
    brand: "Lakha",
    category: "formal",
    subcategory: "derby",
    gender: "men",
    description: "Modern navy blue Derby shoes with a contemporary twist on a classic silhouette. Made from smooth calf leather with contrast stitching and a subtle burnished finish.",
    details: [
      "Smooth calf leather upper",
      "Contrast stitching detail",
      "Leather lining and insole",
      "Burnished toe finish",
      "Durable rubber sole",
      "Available in UK sizes 6-12"
    ],
    price: 6999,
    comparePrice: 8999,
    variants: [
      {
        color: "Navy",
        colorHex: "#000080",
        images: [
          { id: "25a", src: "/649215314_17885177937356040_3634028559844785988_n.jpg", alt: "Navy Derby front view" },
          { id: "25b", src: "/649215314_17885177937356040_3634028559844785988_n.jpg", alt: "Navy Derby side view" },
          { id: "25c", src: "/649215314_17885177937356040_3634028559844785988_n.jpg", alt: "Navy Derby detail" },
          { id: "25d", src: "/498567695_17908088343140854_4014321981704779397_n.jpg", alt: "Navy Derby pair" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: false },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["derby", "navy", "formal", "leather", "smart"],
    isNew: true,
    isSale: false,
    isBestSeller: false,
    rating: 4.7,
    reviewCount: 14,
    createdAt: "2026-03-15"
  },
  {
    id: "LK-020",
    name: "White & Gum Sole Sneakers",
    slug: "white-gum-sole-sneakers",
    brand: "Lakha",
    category: "sneakers",
    subcategory: "casual-sneakers",
    gender: "men",
    description: "Clean white canvas sneakers with a classic gum rubber outsole. Timeless skate-inspired style with a comfortable padded insole and reinforced stitching.",
    details: [
      "White canvas upper",
      "Gum rubber outsole",
      "Padded cotton insole",
      "Reinforced double stitching",
      "Metal eyelets with flat laces",
      "Available in UK sizes 6-12"
    ],
    price: 3499,
    comparePrice: null,
    variants: [
      {
        color: "White",
        colorHex: "#FFFFFF",
        images: [
          { id: "26a", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "White Gum Sole Sneakers front view" },
          { id: "26b", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "White Gum Sole Sneakers side view" },
          { id: "26c", src: "/656340383_18170769973397774_8283922884031109400_n.jpg", alt: "White Gum Sole Sneakers back view" },
          { id: "26d", src: "/489636204_17904262047140854_3836100811892506504_n.jpg", alt: "White Gum Sole Sneakers on foot" },
        ],
        sizes: [
          { size: "6", inStock: true }, { size: "7", inStock: true }, { size: "8", inStock: true },
          { size: "9", inStock: true }, { size: "10", inStock: true }, { size: "11", inStock: true },
          { size: "12", inStock: true }
        ]
      }
    ],
    tags: ["sneakers", "white", "canvas", "gum-sole", "casual"],
    isNew: false,
    isSale: false,
    isBestSeller: false,
    rating: 4.2,
    reviewCount: 45,
    createdAt: "2025-08-01"
  }
];

export const categories: Category[] = [
  { id: "1", name: "Sneakers", slug: "sneakers", image: "/672299948_18088146197583810_8028823624891738088_n.jpg" },
  { id: "2", name: "Formal", slug: "formal", image: "/670951427_17952623010126514_8497375242597238487_n.jpg" },
  { id: "3", name: "Casual", slug: "casual", image: "/670269410_18077127335450293_7161476779507584400_n.jpg" },
  { id: "4", name: "Sandals", slug: "sandals", image: "/656340383_18170769973397774_8283922884031109400_n.jpg" },
  { id: "5", name: "Loafers", slug: "loafers", image: "/656025275_18016335608821763_5527544553500755927_n.jpg" },
  { id: "6", name: "Sports", slug: "sports", image: "/649215314_17885177937356040_3634028559844785988_n.jpg" },
];

export function getProducts(filters?: {
  category?: string;
  sort?: string;
}): Product[] {
  let filtered = [...products];

  if (filters?.category) {
    filtered = filtered.filter(p => p.category === filters.category);
  }

  if (filters?.sort) {
    switch (filters.sort) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case "popular":
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }
  }

  return filtered;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isBestSeller);
}

export function getNewArrivals(): Product[] {
  return [...products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8);
}

export function getSaleProducts(): Product[] {
  return products.filter(p => p.isSale);
}

export function getRelatedProducts(product: Product): Product[] {
  return products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 6);
}

export function formatPrice(price: number): string {
  return `Rs. ${price.toLocaleString("en-PK")}`;
}

export function getAdminProducts(): Product[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem('lakha-admin-products');
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

export function getAllProducts(): Product[] {
  return [...products, ...getAdminProducts()];
}

export function getMergedProducts(filters?: { category?: string; sort?: string }): Product[] {
  let filtered = getAllProducts();
  if (filters?.category) filtered = filtered.filter(p => p.category === filters.category);
  if (filters?.sort) {
    switch (filters.sort) {
      case "price-asc": filtered.sort((a, b) => a.price - b.price); break;
      case "price-desc": filtered.sort((a, b) => b.price - a.price); break;
      case "newest": filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
      case "popular": filtered.sort((a, b) => b.reviewCount - a.reviewCount); break;
    }
  }
  return filtered;
}

export function getProductBySlugMerged(slug: string): Product | undefined {
  return getAllProducts().find(p => p.slug === slug);
}

export function getRelatedProductsMerged(product: Product): Product[] {
  return getAllProducts().filter(p => p.category === product.category && p.id !== product.id).slice(0, 6);
}

export default products;
