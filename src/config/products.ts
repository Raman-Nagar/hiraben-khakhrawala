export type ProductCategoryId = 'khakhra' | 'bhakhri' | 'farsan';

export interface CategoryMeta {
  id: ProductCategoryId;
  name: string;
  gujaratiAccent: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: ProductCategoryId;
  categoryLabel: string;
  subtitle: string;
  description: string;
  flavourProfile: string[];
  servingSuggestion: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  isProvisionalListing: true;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'khakhra',
    name: 'Khakhra',
    gujaratiAccent: 'ખાખરા',
    tagline: 'Crisp roasted Gujarati flatbreads',
    description:
      'Classic regional snack variants roasted for a crisp snap—from aromatic methi and toasted jeera to tangy dahi masti and whole wheat.',
    image: '/images/khakhra-methi.jpg',
    imageAlt: 'Crisp roasted Gujarati Methi Masala Khakhra stacked on cream ceramic',
  },
  {
    id: 'bhakhri',
    name: 'Bhakhri',
    gujaratiAccent: 'ભાખરી',
    tagline: 'Hearty golden-baked tea-time rounds',
    description:
      'Traditional crisp and flaky Gujarati bhakhri varieties crafted for morning chai, travel tiffins, and unhurried family tables.',
    image: '/images/bhakhri-milk.jpg',
    imageAlt: 'Golden Gujarati Milk Bhakhri and Methi Bhakhri biscuits on a cream ceramic stand',
  },
  {
    id: 'farsan',
    name: 'Farsan',
    gujaratiAccent: 'ફરસાણ',
    tagline: 'Festive savoury Gujarati assortments',
    description:
      'Savoury celebratory snacks led by Diwali Special Pure Farsan for festive gatherings, family hosting, and seasonal gifting.',
    image: '/images/farsan-diwali.jpg',
    imageAlt: 'Traditional Gujarati Diwali Special Pure Farsan assortment in hammered brass bowls',
  },
];

