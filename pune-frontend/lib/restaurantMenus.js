// Curated real Pune signature menus + deterministic cuisine & budget-scaled menus
// so every restaurant in the 4,698-spot directory has an authentic, realistic menu.

const ICONIC_MENUS = {
  vaishali: [
    {
      section: "Signature Dosas & Tiffin",
      items: [
        { name: "SPDP (Sev Puri Dahi Puri)", desc: "Crisp puris topped with spiced potatoes, chilled curd, sweet & tangy chutneys.", price: 115, veg: true, signature: true },
        { name: "Mysore Masala Dosa", desc: "Golden fermented crepe smeared with fiery garlic-chili chutney and potato bhaji.", price: 155, veg: true, signature: true },
        { name: "Cheese Onion Uttapam", desc: "Thick savory rice pancake studded with caramelized onions and grated cheddar.", price: 165, veg: true },
        { name: "Idli Vada Sambar", desc: "Steamed rice cakes and crisp medu vada served with piping hot drumstick sambar.", price: 110, veg: true },
      ],
    },
    {
      section: "Filter Coffee & Coolers",
      items: [
        { name: "Madras Filter Coffee", desc: "Traditional brass-tumbler decoction coffee with frothed whole milk.", price: 65, veg: true, signature: true },
        { name: "Cold Coffee with Ice Cream", desc: "Thick blended FC Road classic topped with vanilla scoop.", price: 135, veg: true },
      ],
    },
  ],
  "sp's biryani": [
    {
      section: "Dum Biryani & Kebabs",
      items: [
        { name: "Sajuk Tup Mutton Biryani", desc: "Slow-cooked aromatic basmati layered with tender spiced mutton and pure cow ghee.", price: 420, veg: false, signature: true },
        { name: "Chicken Dum Biryani", desc: "Classic Sadashiv Peth style fragrant rice sealed on dum with browned onions.", price: 340, veg: false, signature: true },
        { name: "Subz Dum Biryani", desc: "Seasonal vegetables, paneer cubes, and saffron basmati served with raita.", price: 270, veg: true },
        { name: "Chicken Tandoori (Half)", desc: "Char-grilled overnight yogurt-marinated chicken with mint chutney.", price: 310, veg: false },
      ],
    },
    {
      section: "Accompaniments & Sweets",
      items: [
        { name: "Solkadhi", desc: "Chilled kokum and coconut milk digestive spiced with green chili and garlic.", price: 85, veg: true, signature: true },
        { name: "Matka Phirni", desc: "Cardamom-scented slow-simmered rice pudding set in earthen clay.", price: 110, veg: true },
      ],
    },
  ],
  "kayani bakery": [
    {
      section: "Heritage Bakes",
      items: [
        { name: "Shrewsbury Biscuits (250g)", desc: "Pune's legendary melt-in-the-mouth buttery shortbread baked fresh every morning.", price: 190, veg: true, signature: true },
        { name: "Mawa Cake (Box of 6)", desc: "Dense, fragrant cardamom-kissed Irani milk-solid sponge muffins.", price: 160, veg: true, signature: true },
        { name: "Chocolate Walnut Brownie", desc: "Fudgy old-school Camp bakery square packed with toasted walnuts.", price: 95, veg: true },
        { name: "Ginger Biscuits", desc: "Crisp spiced tea biscuits with warm candied ginger notes.", price: 140, veg: true },
      ],
    },
  ],
  "cafe goodluck": [
    {
      section: "Irani Classics",
      items: [
        { name: "Bun Maska", desc: "Warm pillowy Irani sweet bun generously slathered with salted white butter.", price: 55, veg: true, signature: true },
        { name: "Keema Pav", desc: "Spiced minced mutton simmered with green peas and served with buttered pav.", price: 245, veg: false, signature: true },
        { name: "Cheese Omelette Pav", desc: "Fluffy masala omelette folded with melted cheese and toasted pav.", price: 135, veg: false },
        { name: "Chicken Kheema Ghotala", desc: "Rich spiced chicken mince folded with scrambled eggs and coriander.", price: 255, veg: false },
      ],
    },
    {
      section: "Chai & Beverages",
      items: [
        { name: "Special Irani Chai", desc: "Strong slow-boiled Assam tea finished with creamy reduced milk.", price: 40, veg: true, signature: true },
        { name: "Caramel Custard", desc: "Silky baked egg custard glazed with dark bittersweet caramel.", price: 90, veg: false },
      ],
    },
  ],
  "malaka spice": [
    {
      section: "Southeast Asian Plates",
      items: [
        { name: "Burmese Khao Suey", desc: "Velvety coconut curry noodle bowl served with fried garlic, peanuts, and lime.", price: 560, veg: true, signature: true },
        { name: "Top Hats (Kueh Pie Tee)", desc: "Crisp pastry cups filled with sweet-savory julienned vegetables and chili dip.", price: 440, veg: true, signature: true },
        { name: "Malaysian Mutton Kari Kapitan", desc: "Slow-braised lamb in fragrant lemongrass, galangal, and candlenut gravy.", price: 690, veg: false },
        { name: "Thai Green Curry with Jasmine Rice", desc: "Aromatic herb curry simmered with Thai eggplant, bamboo shoots, and sweet basil.", price: 540, veg: true },
      ],
    },
    {
      section: "Desserts & Coolers",
      items: [
        { name: "Water Chestnuts in Coconut Milk", desc: "Chilled ruby-red tapioca-coated water chestnuts in sweet coconut cream.", price: 320, veg: true, signature: true },
        { name: "Lemongrass Ginger Cooler", desc: "Fresh bruised lemongrass and ginger muddled over crushed ice.", price: 210, veg: true },
      ],
    },
  ],
  "german bakery": [
    {
      section: "All-Day Bakery & Plates",
      items: [
        { name: "Kheema Pav Platter", desc: "Koregaon Park favorite spiced minced lamb served with warm artisan rolls.", price: 420, veg: false, signature: true },
        { name: "Shakshuka Skillet", desc: "Poached eggs baked in smoky roasted tomato-pepper sauce with sourdough.", price: 360, veg: false },
        { name: "Pesto & Grilled Veg Panini", desc: "Pressed ciabatta layered with basil pesto, zucchini, bell peppers, and mozzarella.", price: 340, veg: true },
      ],
    },
    {
      section: "Pastries & Coffee",
      items: [
        { name: "Apple Strudel with Vanilla Sauce", desc: "Flaky cinnamon-apple pastry dusted with icing sugar.", price: 290, veg: true, signature: true },
        { name: "Gooey Chocolate Bomb", desc: "Warm molten dark chocolate ganache tart.", price: 270, veg: true },
        { name: "Iced Vietnamese Coffee", desc: "Dark roast pour-over swirled with chilled condensed milk.", price: 220, veg: true },
      ],
    },
  ],
};

