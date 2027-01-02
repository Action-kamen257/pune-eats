// Curated, verified 640x400 WebP food photography mapped to Pune restaurant cuisines.
const CUISINE_PHOTOS = {
  "north indian": [
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  biryani: [
    "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  chinese: [
    "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  "south indian": [
    "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  "fast food": [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  pizza: [
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  italian: [
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  continental: [
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  cafe: [
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  desserts: [
    "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  seafood: [
    "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  "street food": [
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  beverages: [
    "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  kebab: [
    "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=640&h=400&q=75",
  ],
  "healthy food": [
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=640&h=400&q=75",
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=640&h=400&q=75",
  ],
};

const ALIASES = {
  maharashtrian: "north indian",
  mughlai: "biryani",
  malwani: "seafood",
  asian: "chinese",
  thai: "chinese",
  japanese: "seafood",
  momos: "chinese",
  bakery: "desserts",
  "ice cream": "desserts",
  mithai: "desserts",
  burger: "fast food",
  sandwich: "fast food",
  rolls: "street food",
  "finger food": "kebab",
  "bar food": "kebab",
  bbq: "kebab",
  salad: "healthy food",
  european: "continental",
  mediterranean: "continental",
  american: "fast food",
  mexican: "continental",
  "tea": "cafe",
  "coffee": "cafe",
  juices: "beverages",
  shakes: "beverages",
};

const FALLBACK_POOL = [
  ...CUISINE_PHOTOS["north indian"],
  ...CUISINE_PHOTOS.continental,
  ...CUISINE_PHOTOS.chinese,
  ...CUISINE_PHOTOS.biryani,
];

function hashSeed(input) {
  const str = String(input ?? "");
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const ALL_UNIQUE_PHOTOS = Array.from(
  new Set(Object.values(CUISINE_PHOTOS).flat())
);

export function getRestaurantPhotos(restaurant, count = 4, usedCovers = null) {
  // Prefer custom stored photos from Supabase if present
  if (Array.isArray(restaurant?.photos) && restaurant.photos.length > 0) {
    const custom = restaurant.photos.slice(0, count);
    if (usedCovers && custom[0]) usedCovers.add(custom[0]);
    return custom;
  }

  const seed = hashSeed(restaurant?._id ?? restaurant?.name ?? "pune");
  const rawCuisines = (restaurant?.cuisines || "")
    .split(",")
    .map((c) => c.trim().toLowerCase())
    .filter(Boolean);

  const matchedPools = [];
  for (const c of rawCuisines) {
    const key = CUISINE_PHOTOS[c] ? c : ALIASES[c];
    if (key && CUISINE_PHOTOS[key]) {
      matchedPools.push(CUISINE_PHOTOS[key]);
    }
  }

  const candidates = [];
  const candSeen = new Set();

  if (matchedPools.length > 0) {
    let round = 0;
    while (round < 4) {
      for (let p = 0; p < matchedPools.length; p++) {
        const pool = matchedPools[(p + seed) % matchedPools.length];
        const url = pool[(seed + round + p) % pool.length];
        if (!candSeen.has(url)) {
          candSeen.add(url);
          candidates.push(url);
        }
      }
      round++;
    }
  }

  // Append remaining global unique pool deterministically
  const startIdx = seed % ALL_UNIQUE_PHOTOS.length;
  for (let i = 0; i < ALL_UNIQUE_PHOTOS.length; i++) {
    const url = ALL_UNIQUE_PHOTOS[(startIdx + i) % ALL_UNIQUE_PHOTOS.length];
    if (!candSeen.has(url)) {
      candSeen.add(url);
      candidates.push(url);
    }
  }

  // Ensure the cover photo (index 0) is never repeated across cards on the same page
  const picked = [];
  const pickedSet = new Set();
  if (usedCovers) {
    const uniqueCover =
      candidates.find((url) => !usedCovers.has(url)) || candidates[0];
    if (uniqueCover) {
      picked.push(uniqueCover);
      pickedSet.add(uniqueCover);
      usedCovers.add(uniqueCover);
    }
  }

  for (const url of candidates) {
    if (picked.length >= count) break;
    if (!pickedSet.has(url)) {
      picked.push(url);
      pickedSet.add(url);
    }
  }

  return picked;
}
