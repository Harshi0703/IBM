/**
 * Hitchin Bakery — Central Brand Config, Product Catalog, Story & Gallery Data
 */

window.BAKERY_DATA = {
  brand: {
    name: 'Hitchin',
    fullName: 'Hitchin Bakery',
    estYear: '1985',
    tagline: 'Life is sweeter at Hitchin',
    address: '123 Bakery Lane, Ludhiana, PB',
    phone: '+91 98765 43210',
    email: 'hello@hitchinbakery.com',
    hours: 'Mon – Sun: 8 AM – 10 PM',
    currency: '$'
  },

  categories: ['Cakes', 'Pastries', 'Cookies', 'Breads', 'Coffee', 'Beverages'],

  products: [
    // CAKES
    {
      id: 'chocolate-truffle-cake',
      name: 'Chocolate Truffle Cake',
      category: 'Cakes',
      price: 6.50,
      special: true,
      badge: 'Best Seller',
      description: 'Silky Belgian dark chocolate ganache layered over moist cocoa sponge, finished with a hand-rolled truffle.',
      image: 'images/chocolate-truffle-cake.jpg',
      sizes: ['Slice (180g)', 'Half Kg ($28)', '1 Kg ($52)'],
      sizeMultipliers: [1, 4.3, 8]
    },
    {
      id: 'red-velvet-cake',
      name: 'Red Velvet Cake',
      category: 'Cakes',
      price: 7.00,
      special: false,
      badge: 'Best Seller',
      description: 'A timeless classic with cream cheese frosting and velvety crimson sponge crumbs.',
      image: 'images/red-velvet-cake.jpg',
      sizes: ['Slice (180g)', 'Half Kg ($30)', '1 Kg ($56)'],
      sizeMultipliers: [1, 4.3, 8]
    },
    {
      id: 'chocolate-fudge-cake',
      name: 'Chocolate Fudge Cake',
      category: 'Cakes',
      price: 7.00,
      special: false,
      badge: 'Rich Cocoa',
      description: 'Three layers of dense espresso-kissed fudge cake glazed with warm dark cocoa buttercream.',
      image: 'images/chocolate-fudge-cake.jpg',
      sizes: ['Slice (190g)', 'Half Kg ($30)', '1 Kg ($56)'],
      sizeMultipliers: [1, 4.3, 8]
    },
    {
      id: 'carrot-cake',
      name: 'Carrot Cake',
      category: 'Cakes',
      price: 6.50,
      special: false,
      badge: null,
      description: 'Spiced heirloom carrot sponge folded with toasted walnuts and topped with tangy cinnamon cream cheese.',
      image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=800&q=80',
      sizes: ['Slice (180g)', 'Half Kg ($28)', '1 Kg ($52)'],
      sizeMultipliers: [1, 4.3, 8]
    },
    {
      id: 'butterscotch-cake',
      name: 'Butterscotch Cake',
      category: 'Cakes',
      price: 6.50,
      special: false,
      badge: 'New',
      description: 'Golden brown-butter sponge layered with salted caramel praline crunch and whipped butterscotch cream.',
      image: 'images/butterscotch-cake.jpg',
      sizes: ['Slice (180g)', 'Half Kg ($28)', '1 Kg ($52)'],
      sizeMultipliers: [1, 4.3, 8]
    },

    // PASTRIES
    {
      id: 'vanilla-cupcake',
      name: 'Vanilla Cupcake',
      category: 'Pastries',
      price: 4.50,
      special: true,
      badge: 'Best Seller',
      description: 'Fluffy Madagascar vanilla bean sponge crowned with airy buttercream swirls and dark cocoa nibs.',
      image: 'images/vanilla-cupcake.jpg',
      sizes: ['Single', 'Box of 4 ($16)', 'Box of 6 ($24)'],
      sizeMultipliers: [1, 3.55, 5.33]
    },
    {
      id: 'classic-croissant',
      name: 'Classic Croissant',
      category: 'Pastries',
      price: 4.00,
      special: true,
      badge: 'Fresh Daily',
      description: '27-layer laminated French butter pastry baked until shattering crisp and golden.',
      image: 'images/classic-croissant.jpg',
      sizes: ['Single', 'Box of 4 ($15)'],
      sizeMultipliers: [1, 3.75]
    },
    {
      id: 'strawberry-macaron',
      name: 'Strawberry Macaron',
      category: 'Pastries',
      price: 3.50,
      special: true,
      badge: 'New',
      description: 'Crisp almond meringue shells filled with whipped garden strawberry compote ganache.',
      image: 'images/strawberry-macaron.jpg',
      sizes: ['Single', 'Gift Box of 6 ($19)', 'Box of 12 ($36)'],
      sizeMultipliers: [1, 5.4, 10.3]
    },
    {
      id: 'blueberry-tart',
      name: 'Blueberry Tart',
      category: 'Pastries',
      price: 6.00,
      special: true,
      badge: 'Seasonal',
      description: 'Sweet shortcrust pastry shell filled with silky vanilla bean custard and plump wild blueberries.',
      image: 'images/blueberry-tart.jpg',
      sizes: ['Individual Tart', 'Sharing 6" ($26)'],
      sizeMultipliers: [1, 4.33]
    },

    // COOKIES
    {
      id: 'brown-butter-choc-cookie',
      name: 'Brown Butter Choc Chip Cookie',
      category: 'Cookies',
      price: 3.25,
      special: true,
      badge: 'Best Seller',
      description: 'Crisp caramelized edges with a gooey center studded with 70% dark chocolate chunks and sea salt.',
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
      sizes: ['Single', 'Tin of 6 ($18)'],
      sizeMultipliers: [1, 5.5]
    },
    {
      id: 'pistachio-biscotti',
      name: 'Roasted Pistachio Biscotti',
      category: 'Cookies',
      price: 4.00,
      special: false,
      badge: null,
      description: 'Twice-baked crisp Italian almond and green pistachio cookies, ideal for dunking in espresso.',
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80',
      sizes: ['Pack of 3', 'Jar of 10 ($12)'],
      sizeMultipliers: [1, 3]
    },
    {
      id: 'oatmeal-cranberry-cookie',
      name: 'Spiced Oatmeal Cranberry Cookie',
      category: 'Cookies',
      price: 3.50,
      special: false,
      badge: 'New',
      description: 'Rolled oats, warm cinnamon, and tart dried cranberries baked to chewy perfection.',
      image: 'https://images.unsplash.com/photo-1590080874088-eec64895b423?auto=format&fit=crop&w=800&q=80',
      sizes: ['Single', 'Tin of 6 ($19)'],
      sizeMultipliers: [1, 5.4]
    },
    {
      id: 'hazel-shortbread',
      name: 'Hazelnut Meltaway Shortbread',
      category: 'Cookies',
      price: 4.25,
      special: false,
      badge: null,
      description: 'Buttery Scottish-style shortbread infused with roasted Piedmont hazelnuts.',
      image: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?auto=format&fit=crop&w=800&q=80',
      sizes: ['Pack of 4', 'Gift Box ($16)'],
      sizeMultipliers: [1, 3.76]
    },

    // BREADS
    {
      id: 'country-sourdough',
      name: 'Country Artisan Sourdough',
      category: 'Breads',
      price: 7.50,
      special: false,
      badge: 'Best Seller',
      description: '36-hour cold-fermented crusty loaf with an open honeycombed crumb and gentle tang.',
      image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80',
      sizes: ['Whole Loaf (750g)'],
      sizeMultipliers: [1]
    },
    {
      id: 'french-brioche',
      name: 'Golden Butter Brioche',
      category: 'Breads',
      price: 6.75,
      special: false,
      badge: null,
      description: 'Feather-light, rich French braided loaf enriched with farm eggs and cultured butter.',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
      sizes: ['Whole Loaf (500g)'],
      sizeMultipliers: [1]
    },
    {
      id: 'rosemary-focaccia',
      name: 'Rosemary Sea Salt Focaccia',
      category: 'Breads',
      price: 6.25,
      special: false,
      badge: 'New',
      description: 'Pillow-soft olive oil hearth bread dimpled with fresh garden rosemary and flaky sea salt.',
      image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=800&q=80',
      sizes: ['Half Slab', 'Full Slab ($12)'],
      sizeMultipliers: [1, 1.92]
    },
    {
      id: 'multigrain-seed-loaf',
      name: 'Honey Oat Multigrain Loaf',
      category: 'Breads',
      price: 6.50,
      special: false,
      badge: null,
      description: 'Wholesome seeded loaf coated in toasted sunflower, flax, and pumpkin seeds.',
      image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=800&q=80',
      sizes: ['Whole Loaf (650g)'],
      sizeMultipliers: [1]
    },

    // COFFEE
    {
      id: 'caramel-velvet-latte',
      name: 'Caramel Velvet Latte',
      category: 'Coffee',
      price: 4.75,
      special: true,
      badge: 'Best Seller',
      description: 'Double ristretto pulled from medium-roast Arabica beans with steamed milk and house caramel.',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
      sizes: ['Regular (8 oz)', 'Large (12 oz)'],
      sizeMultipliers: [1, 1.25]
    },
    {
      id: 'classic-cappuccino',
      name: 'Artisan Cappuccino',
      category: 'Coffee',
      price: 4.25,
      special: false,
      badge: null,
      description: 'Rich espresso balanced with silky micro-foam and a dusting of Dutch cocoa.',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
      sizes: ['Regular (8 oz)', 'Large (12 oz)'],
      sizeMultipliers: [1, 1.25]
    },
    {
      id: 'iced-vanilla-cold-brew',
      name: 'Iced Vanilla Bean Cold Brew',
      category: 'Coffee',
      price: 5.00,
      special: false,
      badge: 'New',
      description: '18-hour slow-steeped cold brew finished with sweet vanilla cream float.',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
      sizes: ['Regular (12 oz)', 'Large (16 oz)'],
      sizeMultipliers: [1, 1.2]
    },
    {
      id: 'mocha-hazelnut',
      name: 'Dark Chocolate Hazelnut Mocha',
      category: 'Coffee',
      price: 5.25,
      special: false,
      badge: null,
      description: 'Velvety melted dark chocolate, roasted hazelnut syrup, and double espresso.',
      image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80',
      sizes: ['Regular (8 oz)', 'Large (12 oz)'],
      sizeMultipliers: [1, 1.25]
    },

    // BEVERAGES
    {
      id: 'belgian-hot-chocolate',
      name: 'Belgian Spiced Hot Chocolate',
      category: 'Beverages',
      price: 5.25,
      special: false,
      badge: 'Winter Favorite',
      description: 'Melted 64% Belgian couverture chocolate whisked into steamed milk with toasted marshmallow.',
      image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80',
      sizes: ['Regular (8 oz)', 'Large (12 oz)'],
      sizeMultipliers: [1, 1.25]
    },
    {
      id: 'strawberry-rose-cooler',
      name: 'Strawberry Rose Milkshake',
      category: 'Beverages',
      price: 5.50,
      special: false,
      badge: 'New',
      description: 'Fresh macerated strawberries blended with vanilla bean gelato and a hint of damask rose.',
      image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
      sizes: ['Tall Glass (12 oz)'],
      sizeMultipliers: [1]
    },
    {
      id: 'peach-iced-tea',
      name: 'White Peach Jasmine Iced Tea',
      category: 'Beverages',
      price: 4.00,
      special: false,
      badge: null,
      description: 'Fragrant cold-brewed jasmine green tea infused with ripe white peach nectar.',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
      sizes: ['Regular (12 oz)', 'Large (16 oz)'],
      sizeMultipliers: [1, 1.25]
    },
    {
      id: 'matcha-cream-latte',
      name: 'Ceremonial Matcha Cream Latte',
      category: 'Beverages',
      price: 5.25,
      special: false,
      badge: null,
      description: 'Uji stone-ground green tea whisked over oat milk with honey foam.',
      image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80',
      sizes: ['Regular (10 oz)', 'Large (14 oz)'],
      sizeMultipliers: [1, 1.2]
    }
  ],

  milestones: [
    {
      year: '1985',
      title: 'The First Brick Oven in Ludhiana',
      text: 'Clara & Harpreet Hitchin opened a cozy 12-seat corner bakehouse on Bakery Lane with two copper mixers and heirloom family recipes.'
    },
    {
      year: '1998',
      title: 'French Lamination & Espresso Bar',
      text: 'Introduced stone-hearth sourdough loaves, 27-layer butter croissants, and our signature single-origin coffee counter.'
    },
    {
      year: '2012',
      title: 'Custom Celebration Atelier',
      text: 'Launched our bespoke wedding and celebration cake studio, crafting over 15,000 custom tiered cakes across Punjab.'
    },
    {
      year: '2026',
      title: '40+ Years of Baking Bliss',
      text: 'Still family-run and baking every morning at 4 AM with organic stone-milled flour, cultured butter, and real vanilla pods.'
    }
  ],

  team: [
    {
      name: 'Elena Hitchin',
      role: 'Head Pastry Chef & Co-Founder',
      bio: 'Trained in Lyon and Ludhiana, Elena oversees every laminated croissant and seasonal fruit tart.',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=700&q=80'
    },
    {
      name: 'Aarav Mehta',
      role: 'Master Chocolatier & Cake Artist',
      bio: 'Specializes in Belgian ganache mirror glazes, sculptural wedding cakes, and truffle creations.',
      image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=700&q=80'
    },
    {
      name: 'Sana Gill',
      role: 'Artisan Boulanger & Roaster',
      bio: 'Tends our 40-year sourdough starter and curates our small-batch Arabica espresso blends.',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80'
    }
  ],

  gallery: [
    { id: 1, title: 'Signature Cake & Pastry Pedestal', category: 'Cakes', image: 'images/hero-pastries.jpg' },
    { id: 2, title: 'Morning Croissants Fresh from the Deck Oven', category: 'Pastries', image: 'images/classic-croissant.jpg' },
    { id: 3, title: 'Warm Oak & Sunlight at Hitchin Bakery', category: 'Bakery', image: 'images/bakery-interior.jpg' },
    { id: 4, title: 'Three-Tier Red Velvet Celebration Cake', category: 'Cakes', image: 'images/red-velvet-cake.jpg' },
    { id: 5, title: 'Wild Blueberry Vanilla Custard Tart', category: 'Pastries', image: 'images/blueberry-tart.jpg' },
    { id: 6, title: 'Rosetta Cappuccino & Strawberry Macaron', category: 'Coffee', image: 'images/coffee-macaron.jpg' },
    { id: 7, title: 'Belgian Chocolate Truffle Layer Slice', category: 'Cakes', image: 'images/chocolate-truffle-cake.jpg' },
    { id: 8, title: 'Madagascar Vanilla Swirl Cupcake', category: 'Pastries', image: 'images/vanilla-cupcake.jpg' },
    { id: 9, title: 'Parisian Pink Strawberry Macaron', category: 'Pastries', image: 'images/strawberry-macaron.jpg' },
    { id: 10, title: '36-Hour Fermented Artisan Sourdough', category: 'Bakery', image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=80' },
    { id: 11, title: 'Espresso Pour & Morning Latte Art', category: 'Coffee', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80' },
    { id: 12, title: 'Dark Chocolate Ganache Fudge Cake', category: 'Cakes', image: 'images/chocolate-fudge-cake.jpg' }
  ]
};