const CUISINE_MENU_TEMPLATES = {
  "north indian": {
    starters: [
      { name: "Paneer Tikka Angara", desc: "Char-grilled cottage cheese cubes marinated in smoked Kashmiri chili yogurt.", ratio: 0.28, veg: true, signature: true },
      { name: "Murgh Malai Kebab", desc: "Succulent chicken morsels glazed with cashew cream, cardamom, and white pepper.", ratio: 0.32, veg: false },
      { name: "Hara Bhara Kebab", desc: "Crisp spinach, green pea, and roasted cumin patties with mint chutney.", ratio: 0.24, veg: true },
    ],
    mains: [
      { name: "Dal Makhani", desc: "Black lentils slow-simmered overnight with tomatoes, white butter, and cream.", ratio: 0.3, veg: true, signature: true },
      { name: "Butter Chicken", desc: "Tandoor-roasted chicken simmered in velvety fenugreek-scented tomato makhani.", ratio: 0.38, veg: false, signature: true },
      { name: "Paneer Lababdar", desc: "Soft paneer in a rich spiced onion-tomato and crushed coriander gravy.", ratio: 0.33, veg: true },
      { name: "Garlic Butter Naan", desc: "Blistered clay-oven flatbread brushed with roasted garlic and ghee.", ratio: 0.09, veg: true },
    ],
    finishes: [
      { name: "Saffron Gulab Jamun", desc: "Warm khoya dumplings steeped in rose-cardamom syrup.", ratio: 0.14, veg: true },
      { name: "Sweet Patiala Lassi", desc: "Hand-churned chilled yogurt topped with malai.", ratio: 0.12, veg: true },
    ],
  },
  biryani: {
    starters: [
      { name: "Chicken 65", desc: "Crisp curry-leaf and garlic-tossed spiced chicken bites.", ratio: 0.28, veg: false },
      { name: "Tandoori Mushroom Tikka", desc: "Juicy button mushrooms roasted over charcoal with ajwain.", ratio: 0.25, veg: true },
    ],
    mains: [
      { name: "Hyderabadi Mutton Dum Biryani", desc: "Long-grain saffron basmati sealed on slow dum with marinated goat.", ratio: 0.44, veg: false, signature: true },
      { name: "Awadhi Chicken Dum Biryani", desc: "Fragrant kewra-scented rice layered with tender spiced chicken and burhani raita.", ratio: 0.36, veg: false, signature: true },
      { name: "Paneer Subz Dum Biryani", desc: "Aromatic spiced vegetables and grilled paneer served with mirchi ka salan.", ratio: 0.31, veg: true },
    ],
    finishes: [
      { name: "Shahi Tukda", desc: "Crisp saffron-soaked brioche topped with thickened rabri and pistachios.", ratio: 0.16, veg: true, signature: true },
      { name: "Chilled Solkadhi", desc: "Refreshing coastal kokum and coconut cooler.", ratio: 0.1, veg: true },
    ],
  },
  "south indian": {
    starters: [
      { name: "Medu Vada Sambar", desc: "Crisp lentil doughnuts served with coconut chutney and hot sambar.", ratio: 0.22, veg: true },
      { name: "Ghee Podi Mini Idli", desc: "Button idlis tossed in roasted gunpowder spice mix and warm ghee.", ratio: 0.26, veg: true, signature: true },
    ],
    mains: [
      { name: "Ghee Roast Masala Dosa", desc: "Paper-crisp fermented crepe folded with tempered potato masala.", ratio: 0.3, veg: true, signature: true },
      { name: "Mysore Cheese Dosa", desc: "Spiced red-chutney dosa finished with grated cheddar and fresh coriander.", ratio: 0.33, veg: true },
      { name: "Onion Tomato Uttapam", desc: "Soft hearth-griddled rice pancake topped with diced onions, tomatoes, and green chilies.", ratio: 0.28, veg: true },
    ],
    finishes: [
      { name: "Kumbakonam Filter Coffee", desc: "Aromatic chicory-coffee decoction frothed with hot milk.", ratio: 0.12, veg: true, signature: true },
      { name: "Pineapple Sheera", desc: "Warm semolina halwa scented with saffron and roasted cashews.", ratio: 0.16, veg: true },
    ],
  },
  chinese: {
    starters: [
      { name: "Crispy Honey Chili Lotus Stem", desc: "Wok-tossed lotus root glazed with toasted sesame and bird's-eye chili.", ratio: 0.3, veg: true, signature: true },
      { name: "Steamed Crystal Dim Sum", desc: "Delicate translucent dumplings filled with shiitake, water chestnut, and chili oil.", ratio: 0.32, veg: true, signature: true },
      { name: "Chili Garlic Pepper Chicken", desc: "Crisp wok-seared chicken tossed with scallions and crushed black pepper.", ratio: 0.34, veg: false },
    ],
    mains: [
      { name: "Burnt Garlic Hakka Noodles", desc: "Smoky wok-tossed noodles with julienned vegetables and crispy golden garlic.", ratio: 0.3, veg: true, signature: true },
      { name: "Sichuan Kung Pao Chicken", desc: "Savory-spicy stir-fry with roasted peanuts, bell peppers, and dried red chilies.", ratio: 0.36, veg: false },
      { name: "Thai Red Curry Bowl", desc: "Creamy galangal-lemongrass coconut curry served with steamed jasmine rice.", ratio: 0.38, veg: true },
    ],
    finishes: [
      { name: "Date Pancake with Vanilla Bean", desc: "Crisp sesame-crusted warm date wrap paired with cold ice cream.", ratio: 0.18, veg: true },
      { name: "Jasmine Iced Tea", desc: "Lightly sweetened floral green tea over ice.", ratio: 0.13, veg: true },
    ],
  },
  cafe: {
    starters: [
      { name: "Avocado Sourdough Toast", desc: "Smashed Hass avocado, dukkah spice, cherry tomatoes, and poached egg on country loaf.", ratio: 0.32, veg: false, signature: true },
      { name: "Truffle Parmesan Fries", desc: "Hand-cut crisp potatoes finished with white truffle oil and aged parmesan.", ratio: 0.25, veg: true },
    ],
    mains: [
      { name: "Smoked Chicken Pesto Ciabatta", desc: "Warm artisan sandwich with house basil pesto, roasted peppers, and melted mozzarella.", ratio: 0.34, veg: false, signature: true },
      { name: "Wild Mushroom Creamy Risotto", desc: "Arborio rice slow-simmered with thyme, roasted mushrooms, and parmesan.", ratio: 0.38, veg: true },
    ],
    finishes: [
      { name: "Single-Origin Pour Over", desc: "Chikmagalur estate medium roast brewed fresh to order.", ratio: 0.18, veg: true, signature: true },
      { name: "Burnt Basque Cheesecake", desc: "Caramelized crust with a custardy, lightly salted vanilla center.", ratio: 0.24, veg: true },
    ],
  },
  italian: {
    starters: [
      { name: "Burrata & Heirloom Bruschetta", desc: "Creamy burrata over charred sourdough with balsamic-glazed tomatoes and basil.", ratio: 0.32, veg: true, signature: true },
      { name: "Garlic Herb Focaccia", desc: "Warm olive-oil dimpled bread served with aged balsamic and tapenade.", ratio: 0.2, veg: true },
    ],
    mains: [
      { name: "Wood-Fired Margherita Napoletana", desc: "48-hour fermented dough, San Marzano tomato, fior di latte, and fresh basil.", ratio: 0.38, veg: true, signature: true },
      { name: "Truffle Tagliatelle Alfredo", desc: "Fresh ribbon pasta tossed in roasted garlic cream, mushrooms, and cracked pepper.", ratio: 0.4, veg: true },
      { name: "Spicy Diavola Pepperoni Pizza", desc: "Crisp blistered crust with smoky pepperoni, chili honey, and mozzarella.", ratio: 0.44, veg: false },
    ],
    finishes: [
      { name: "Classic Espresso Tiramisu", desc: "Mascarpone mousse layered over coffee-soaked savoiardi dusted with cocoa.", ratio: 0.22, veg: true, signature: true },
    ],
  },
  continental: {
    starters: [
      { name: "Roasted Tomato & Basil Velouté", desc: "Slow-roasted plum tomato soup finished with herb croutons and olive oil.", ratio: 0.22, veg: true },
      { name: "Crispy Calamari Rings", desc: "Lightly dusted squid served with charred lemon and garlic aioli.", ratio: 0.34, veg: false },
    ],
    mains: [
      { name: "Herb-Crusted Grilled Chicken", desc: "Pan-seared breast with rosemary jus, buttered mash, and charred greens.", ratio: 0.42, veg: false, signature: true },
      { name: "Spinach & Ricotta Ravioli", desc: "Handmade pasta pillows glazed in brown-butter sage emulsion.", ratio: 0.38, veg: true, signature: true },
      { name: "Mediterranean Mezze Platter", desc: "Whipped hummus, smoky baba ganoush, falafel, pickled turnips, and warm pita.", ratio: 0.36, veg: true },
    ],
    finishes: [
      { name: "Warm Dark Chocolate Fondant", desc: "Molten-center cake paired with Madagascar vanilla gelato.", ratio: 0.22, veg: true },
    ],
  },
  desserts: {
    starters: [
      { name: "Butter Croissant", desc: "Laminated French-butter pastry baked to a shatteringly crisp golden finish.", ratio: 0.22, veg: true, signature: true },
      { name: "Belgian Dark Chocolate Tart", desc: "Rich 70% dark ganache set in a toasted cocoa-almond shell.", ratio: 0.28, veg: true, signature: true },
    ],
    mains: [
      { name: "Hazelnut Praline Gateau", desc: "Layered chocolate sponge with crunchy roasted hazelnut feuilletine.", ratio: 0.32, veg: true },
      { name: "Classic New York Cheesecake", desc: "Velvety baked cream cheese slice with house berry compote.", ratio: 0.3, veg: true },
    ],
    finishes: [
      { name: "Artisan Hot Chocolate", desc: "Thick melted couverture chocolate whisked with steamed milk.", ratio: 0.2, veg: true },
    ],
  },
  "fast food": {
    starters: [
      { name: "Peri-Peri Loaded Fries", desc: "Crisp skin-on fries dusted with spiced peri-peri and aged cheddar drizzle.", ratio: 0.24, veg: true },
      { name: "Crisp Onion Rings", desc: "Golden beer-battered sweet onion rings with smoky chipotle dip.", ratio: 0.22, veg: true },
    ],
    mains: [
      { name: "Double Smash Cheeseburger", desc: "Lacy-edged seared patties, melted cheddar, house pickles, and toasted brioche.", ratio: 0.36, veg: false, signature: true },
      { name: "Crispy Paneer & Slaw Burger", desc: "Crunchy spiced paneer fillet with jalapeno slaw and garlic mayo.", ratio: 0.32, veg: true, signature: true },
      { name: "Grilled Tandoori Chicken Wrap", desc: "Char-grilled chicken strips, pickled onions, and mint yogurt in warm tortilla.", ratio: 0.3, veg: false },
    ],
    finishes: [
      { name: "Salted Caramel Thick Shake", desc: "Hand-spun gelato milkshake finished with sea-salt caramel.", ratio: 0.2, veg: true },
    ],
  },
};

