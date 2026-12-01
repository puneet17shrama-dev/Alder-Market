export type ProductCategory = 'Produce' | 'Bakery & Dairy' | 'Pantry' | 'Beverages';

export type IllustrationVariant =
  | 'espresso-tin'
  | 'sea-salt-crock'
  | 'rolled-oats'
  | 'wildflower-honey'
  | 'heritage-eggs'
  | 'uji-matcha';

export type ProductVisualAsset =
  | {
      type: 'image';
      src: string;
      alt: string;
    }
  | {
      type: 'illustration';
      variant: IllustrationVariant;
      label: string;
      sublabel: string;
    };

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  unit: string;
  origin: string;
  description: string;
  storageNote: string;
  availability: 'In Stock' | 'Seasonal Harvest';
  featured: boolean;
  visual: ProductVisualAsset;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_fresh_grocery_1796149425202.jpg',
  alt: 'Fresh heirloom tomatoes, crisp green asparagus, crusty country sourdough loaf, olive oil, and figs on a limestone counter',
};

export const PRODUCTS: Product[] = [
  {
    id: 'heirloom-produce-crate',
    name: 'Organic Heirloom Produce Box',
    category: 'Produce',
    price: 24.5,
    unit: '4 lb seasonal box',
    origin: 'Sonoma Valley',
    description:
      'Vine-ripened heirloom tomatoes, bunch rainbow carrots, and ripe Hass avocados picked within 24 hours of local delivery.',
    storageNote: 'Keep tomatoes at room temperature; refrigerate carrots in crisp drawer.',
    availability: 'Seasonal Harvest',
    featured: true,
    visual: {
      type: 'image',
      src: '/src/assets/images/product_organic_produce_1796149425956.jpg',
      alt: 'Fresh organic heirloom tomatoes on the vine, rainbow carrots, and ripe avocados',
    },
  },
  {
    id: 'country-sourdough-boule',
    name: 'Stone-Milled Country Sourdough',
    category: 'Bakery & Dairy',
    price: 9.0,
    unit: '850g whole boule',
    origin: 'Alder Bakehouse',
    description:
      'Naturally leavened 36-hour cold-fermented loaf baked each morning with organic red fife and hard white wheat.',
    storageNote: 'Store cut-side down on a wooden board for 3 days or slice and freeze.',
    availability: 'In Stock',
    featured: true,
    visual: {
      type: 'image',
      src: '/src/assets/images/product_sourdough_bakery_1796149426345.jpg',
      alt: 'Artisan blistered golden crust country sourdough loaf on limestone',
    },
  },
  {
    id: 'single-origin-olive-oil',
    name: 'Cold-Pressed Extra Virgin Olive Oil',
    category: 'Pantry',
    price: 28.0,
    unit: '500ml dark glass',
    origin: 'Capay Valley',
    description:
      'Early-harvest unfiltered Arbequina and Koroneiki olives pressed within four hours of picking for bright peppery finish.',
    storageNote: 'Keep sealed away from direct stove heat and sunlight.',
    availability: 'In Stock',
    featured: true,
    visual: {
      type: 'image',
      src: '/src/assets/images/product_olive_oil_pantry_1796149426733.jpg',
      alt: 'Dark glass bottle of cold-pressed extra virgin olive oil on stone pedestal',
    },
  },
  {
    id: 'pasture-milk-cheddar-pair',
    name: 'Pasture Whole Milk & Aged Cheddar',
    category: 'Bakery & Dairy',
    price: 18.5,
    unit: '1 qt milk + 8 oz wedge',
    origin: 'Point Reyes Creamery',
    description:
      'Non-homogenized cream-top whole milk in returnable glass paired with 14-month cave-aged clothbound farmhouse cheddar.',
    storageNote: 'Keep refrigerated at 36–39°F; wrap cheddar in parchment after opening.',
    availability: 'In Stock',
    featured: true,
    visual: {
      type: 'image',
      src: '/src/assets/images/product_farm_dairy_1796149426670.jpg',
      alt: 'Glass bottle of pasture-raised whole milk beside aged farmstead cheddar wedge',
    },
  },
  {
    id: 'cold-pressed-citrus-duo',
    name: 'Blood Orange & Green Citrus Juice Duo',
    category: 'Beverages',
    price: 13.5,
    unit: '2 × 250ml glass bottles',
    origin: 'Ojai Orchards',
    description:
      'Unpasteurized hydraulic-pressed Moro blood orange and Meyer lemon kale-apple blends bottled each morning with zero added sugar.',
    storageNote: 'Consume within 5 days; gently invert before pouring.',
    availability: 'Seasonal Harvest',
    featured: true,
    visual: {
      type: 'image',
      src: '/src/assets/images/product_cold_pressed_juice_1796149427187.jpg',
      alt: 'Clear glass bottles of cold-pressed blood orange and green citrus juice',
    },
  },
  {
    id: 'market-harvest-provisions',
    name: 'Weekend Market Provisions Basket',
    category: 'Produce',
    price: 46.0,
    unit: '6-item curated bundle',
    origin: 'Northern California',
    description:
      'Our signature weekend table bundle: heirloom tomatoes, sweet asparagus, black mission figs, country sourdough, and 500ml olive oil.',
    storageNote: 'Unpack produce upon arrival; enjoy figs and sourdough within 48 hours.',
    availability: 'Seasonal Harvest',
    featured: true,
    visual: {
      type: 'image',
      src: '/src/assets/images/hero_fresh_grocery_1796149425202.jpg',
      alt: 'Curated basket of heirloom tomatoes, asparagus, figs, sourdough loaf, and olive oil',
    },
  },
  {
    id: 'wildflower-raw-honey',
    name: 'High-Meadow Raw Wildflower Honey',
    category: 'Pantry',
    price: 16.0,
    unit: '12 oz glass jar',
    origin: 'Sierra Foothills',
    description:
      'Coarse-strained raw spring honey gathered from wild buckwheat, sage, and clover blossoms with delicate floral warmth.',
    storageNote: 'Store at ambient pantry temperature; natural crystallization is normal.',
    availability: 'In Stock',
    featured: false,
    visual: {
      type: 'illustration',
      variant: 'wildflower-honey',
      label: 'Raw Wildflower Honey',
      sublabel: '12 oz · Unfiltered',
    },
  },
  {
    id: 'flaky-sea-salt-crock',
    name: 'Pacific Flaky Finishing Sea Salt',
    category: 'Pantry',
    price: 14.5,
    unit: '200g stoneware crock',
    origin: 'Mendocino Coast',
    description:
      'Solar-evaporated pyramid salt crystals harvested from cold Pacific currents, packaged in a reusable matte stoneware cellar.',
    storageNote: 'Keep lid covered in dry pantry to preserve crisp crystal crunch.',
    availability: 'In Stock',
    featured: false,
    visual: {
      type: 'illustration',
      variant: 'sea-salt-crock',
      label: 'Pacific Finishing Salt',
      sublabel: '200g · Hand-Harvested',
    },
  },
  {
    id: 'heritage-pasture-eggs',
    name: 'Pasture-Raised Heritage Eggs',
    category: 'Bakery & Dairy',
    price: 8.5,
    unit: '1 dozen carton',
    origin: 'Petaluma Pastures',
    description:
      'Deep amber-yolked eggs from rotational-grazed Araucana and Marans hens fed certified organic non-soy grain.',
    storageNote: 'Keep refrigerated in original pulp carton.',
    availability: 'In Stock',
    featured: false,
    visual: {
      type: 'illustration',
      variant: 'heritage-eggs',
      label: 'Heritage Pasture Eggs',
      sublabel: '12 Count · Grade AA',
    },
  },
  {
    id: 'stone-milled-rolled-oats',
    name: 'Heirloom Rolled Oat Groats',
    category: 'Pantry',
    price: 9.5,
    unit: '1.5 lb kraft bag',
    origin: 'Willamette Valley',
    description:
      'Thick-cut steamed and rolled hulless oats with nutty sweetness and creamy porridge texture in ten minutes.',
    storageNote: 'Reseal kraft bag or transfer to airtight glass canister.',
    availability: 'In Stock',
    featured: false,
    visual: {
      type: 'illustration',
      variant: 'rolled-oats',
      label: 'Heirloom Rolled Oats',
      sublabel: '1.5 lb · Whole Grain',
    },
  },
  {
    id: 'single-estate-espresso',
    name: 'Huila Washed Whole Bean Coffee',
    category: 'Beverages',
    price: 19.0,
    unit: '340g matte tin',
    origin: 'San Agustín Roasters',
    description:
      'Light-medium roast single-estate Colombian coffee featuring tasting notes of toasted hazelnut, panela, and crisp plum.',
    storageNote: 'Grind immediately prior to brewing; store tin away from moisture.',
    availability: 'In Stock',
    featured: false,
    visual: {
      type: 'illustration',
      variant: 'espresso-tin',
      label: 'Huila Whole Bean',
      sublabel: '340g · Roasted Weekly',
    },
  },
  {
    id: 'ceremonial-uji-matcha',
    name: 'First-Harvest Uji Matcha',
    category: 'Beverages',
    price: 26.0,
    unit: '40g sealed tin',
    origin: 'Kyoto Prefecture',
    description:
      'Shade-grown tencha leaves granite-milled in small lots for balanced umami sweetness and vibrant emerald crema.',
    storageNote: 'Refrigerate sealed tin after opening; sift before whisking.',
    availability: 'Seasonal Harvest',
    featured: false,
    visual: {
      type: 'illustration',
      variant: 'uji-matcha',
      label: 'First-Harvest Matcha',
      sublabel: '40g · Stone-Ground',
    },
  },
];

export const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Produce',
  'Bakery & Dairy',
  'Pantry',
  'Beverages',
];