/**
 * Provisional public listing catalogue.
 * Names reflect publicly researched listings only.
 * Do not add unverified pricing, weights, ingredients, nutrition, stock, or delivery claims.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'methi-masala-khakhra',
    slug: 'methi-masala-khakhra',
    name: 'Methi Masala Khakhra',
    category: 'khakhra',
    categoryLabel: 'Khakhra',
    subtitle: 'Fenugreek & warm spice notes',
    description:
      'A quintessential Gujarati tea-time classic pairing fragrant dried fenugreek leaves with balanced household spice warmth and a crisp roast.',
    flavourProfile: ['Aromatic fenugreek', 'Savory masala', 'Crisp flatbread'],
    servingSuggestion: 'Served alongside hot masala chai, mango pickle, or plain curd.',
    image: '/images/khakhra-methi.jpg',
    imageAlt: 'Editorial serving concept of Methi Masala Khakhra flecked with dried fenugreek leaves',
    featured: true,
    isProvisionalListing: true,
  },
  {
    id: 'jeera-masala-khakhra',
    slug: 'jeera-masala-khakhra',
    name: 'Jeera Masala Khakhra',
    category: 'khakhra',
    categoryLabel: 'Khakhra',
    subtitle: 'Toasted cumin & gentle spice',
    description:
      'Crisp roasted flatbread accented with earthy whole cumin seeds and subtle spice seasoning—versatile for everyday snacking.',
    flavourProfile: ['Toasted cumin', 'Earthy warmth', 'Light crisp'],
    servingSuggestion: 'Ideal with morning tea, evening coffee, or a touch of ghee.',
    image: '/images/khakhra-jeera.jpg',
    imageAlt: 'Editorial serving concept of Jeera Masala Khakhra studded with toasted cumin seeds',
    featured: true,
    isProvisionalListing: true,
  },
  {
    id: 'soda-whole-wheat',
    slug: 'soda-whole-wheat',
    name: 'Soda Whole Wheat',
    category: 'khakhra',
    categoryLabel: 'Khakhra',
    subtitle: 'Classic crisp whole wheat style',
    description:
      'An understated, cleanly roasted whole wheat khakhra variant appreciated for its gentle texture and versatile everyday appeal.',
    flavourProfile: ['Subtle toasted wheat', 'Clean finish', 'Everyday staple'],
    servingSuggestion: 'Pairs effortlessly with chutneys, pickle, or morning chai.',
    image: '/images/khakhra-wheat.jpg',
    imageAlt: 'Editorial serving concept of Soda Whole Wheat Khakhra stacked on cream pottery',
    featured: true,
    isProvisionalListing: true,
  },
  {
    id: 'punjabi-masala-khakhra',
    slug: 'punjabi-masala-khakhra',
    name: 'Punjabi Masala Khakhra',
    category: 'khakhra',
    categoryLabel: 'Khakhra',
    subtitle: 'Bold, lively North-Indian spice blend',
    description:
      'A vibrant, fuller-bodied masala khakhra profile crafted for palates that enjoy deeper spice warmth and savoury punch.',
    flavourProfile: ['Bold spice mix', 'Zesty savoury', 'Rich aroma'],
    servingSuggestion: 'Great as an evening snack with spiced tea or cool yogurt dip.',
    image: '/images/khakhra-punjabi.jpg',
    imageAlt: 'Editorial serving concept of Punjabi Masala Khakhra dusted with rich red spices',
    featured: true,
    isProvisionalListing: true,
  },
  {
    id: 'dahi-masti-khakhra',
    slug: 'dahi-masti-khakhra',
    name: 'Dahi Masti Khakhra',
    category: 'khakhra',
    categoryLabel: 'Khakhra',
    subtitle: 'Tangy curd-inspired savoury crisp',
    description:
      'Balanced tangy-savoury seasoning bringing together gentle yogurt-style sourness and mild aromatics in a light, crisp bite.',
    flavourProfile: ['Tangy curd note', 'Mildly spiced', 'Crowd favourite'],
    servingSuggestion: 'Enjoyed on its own as a midday tiffin crunch or tea accompaniment.',
    image: '/images/khakhra-dahi.jpg',
    imageAlt: 'Editorial serving concept of Dahi Masti Khakhra beside a small clay bowl of curd',
    featured: false,
    isProvisionalListing: true,
  },
  {
    id: 'ajwain-khakhra',
    slug: 'ajwain-khakhra',
    name: 'Ajwain Khakhra',
    category: 'khakhra',
    categoryLabel: 'Khakhra',
    subtitle: 'Fragrant carom seed roast',
    description:
      'Distinctively aromatic khakhra featuring crisp toasted carom seeds (ajwain) for a comforting, traditional Gujarati pantry flavour.',
    flavourProfile: ['Toasted carom seed', 'Warm & peppery', 'Traditional roast'],
    servingSuggestion: 'Traditional companion for afternoon chai or travel snacking.',
    image: '/images/khakhra-ajwain.jpg',
    imageAlt: 'Editorial serving concept of Ajwain Khakhra speckled with carom seeds',
    featured: false,
    isProvisionalListing: true,
  },
  {
    id: 'masala-bhakhri',
    slug: 'masala-bhakhri',
    name: 'Masala Bhakhri',
    category: 'bhakhri',
    categoryLabel: 'Bhakhri',
    subtitle: 'Hearty spiced crisp flatbread',
    description:
      'Thick, golden-baked traditional bhakhri seasoned with everyday Gujarati spices for a substantial, crumbly tea-time bite.',
    flavourProfile: ['Hearty & crumbly', 'Spiced golden crust', 'Filling snack'],
    servingSuggestion: 'Delicious alongside hot tea, butter, or traditional pickles.',
    image: '/images/bhakhri-masala.jpg',
    imageAlt: 'Editorial serving concept of golden Masala Bhakhri on a terracotta platter',
    featured: true,
    isProvisionalListing: true,
  },
  {
    id: 'milk-bhakhri',
    slug: 'milk-bhakhri',
    name: 'Milk Bhakhri',
    category: 'bhakhri',
    categoryLabel: 'Bhakhri',
    subtitle: 'Delicate, mellow biscuit-style bhakhri',
    description:
      'A milder, gently rich bhakhri variant prized for its subtle sweetness and comforting, crisp biscuit-like texture.',
    flavourProfile: ['Mellow & delicate', 'Crisp biscuit bite', 'Mildly comforting'],
    servingSuggestion: 'A natural pairing with morning milk, coffee, or cardamom chai.',
    image: '/images/bhakhri-milk.jpg',
    imageAlt: 'Editorial serving concept of Milk Bhakhri stacked on a ceramic stand',
    featured: true,
    isProvisionalListing: true,
  },
  {
    id: 'methi-bhakhri',
    slug: 'methi-bhakhri',
    name: 'Methi Bhakhri',
    category: 'bhakhri',
    categoryLabel: 'Bhakhri',
    subtitle: 'Fenugreek-infused hearty rounds',
    description:
      'Combines the substantial, crisp texture of traditional Gujarati bhakhri with fragrant fenugreek leaves and balanced spice.',
    flavourProfile: ['Fragrant methi', 'Rustic texture', 'Travel-friendly'],
    servingSuggestion: 'Well suited for breakfast platters, tiffins, or family tea hours.',
    image: '/images/bhakhri-methi.jpg',
    imageAlt: 'Editorial serving concept of golden Methi Bhakhri flecked with green fenugreek',
    featured: false,
    isProvisionalListing: true,
  },
  {
    id: 'diwali-special-pure-farsan',
    slug: 'diwali-special-pure-farsan',
    name: 'Diwali Special Pure Farsan',
    category: 'farsan',
    categoryLabel: 'Farsan',
    subtitle: 'Festive seasonal Gujarati savoury selection',
    description:
      'Curated festive farsan listing tailored for Diwali hosting, family celebrations, and seasonal enquiry orders.',
    flavourProfile: ['Festive assortment', 'Crisp savoury bites', 'Seasonal highlight'],
    servingSuggestion: 'Presented for Diwali tea tables, guest hospitality, and festive gifting enquiries.',
    image: '/images/farsan-diwali.jpg',
    imageAlt: 'Editorial serving concept of Diwali Special Pure Farsan in hammered brass bowls',
    featured: true,
    isProvisionalListing: true,
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategoryId): ProductItem[] {
  return PRODUCTS.filter((p) => p.category === category);
}