const ALIAS_MAP = {
  maharashtrian: "north indian",
  mughlai: "biryani",
  kebab: "north indian",
  bbq: "north indian",
  asian: "chinese",
  thai: "chinese",
  japanese: "chinese",
  momos: "chinese",
  pizza: "italian",
  european: "continental",
  mediterranean: "continental",
  bakery: "desserts",
  "ice cream": "desserts",
  mithai: "desserts",
  "street food": "south indian",
  burger: "fast food",
  sandwich: "cafe",
  beverages: "cafe",
  "healthy food": "cafe",
};

function roundPrice(raw) {
  const clamped = Math.max(45, raw);
  return Math.round(clamped / 5) * 5;
}

export function getRestaurantMenu(restaurant) {
  if (!restaurant) return [];

  const lowerName = (restaurant.name || "").toLowerCase();
  for (const [key, sections] of Object.entries(ICONIC_MENUS)) {
    if (lowerName.includes(key)) {
      return sections;
    }
  }

  const baseCost = Number(restaurant.costForTwo) || 800;
  const rawCuisines = (restaurant.cuisines || "")
    .split(",")
    .map((c) => c.trim().toLowerCase())
    .filter(Boolean);

  let templateKey = "north indian";
  for (const c of rawCuisines) {
    if (CUISINE_MENU_TEMPLATES[c]) {
      templateKey = c;
      break;
    }
    if (ALIAS_MAP[c] && CUISINE_MENU_TEMPLATES[ALIAS_MAP[c]]) {
      templateKey = ALIAS_MAP[c];
      break;
    }
  }

  const tpl = CUISINE_MENU_TEMPLATES[templateKey];
  const scale = (items) =>
    items.map((item) => ({
      ...item,
      price: roundPrice(baseCost * item.ratio),
    }));

  return [
    { section: "Small Plates & Starters", items: scale(tpl.starters) },
    { section: "Signature Mains", items: scale(tpl.mains) },
    { section: "Drinks & Desserts", items: scale(tpl.finishes) },
  ];
}

export function getMustOrderDish(restaurant) {
  const sections = getRestaurantMenu(restaurant);
  for (const sec of sections) {
    const sig = sec.items.find((i) => i.signature);
    if (sig) return sig;
  }
  return sections[0]?.items?.[0] || null;
}
