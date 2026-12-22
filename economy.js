// RockBot Maths — Virtual Pet Economy, UK 20% VAT Tax Man, Mini-CEO Business & Bank Ledger

export const VAT_RATE = 0.2; // UK-style 20% VAT on non-essentials; 0% on everyday essentials
export const DEFAULT_BUSINESS_COINS = 150;
export const MAX_LEDGER_ENTRIES = 60;

/* ================= EXPANDED MYPET STORE CATALOG ================= */
// Essentials (Everyday Foods, Rainbow Produce, Health Essentials) = 0% VAT
// Non-Essentials (Sometimes Foods, Treats, Toys, Wearables) = +20% VAT (priced in multiples of 5c for clean integer VAT)
export const PET_SHOP_ITEMS = [
  // Everyday Foods & Rainbow Fruits/Veggies (0% VAT)
  { id: "food_apple", cat: "food", group: "everyday", name: "Apple", price: 7, val: 22, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_bread", cat: "food", group: "everyday", name: "Whole Grain Bread", price: 8, val: 28, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_milk", cat: "food", group: "everyday", name: "Fresh Milk", price: 9, val: 26, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_eggs", cat: "food", group: "everyday", name: "Farm Eggs", price: 10, val: 32, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_cheese", cat: "food", group: "everyday", name: "Cheddar Cheese", price: 12, val: 34, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_rice", cat: "food", group: "everyday", name: "Steamed Rice", price: 8, val: 28, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_potato", cat: "food", group: "everyday", name: "Baked Potato", price: 7, val: 24, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_tuna", cat: "food", group: "everyday", name: "Tuna Tin", price: 11, val: 36, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_bagel", cat: "food", group: "everyday", name: "Sesame Bagel", price: 7, val: 24, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_banana", cat: "food", group: "rainbow", name: "Sweet Banana", price: 5, val: 18, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_carrot", cat: "food", group: "rainbow", name: "Orange Carrots", price: 6, val: 20, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_broccoli", cat: "food", group: "rainbow", name: "Green Broccoli", price: 8, val: 25, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_strawberry", cat: "food", group: "rainbow", name: "Red Strawberries", price: 9, val: 26, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_blueberry", cat: "food", group: "rainbow", name: "Purple Blueberries", price: 11, val: 30, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_watermelon", cat: "food", group: "rainbow", name: "Watermelon Slice", price: 8, val: 24, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_cherries", cat: "food", group: "rainbow", name: "Sweet Cherries", price: 9, val: 24, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_orange", cat: "food", group: "rainbow", name: "Juicy Orange", price: 6, val: 20, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_peach", cat: "food", group: "rainbow", name: "Sweet Peach", price: 7, val: 22, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_kiwi", cat: "food", group: "rainbow", name: "Green Kiwi", price: 7, val: 22, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_grapes", cat: "food", group: "rainbow", name: "Green Grapes", price: 8, val: 24, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_avocado", cat: "food", group: "rainbow", name: "Fresh Avocado", price: 11, val: 32, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_cucumber", cat: "food", group: "rainbow", name: "Crisp Cucumber", price: 6, val: 18, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_pear", cat: "food", group: "rainbow", name: "Sweet Pear", price: 7, val: 22, stat: "hunger", type: "consumable", taxable: false },
  { id: "food_plum", cat: "food", group: "rainbow", name: "Purple Plum", price: 7, val: 22, stat: "hunger", type: "consumable", taxable: false },

  // Treats & Sometimes Foods (+20% VAT — multiples of 5c for clean integer VAT)
  { id: "food_lollipop", cat: "treats", group: "treat", name: "Heart Lollipop", price: 5, val: 16, stat: "happiness", type: "consumable", taxable: true },
  { id: "food_donut", cat: "treats", group: "treat", name: "Glazed Donut", price: 10, val: 24, stat: "happiness", type: "consumable", taxable: true },
  { id: "food_chocolate", cat: "treats", group: "treat", name: "Choc Brownies", price: 10, val: 24, stat: "happiness", type: "consumable", taxable: true },
  { id: "food_croissant", cat: "treats", group: "treat", name: "Butter Croissant", price: 10, val: 28, stat: "hunger", type: "consumable", taxable: true },
  { id: "food_popcorn", cat: "treats", group: "treat", name: "Sweet Popcorn", price: 10, val: 24, stat: "happiness", type: "consumable", taxable: true },
  { id: "food_fries", cat: "treats", group: "sometimes", name: "Crispy Fries", price: 10, val: 30, stat: "hunger", type: "consumable", taxable: true },
  { id: "food_biscuit", cat: "treats", group: "treat", name: "Cream Biscuit", price: 10, val: 22, stat: "happiness", type: "consumable", taxable: true },
  { id: "food_orangejuice", cat: "treats", group: "treat", name: "Orange Juice", price: 10, val: 26, stat: "happiness", type: "consumable", taxable: true },
  { id: "food_applejuice", cat: "treats", group: "treat", name: "Apple Juice", price: 10, val: 26, stat: "happiness", type: "consumable", taxable: true },
  { id: "food_cookies", cat: "treats", group: "treat", name: "Choc Chip Cookies", price: 15, val: 30, stat: "happiness", type: "consumable", taxable: true },
  { id: "food_icecream", cat: "treats", group: "treat", name: "Ice Cream Cone", price: 15, val: 32, stat: "happiness", type: "consumable", taxable: true },
  { id: "food_waffles", cat: "treats", group: "treat", name: "Syrup Waffles", price: 15, val: 36, stat: "hunger", type: "consumable", taxable: true },
  { id: "food_hotdog", cat: "treats", group: "sometimes", name: "Classic Hot Dog", price: 15, val: 38, stat: "hunger", type: "consumable", taxable: true },
  { id: "food_smoothie", cat: "treats", group: "treat", name: "Berry Smoothie", price: 20, val: 42, stat: "hunger", type: "consumable", taxable: true },
  { id: "food_burger", cat: "treats", group: "sometimes", name: "Gourmet Burger", price: 20, val: 50, stat: "hunger", type: "consumable", taxable: true },
  { id: "food_pizza", cat: "treats", group: "sometimes", name: "Cheese Pizza", price: 25, val: 60, stat: "hunger", type: "consumable", taxable: true },
  { id: "food_choccake", cat: "treats", group: "treat", name: "Chocolate Cake", price: 25, val: 55, stat: "happiness", type: "consumable", taxable: true },
  { id: "food_sushi", cat: "treats", group: "sometimes", name: "Sushi Platter", price: 30, val: 65, stat: "hunger", type: "consumable", taxable: true },

  // Health & First Aid (Essential Health = 0% VAT)
  { id: "med_first_aid", cat: "medicine", group: "essential", name: "First Aid Kit", price: 10, val: 35, stat: "health", type: "consumable", taxable: false },
  { id: "med_potion", cat: "medicine", group: "essential", name: "Health Potion", price: 25, val: 55, stat: "health", type: "consumable", taxable: false },
  { id: "med_super", cat: "medicine", group: "essential", name: "Super Vitamin", price: 45, val: 85, stat: "health", type: "consumable", taxable: false },

  // Toys & Wearables (Non-Essentials = +20% VAT)
  { id: "toy_ball", cat: "toy", group: "nonessential", name: "Laser Ball", price: 15, val: 30, stat: "happiness", type: "consumable", taxable: true },
  { id: "toy_rocket", cat: "toy", group: "nonessential", name: "Space Rocket", price: 40, val: 60, stat: "happiness", type: "consumable", taxable: true },
  { id: "hat_bunny", cat: "hat", group: "nonessential", name: "Bunny Ears Hat", price: 50, stat: "hat", type: "wearable", taxable: true },
  { id: "hat_cat", cat: "hat", group: "nonessential", name: "Kitty Cat Hat", price: 50, stat: "hat", type: "wearable", taxable: true },
  { id: "hat_crown", cat: "hat", group: "nonessential", name: "Royal Crown", price: 90, stat: "hat", type: "wearable", taxable: true },
  { id: "hat_rocket", cat: "hat", group: "nonessential", name: "Space Rocket Hat", price: 80, stat: "hat", type: "wearable", desc: "25 Qs · 6s each · every 15m", taxable: true },
  { id: "acc_phones", cat: "accessory", group: "nonessential", name: "DJ Headphones", price: 65, stat: "headphones", type: "wearable", taxable: true },
  { id: "cloth_hoodie", cat: "clothes", group: "nonessential", name: "Cool Hoodie", price: 70, stat: "clothes", type: "wearable", taxable: true },
  { id: "cloth_dress", cat: "clothes", group: "nonessential", name: "Rainbow Dress", price: 80, stat: "dress", type: "wearable", taxable: true },
  { id: "shoes_sneakers", cat: "shoes", group: "nonessential", name: "Turbo Sneakers", price: 45, stat: "shoes", type: "wearable", taxable: true }
];

/* ================= MINI-CEO BUSINESS CATALOGS ================= */
// 1. Fresh Market & Raw Kitchen Ingredients (0% VAT Essentials — Everyday + Eat the Rainbow)
export const MARKET_GOODS = [
  { id: "ing_bread", iconId: "food_bread", name: "Bread Loaf", wholesale: 4, retail: 8, taxable: false, group: "Everyday" },
  { id: "ing_milk", iconId: "food_milk", name: "Fresh Milk", wholesale: 5, retail: 9, taxable: false, group: "Everyday" },
  { id: "ing_eggs", iconId: "food_eggs", name: "Farm Eggs", wholesale: 6, retail: 10, taxable: false, group: "Everyday" },
  { id: "ing_cheese", iconId: "food_cheese", name: "Cheddar Cheese", wholesale: 6, retail: 12, taxable: false, group: "Everyday" },
  { id: "ing_pasta", iconId: "food_pasta", name: "Pasta Pack", wholesale: 4, retail: 9, taxable: false, group: "Everyday" },
  { id: "ing_rice", iconId: "food_rice", name: "White Rice", wholesale: 4, retail: 8, taxable: false, group: "Everyday" },
  { id: "ing_potato", iconId: "food_potato", name: "Farm Potatoes", wholesale: 3, retail: 7, taxable: false, group: "Everyday" },
  { id: "ing_sweetpotato", iconId: "food_sweetpotato", name: "Sweet Potato", wholesale: 4, retail: 8, taxable: false, group: "Rainbow" },
  { id: "ing_bagel", iconId: "food_bagel", name: "Sesame Bagel", wholesale: 3, retail: 7, taxable: false, group: "Everyday" },
  { id: "ing_chicken", iconId: "food_chicken", name: "Roast Chicken", wholesale: 7, retail: 14, taxable: false, group: "Everyday" },
  { id: "ing_steak", iconId: "food_steak", name: "Beef Steak", wholesale: 9, retail: 17, taxable: false, group: "Everyday" },
  { id: "ing_tuna", iconId: "food_tuna", name: "Tuna Tin", wholesale: 6, retail: 11, taxable: false, group: "Everyday" },
  { id: "ing_shrimp", iconId: "food_shrimp", name: "Fresh Shrimp", wholesale: 8, retail: 15, taxable: false, group: "Everyday" },
  { id: "ing_apple", iconId: "food_apple", name: "Red Apples", wholesale: 4, retail: 7, taxable: false, group: "Rainbow" },
  { id: "ing_watermelon", iconId: "food_watermelon", name: "Watermelon", wholesale: 4, retail: 8, taxable: false, group: "Rainbow" },
  { id: "ing_pepper", iconId: "food_pepper", name: "Red Pepper", wholesale: 4, retail: 8, taxable: false, group: "Rainbow" },
  { id: "ing_strawberry", iconId: "food_strawberry", name: "Strawberries", wholesale: 5, retail: 9, taxable: false, group: "Rainbow" },
  { id: "ing_cherries", iconId: "food_cherries", name: "Sweet Cherries", wholesale: 5, retail: 9, taxable: false, group: "Rainbow" },
  { id: "ing_tomato", iconId: "food_tomato", name: "Tomatoes", wholesale: 3, retail: 6, taxable: false, group: "Rainbow" },
  { id: "ing_carrot", iconId: "food_carrot", name: "Carrots", wholesale: 3, retail: 6, taxable: false, group: "Rainbow" },
  { id: "ing_orange", iconId: "food_orange", name: "Juicy Orange", wholesale: 3, retail: 6, taxable: false, group: "Rainbow" },
  { id: "ing_peach", iconId: "food_peach", name: "Sweet Peach", wholesale: 4, retail: 7, taxable: false, group: "Rainbow" },
  { id: "ing_lemon", iconId: "food_lemon", name: "Fresh Lemon", wholesale: 3, retail: 6, taxable: false, group: "Rainbow" },
  { id: "ing_banana", iconId: "food_banana", name: "Bananas", wholesale: 2, retail: 5, taxable: false, group: "Rainbow" },
  { id: "ing_broccoli", iconId: "food_broccoli", name: "Broccoli", wholesale: 4, retail: 8, taxable: false, group: "Rainbow" },
  { id: "ing_kiwi", iconId: "food_kiwi", name: "Green Kiwi", wholesale: 4, retail: 7, taxable: false, group: "Rainbow" },
  { id: "ing_grapes", iconId: "food_grapes", name: "Green Grapes", wholesale: 4, retail: 8, taxable: false, group: "Rainbow" },
  { id: "ing_spinach", iconId: "food_spinach", name: "Baby Spinach", wholesale: 3, retail: 7, taxable: false, group: "Rainbow" },
  { id: "ing_avocado", iconId: "food_avocado", name: "Fresh Avocado", wholesale: 6, retail: 11, taxable: false, group: "Rainbow" },
  { id: "ing_cucumber", iconId: "food_cucumber", name: "Cucumber", wholesale: 3, retail: 6, taxable: false, group: "Rainbow" },
  { id: "ing_pear", iconId: "food_pear", name: "Sweet Pear", wholesale: 4, retail: 7, taxable: false, group: "Rainbow" },
  { id: "ing_blueberry", iconId: "food_blueberry", name: "Blueberries", wholesale: 6, retail: 11, taxable: false, group: "Rainbow" },
  { id: "ing_plum", iconId: "food_plum", name: "Purple Plum", wholesale: 4, retail: 7, taxable: false, group: "Rainbow" },
  { id: "ing_eggplant", iconId: "food_eggplant", name: "Eggplant", wholesale: 4, retail: 8, taxable: false, group: "Rainbow" }
];

// 2. Treats & Retail Shop Goods (+20% VAT Non-Essentials, retail in multiples of 5c)
export const RETAIL_GOODS = [
  { id: "ret_lollipop", iconId: "food_lollipop", name: "Heart Lollipop", wholesale: 2, retail: 5, taxable: true, group: "Treat" },
  { id: "ret_chocolate", iconId: "food_chocolate", name: "Choc Brownies", wholesale: 5, retail: 10, taxable: true, group: "Treat" },
  { id: "ret_donut", iconId: "food_donut", name: "Glazed Donut", wholesale: 5, retail: 10, taxable: true, group: "Treat" },
  { id: "ret_croissant", iconId: "food_croissant", name: "Butter Croissant", wholesale: 5, retail: 10, taxable: true, group: "Treat" },
  { id: "ret_popcorn", iconId: "food_popcorn", name: "Sweet Popcorn", wholesale: 5, retail: 10, taxable: true, group: "Treat" },
  { id: "ret_fries", iconId: "food_fries", name: "Crispy Fries", wholesale: 5, retail: 10, taxable: true, group: "Sometimes" },
  { id: "ret_biscuit", iconId: "food_biscuit", name: "Cream Biscuit", wholesale: 5, retail: 10, taxable: true, group: "Treat" },
  { id: "ret_orangejuice", iconId: "food_orangejuice", name: "Orange Juice", wholesale: 5, retail: 10, taxable: true, group: "Drink" },
  { id: "ret_applejuice", iconId: "food_applejuice", name: "Apple Juice", wholesale: 5, retail: 10, taxable: true, group: "Drink" },
  { id: "ret_cookies", iconId: "food_cookies", name: "Cookie Box", wholesale: 8, retail: 15, taxable: true, group: "Treat" },
  { id: "ret_muffin", iconId: "food_muffin", name: "Berry Muffin", wholesale: 7, retail: 15, taxable: true, group: "Treat" },
  { id: "ret_icecream", iconId: "food_icecream", name: "Ice Cream Cone", wholesale: 8, retail: 15, taxable: true, group: "Treat" },
  { id: "ret_waffles", iconId: "food_waffles", name: "Syrup Waffles", wholesale: 8, retail: 15, taxable: true, group: "Treat" },
  { id: "ret_hotdog", iconId: "food_hotdog", name: "Classic Hot Dog", wholesale: 8, retail: 15, taxable: true, group: "Sometimes" },
  { id: "ret_choccake", iconId: "food_choccake", name: "Chocolate Cake", wholesale: 13, retail: 25, taxable: true, group: "Treat" },
  { id: "ret_cake", iconId: "food_cake", name: "Party Cake", wholesale: 15, retail: 30, taxable: true, group: "Treat" },
  { id: "ret_toyball", iconId: "toy_ball", name: "Pet Laser Ball", wholesale: 8, retail: 15, taxable: true, group: "Toy" },
  { id: "ret_phones", iconId: "acc_phones", name: "Mini Headphones", wholesale: 22, retail: 40, taxable: true, group: "Accessory" }
];

// 3. Restaurant Recipes (18 Cooked Dishes from 0% VAT Market Ingredients → Sold with +20% VAT!)
export const RESTAURANT_RECIPES = [
  { id: "dish_pizza", iconId: "food_pizza", name: "Cheese Pizza", ingredients: { ing_bread: 1, ing_tomato: 1, ing_cheese: 1 }, retail: 25, taxable: true },
  { id: "dish_burger", iconId: "food_burger", name: "Gourmet Burger", ingredients: { ing_bread: 1, ing_chicken: 1, ing_cheese: 1 }, retail: 30, taxable: true },
  { id: "dish_pasta", iconId: "food_pasta_bowl", name: "Tomato Pasta", ingredients: { ing_pasta: 1, ing_tomato: 1, ing_cheese: 1 }, retail: 25, taxable: true },
  { id: "dish_salad", iconId: "food_salad", name: "Rainbow Salad", ingredients: { ing_broccoli: 1, ing_tomato: 1, ing_cucumber: 1 }, retail: 20, taxable: true },
  { id: "dish_pancakes", iconId: "food_pancakes", name: "Berry Pancakes", ingredients: { ing_eggs: 1, ing_milk: 1, ing_blueberry: 1 }, retail: 30, taxable: true },
  { id: "dish_smoothie", iconId: "food_smoothie", name: "Fruit Smoothie", ingredients: { ing_milk: 1, ing_strawberry: 1, ing_banana: 1 }, retail: 20, taxable: true },
  { id: "dish_omelet", iconId: "food_omelet", name: "Cheese Omelet", ingredients: { ing_eggs: 1, ing_cheese: 1 }, retail: 20, taxable: true },
  { id: "dish_cheesecake", iconId: "food_cheesecake", name: "Berry Cheesecake", ingredients: { ing_cheese: 1, ing_milk: 1, ing_strawberry: 1 }, retail: 30, taxable: true },
  { id: "dish_sushi", iconId: "food_sushi", name: "Sushi Platter", ingredients: { ing_rice: 1, ing_tuna: 1, ing_avocado: 1 }, retail: 35, taxable: true },
  { id: "dish_tacos", iconId: "food_tacos", name: "Crispy Tacos", ingredients: { ing_steak: 1, ing_tomato: 1, ing_cheese: 1 }, retail: 35, taxable: true },
  { id: "dish_burrito", iconId: "food_burrito", name: "Loaded Burrito", ingredients: { ing_chicken: 1, ing_rice: 1, ing_pepper: 1 }, retail: 30, taxable: true },
  { id: "dish_sandwich", iconId: "food_sandwich", name: "Club Sandwich", ingredients: { ing_bread: 1, ing_cheese: 1, ing_tomato: 1 }, retail: 20, taxable: true },
  { id: "dish_soup", iconId: "food_soup", name: "Garden Soup", ingredients: { ing_carrot: 1, ing_potato: 1, ing_spinach: 1 }, retail: 20, taxable: true },
  { id: "dish_lasagna", iconId: "food_lasagna", name: "Cheesy Lasagna", ingredients: { ing_pasta: 1, ing_tomato: 1, ing_cheese: 1 }, retail: 30, taxable: true },
  { id: "dish_ramen", iconId: "food_ramen", name: "Ramen Bowl", ingredients: { ing_pasta: 1, ing_eggs: 1, ing_chicken: 1 }, retail: 35, taxable: true },
  { id: "dish_curry", iconId: "food_curry", name: "Chicken Curry", ingredients: { ing_chicken: 1, ing_rice: 1, ing_carrot: 1 }, retail: 30, taxable: true },
  { id: "dish_frenchtoast", iconId: "food_frenchtoast", name: "Berry French Toast", ingredients: { ing_bread: 1, ing_eggs: 1, ing_strawberry: 1 }, retail: 25, taxable: true },
  { id: "dish_seafood", iconId: "food_seafood", name: "Seafood Bowl", ingredients: { ing_shrimp: 1, ing_rice: 1, ing_lemon: 1 }, retail: 40, taxable: true }
];

export const ALL_BUSINESS_ITEMS = [...MARKET_GOODS, ...RETAIL_GOODS];
export const findBusinessItem = (id) => ALL_BUSINESS_ITEMS.find((x) => x.id === id) || null;
export const findRecipe = (id) => RESTAURANT_RECIPES.find((x) => x.id === id) || null;

export function getRecipeIngredientCost(recipe) {
  let sum = 0;
  Object.entries(recipe.ingredients).forEach(([ingId, qty]) => {
    const it = findBusinessItem(ingId);
    if (it) sum += it.wholesale * qty;
  });
  return sum;
}

export function canCookRecipe(recipe, stock) {
  return Object.entries(recipe.ingredients).every(([ingId, qty]) => (stock?.[ingId] || 0) >= qty);
}

export function getRemainingStockAfterPrepCart(stock, prepCart) {
  const rem = { ...(stock || {}) };
  for (const [recId, count] of Object.entries(prepCart || {})) {
    if (!count || count <= 0) continue;
    const rec = findRecipe(recId);
    if (!rec) continue;
    for (const [ingId, need] of Object.entries(rec.ingredients)) {
      rem[ingId] = Math.max(0, (rem[ingId] || 0) - need * count);
    }
  }
  return rem;
}

export function getMaxAddableRecipeQty(recipe, stock, prepCart) {
  const rem = getRemainingStockAfterPrepCart(stock, prepCart);
  let maxAdd = 99;
  for (const [ingId, need] of Object.entries(recipe.ingredients)) {
    if (need <= 0) continue;
    maxAdd = Math.min(maxAdd, Math.floor((rem[ingId] || 0) / need));
  }
  return Math.max(0, maxAdd);
}

export function getOwnedBusinessItems(ch) {
  normalizeEconomyProfile(ch);
  const list = [];
  for (const rec of RESTAURANT_RECIPES) {
    const qty = ch.restaurantDishes[rec.id] || 0;
    if (qty > 0) {
      list.push({
        id: rec.id,
        kind: "dish",
        branch: "restaurant",
        iconId: rec.iconId,
        name: rec.name,
        avail: qty,
        unitCost: getRecipeIngredientCost(rec),
        retail: rec.retail,
        taxable: true,
        perishable: true
      });
    }
  }
  for (const it of [...MARKET_GOODS, ...RETAIL_GOODS]) {
    const qty = ch.businessStock[it.id] || 0;
    if (qty > 0) {
      list.push({
        id: it.id,
        kind: "stock",
        branch: it.branch,
        iconId: it.iconId,
        name: it.name,
        avail: qty,
        unitCost: it.wholesale,
        retail: it.retail,
        taxable: Boolean(it.taxable),
        perishable: it.branch === "market" || it.id.startsWith("ret_donut") || it.id.startsWith("ret_muffin") || it.id.startsWith("ret_icecream") || it.id.startsWith("ret_cake")
      });
    }
  }
  return list;
}

export function generateSpoilageBasket(ch) {
  const owned = getOwnedBusinessItems(ch);
  if (owned.length === 0) return {};
  const perish = owned.filter((x) => x.perishable);
  const pool = (perish.length > 0 ? perish : owned).slice().sort(() => Math.random() - 0.5);
  const picks = pool.slice(0, Math.min(pool.length, pool.length >= 2 ? 2 : 1));
  const cart = {};
  for (const item of picks) {
    cart[item.id] = Math.min(item.avail, Math.max(1, Math.min(2, Math.ceil(item.avail / 3))));
  }
  return cart;
}

export function getBusinessProfitSummary(ch) {
  normalizeEconomyProfile(ch);
  const s = ch.businessStats || {};
  const revenue = s.totalRevenue || 0;
  const costs = s.totalCosts || 0;
  const wasteLoss = s.wasteLoss || 0;
  const wasteCount = s.wasteCount || 0;
  const taxPaid = s.taxPaid || 0;
  const netProfit = revenue - costs - wasteLoss - taxPaid;
  return { revenue, costs, wasteLoss, wasteCount, taxPaid, netProfit };
}

/* ================= VAT & RECEIPT CALCULATOR ================= */
export function calcVat(amount, taxable) {
  if (!taxable) return 0;
  return Math.round(amount * VAT_RATE);
}

export function buildReceipt({ storeName, branch = "store", items = [], walletBefore = null, paidWith = null }) {
  const lines = items
    .filter((it) => it && it.qty > 0)
    .map((it) => {
      const lineSubtotal = it.qty * it.unitPrice;
      const lineVat = calcVat(lineSubtotal, Boolean(it.taxable));
      return {
        id: it.id,
        kind: it.kind || null,
        name: it.name,
        qty: it.qty,
        unitPrice: it.unitPrice,
        taxable: Boolean(it.taxable),
        vatRate: it.taxable ? 20 : 0,
        lineSubtotal,
        lineVat,
        lineTotal: lineSubtotal + lineVat
      };
    });

  const taxFreeSubtotal = lines.filter((l) => !l.taxable).reduce((s, l) => s + l.lineSubtotal, 0);
  const taxedSubtotal = lines.filter((l) => l.taxable).reduce((s, l) => s + l.lineSubtotal, 0);
  const subtotal = taxFreeSubtotal + taxedSubtotal;
  const vatTotal = lines.reduce((s, l) => s + l.lineVat, 0);
  const grandTotal = subtotal + vatTotal;

  const baseMoney = walletBefore !== null ? walletBefore : paidWith;
  const changeLeft = baseMoney !== null ? baseMoney - grandTotal : null;

  // Build playful equation matching e.g. 317 - (2 × 7) - 10 = ?
  let equationText = "";
  if (baseMoney !== null && lines.length > 0) {
    const terms = lines.map((l) => (l.qty > 1 ? `(${l.qty} × ${l.unitPrice})` : `${l.unitPrice}`));
    if (vatTotal > 0) terms.push(`${vatTotal} VAT`);
    equationText = `${baseMoney} − ${terms.join(" − ")} = ?`;
  }

  return {
    id: "rcp_" + Date.now().toString(36) + "_" + Math.floor(Math.random() * 9999),
    ts: new Date().toISOString(),
    storeName: storeName || "RockBot Store",
    branch,
    lines,
    taxFreeSubtotal,
    taxedSubtotal,
    subtotal,
    vatTotal,
    grandTotal,
    walletBefore,
    paidWith,
    changeLeft,
    equationText
  };
}

/* ================= PROFILE ECONOMY NORMALIZATION & LEDGER ================= */
export function normalizeEconomyProfile(p) {
  if (typeof p.businessCoins !== "number" || !Number.isFinite(p.businessCoins)) {
    p.businessCoins = DEFAULT_BUSINESS_COINS;
  }
  if (typeof p.taxOwed !== "number" || !Number.isFinite(p.taxOwed) || p.taxOwed < 0) {
    p.taxOwed = 0;
  }
  if (!p.businessStock || typeof p.businessStock !== "object") {
    // Starter pantry so the child can immediately serve a Market customer or cook a Restaurant dish
    p.businessStock = {
      ing_bread: 3,
      ing_milk: 3,
      ing_apple: 4,
      ing_tomato: 3,
      ing_cheese: 3,
      ing_eggs: 2,
      ret_donut: 3,
      ret_chocolate: 3
    };
  }
  if (!p.restaurantDishes || typeof p.restaurantDishes !== "object") {
    p.restaurantDishes = {
      dish_pizza: 2,
      dish_smoothie: 2
    };
  }
  if (!p.businessStats || typeof p.businessStats !== "object") {
    p.businessStats = { salesCompleted: 0, totalRevenue: 0, totalCosts: 0, taxPaid: 0, dishesCooked: 0, wasteCount: 0, wasteLoss: 0 };
  }
  ["salesCompleted", "totalRevenue", "totalCosts", "taxPaid", "dishesCooked", "wasteCount", "wasteLoss"].forEach((k) => {
    if (typeof p.businessStats[k] !== "number") p.businessStats[k] = 0;
  });
  if (!Array.isArray(p.ledger)) {
    p.ledger = [
      {
        id: "led_seed_1",
        ts: new Date().toISOString(),
        account: "business",
        type: "grant",
        title: "Mini-CEO Starter Capital",
        debit: 0,
        credit: p.businessCoins,
        balanceAfter: p.businessCoins,
        receipt: null
      }
    ];
  }
  if (p.ledger.length > MAX_LEDGER_ENTRIES) {
    p.ledger = p.ledger.slice(0, MAX_LEDGER_ENTRIES);
  }
  return p;
}

export function recordLedgerEntry(ch, { account = "personal", type = "purchase", title = "", debit = 0, credit = 0, balanceAfter = 0, receipt = null }) {
  normalizeEconomyProfile(ch);
  const entry = {
    id: "led_" + Date.now().toString(36) + "_" + Math.floor(Math.random() * 9999),
    ts: new Date().toISOString(),
    account,
    type,
    title: String(title || "Transaction").slice(0, 80),
    debit: Math.max(0, Math.round(Number(debit) || 0)),
    credit: Math.max(0, Math.round(Number(credit) || 0)),
    balanceAfter: Math.round(Number(balanceAfter) || 0),
    receipt: receipt || null
  };
  ch.ledger.unshift(entry);
  if (ch.ledger.length > MAX_LEDGER_ENTRIES) {
    ch.ledger = ch.ledger.slice(0, MAX_LEDGER_ENTRIES);
  }
  return entry;
}

/* ================= CUSTOMER ORDER & TAX MAN GENERATORS ================= */
const CUSTOMERS = ["Maya", "Oliver", "Zofia", "Lucas", "Sofia", "Mateo", "Chloe", "Noah", "Hanna", "Leo"];
const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function generateCustomerOrder(branch, ch) {
  normalizeEconomyProfile(ch);
  const customer = pick(CUSTOMERS);
  let pool = [];

  if (branch === "all") {
    pool = getOwnedBusinessItems(ch).map((it) => ({
      id: it.id,
      kind: it.kind,
      iconId: it.iconId,
      name: it.name,
      unitPrice: it.retail,
      taxable: it.taxable,
      avail: it.avail
    }));
  } else if (branch === "market") {
    pool = MARKET_GOODS.filter((it) => (ch.businessStock[it.id] || 0) > 0).map((it) => ({
      id: it.id,
      kind: "stock",
      iconId: it.iconId,
      name: it.name,
      unitPrice: it.retail,
      taxable: false,
      avail: ch.businessStock[it.id]
    }));
  } else if (branch === "shop") {
    pool = RETAIL_GOODS.filter((it) => (ch.businessStock[it.id] || 0) > 0).map((it) => ({
      id: it.id,
      kind: "stock",
      iconId: it.iconId,
      name: it.name,
      unitPrice: it.retail,
      taxable: true,
      avail: ch.businessStock[it.id]
    }));
  } else {
    pool = RESTAURANT_RECIPES.filter((r) => (ch.restaurantDishes[r.id] || 0) > 0).map((r) => ({
      id: r.id,
      kind: "dish",
      iconId: r.iconId,
      name: r.name,
      unitPrice: r.retail,
      taxable: true,
      avail: ch.restaurantDishes[r.id]
    }));
  }

  if (pool.length === 0) return null;

  const shuffled = pool.slice().sort(() => Math.random() - 0.5);
  const lineCount = Math.min(shuffled.length, Math.random() < 0.45 ? 2 : Math.min(3, shuffled.length));
  const chosen = shuffled.slice(0, Math.max(1, lineCount)).map((item) => ({
    id: item.id,
    kind: item.kind || null,
    iconId: item.iconId,
    name: item.name,
    unitPrice: item.unitPrice,
    taxable: item.taxable,
    qty: ri(1, Math.min(3, item.avail))
  }));

  const storeName =
    branch === "all" ? "Mini-CEO Counter Sale" :
    branch === "market" ? "Mini-CEO Fresh Market" :
    branch === "shop" ? "Mini-CEO Treats & Shop" :
    "Mini-CEO Restaurant";

  const previewReceipt = buildReceipt({ storeName, branch, items: chosen });
  const pad = previewReceipt.grandTotal < 40 ? 10 : previewReceipt.grandTotal < 120 ? 20 : 50;
  const paidWith = Math.ceil((previewReceipt.grandTotal + 1) / pad) * pad;
  const receipt = buildReceipt({ storeName, branch, items: chosen, paidWith });

  const askMode = Math.random() < 0.55 ? "total" : "change";

  return {
    id: "ord_" + Date.now().toString(36),
    branch,
    customer,
    askMode, // "total" = calculate grandTotal, "change" = calculate paidWith - grandTotal
    expectedAns: askMode === "total" ? receipt.grandTotal : receipt.changeLeft,
    receipt
  };
}

export function generateTaxManChallenge(ch) {
  normalizeEconomyProfile(ch);
  // Build a clear Tax Man inspection receipt mixing 0% VAT essentials (Bread/Milk/Apples) with +20% VAT items
  const ess1 = pick([
    { id: "ing_bread", name: "Bread Loaf", unitPrice: 8, taxable: false },
    { id: "ing_milk", name: "Fresh Milk", unitPrice: 9, taxable: false },
    { id: "ing_apple", name: "Red Apples", unitPrice: 7, taxable: false }
  ]);
  const ess2 = pick([
    { id: "ing_carrot", name: "Carrots", unitPrice: 6, taxable: false },
    { id: "ing_eggs", name: "Farm Eggs", unitPrice: 10, taxable: false }
  ]);
  const tax1 = pick([
    { id: "ret_donut", name: "Glazed Donut", unitPrice: 10, taxable: true },
    { id: "ret_cookies", name: "Cookie Box", unitPrice: 15, taxable: true },
    { id: "dish_pizza", name: "Cheese Pizza", unitPrice: 25, taxable: true },
    { id: "dish_burger", name: "Gourmet Burger", unitPrice: 30, taxable: true }
  ]);
  const tax2 = pick([
    { id: "ret_chocolate", name: "Chocolate Bar", unitPrice: 10, taxable: true },
    { id: "ret_icecream", name: "Ice Cream Cone", unitPrice: 15, taxable: true },
    { id: "dish_smoothie", name: "Fruit Smoothie", unitPrice: 20, taxable: true }
  ]);

  const items = [
    { ...ess1, qty: ri(1, 3) },
    { ...tax1, qty: ri(1, 2) },
    ...(Math.random() < 0.5 ? [{ ...ess2, qty: ri(1, 2) }] : [{ ...tax2, qty: 1 }])
  ];

  const receipt = buildReceipt({ storeName: "Tax Man VAT Inspection", branch: "tax", items });
  return {
    receipt,
    askVatOnly: true,
    expectedAns: receipt.vatTotal,
    settleRealTaxOwed: ch.taxOwed > 0 ? ch.taxOwed : 0
  };
}

/* ================= INFINITE CEO LEVEL ECONOMY QUESTION GENERATOR ================= */
export function generateEconomyCeoQuestion(topic, lvl, t) {
  const safeLvl = Math.max(1, Math.floor(Number(lvl) || 1));

  if (topic === "Receipts") {
    const pool = [...MARKET_GOODS.slice(0, 8), ...RETAIL_GOODS.slice(0, 4)];
    const chosen = pool.slice().sort(() => Math.random() - 0.5).slice(0, safeLvl <= 2 ? 2 : 3);
    const lines = chosen.map((it) => {
      const qty = ri(1, Math.min(6, 2 + Math.floor(safeLvl / 3)));
      const unitPrice = it.retail;
      return { id: it.id, name: it.name, qty, unitPrice, taxable: false, vatRate: 0, lineSubtotal: qty * unitPrice, lineVat: 0, lineTotal: qty * unitPrice };
    });
    const subtotal = lines.reduce((s, l) => s + l.lineSubtotal, 0);
    const receipt = { storeName: "Mini-CEO Market", lines, subtotal, vatTotal: 0, grandTotal: subtotal, hideTotal: true };
    const working = [
      ...lines.map((l) => `${l.qty} × ${l.unitPrice} = ${l.lineSubtotal} (${l.name})`),
      `${lines.map((l) => l.lineSubtotal).join(" + ")} = ${subtotal}`
    ];
    return {
      topic: "Word Problems",
      ceoTopic: "Receipts",
      prefix: "",
      text: t("qCeoReceiptTotal"),
      ans: subtotal,
      visual: { kind: "receipt", receipt },
      working
    };
  }

  if (topic === "Tax Man") {
    const ess = pick(MARKET_GOODS.slice(0, 6));
    const taxed = pick([...RETAIL_GOODS.slice(0, 5), ...RESTAURANT_RECIPES.slice(0, 4)]);
    const qEss = ri(1, Math.min(4, 2 + Math.floor(safeLvl / 5)));
    const qTax = ri(1, Math.min(4, 2 + Math.floor(safeLvl / 5)));
    const askTotal = safeLvl >= 3 && Math.random() < 0.5;
    const receipt = buildReceipt({
      storeName: "UK 20% VAT Check",
      branch: "tax",
      items: [
        { id: ess.id, name: ess.name, qty: qEss, unitPrice: ess.retail, taxable: false },
        { id: taxed.id, name: taxed.name, qty: qTax, unitPrice: taxed.retail, taxable: true }
      ]
    });
    receipt.hideVat = true;
    receipt.hideTotal = true;
    const ans = askTotal ? receipt.grandTotal : receipt.vatTotal;
    const working = [
      `${ess.name}: ${qEss} × ${ess.retail} = ${qEss * ess.retail} (0% VAT — Essential)`,
      `${taxed.name}: ${qTax} × ${taxed.retail} = ${qTax * taxed.retail} (+20% VAT → ${qTax * taxed.retail} ÷ 5 = ${receipt.vatTotal})`,
      askTotal
        ? `${receipt.subtotal} + ${receipt.vatTotal} VAT = ${receipt.grandTotal}`
        : `Tax Man collects ${receipt.vatTotal} coins`
    ];
    return {
      topic: "Percentages",
      ceoTopic: "Tax Man",
      prefix: "",
      text: askTotal ? t("qCeoTaxTotal") : t("qCeoTaxOnly"),
      ans,
      visual: { kind: "receipt", receipt },
      working
    };
  }

  if (topic === "Wallet Change") {
    const itemA = pick([
      { id: "food_apple", name: "Apple", unitPrice: 7 },
      { id: "food_bread", name: "Bread", unitPrice: 8 },
      { id: "food_milk", name: "Milk", unitPrice: 9 },
      { id: "food_carrot", name: "Carrot", unitPrice: 6 }
    ]);
    const itemB = pick([
      { id: "med_first_aid", name: "First Aid Kit", unitPrice: 10 },
      { id: "food_eggs", name: "Farm Eggs", unitPrice: 10 },
      { id: "food_cheese", name: "Cheese", unitPrice: 12 }
    ]);
    const qA = ri(2, Math.min(6, 3 + Math.floor(safeLvl / 4)));
    const qB = ri(1, Math.min(3, 1 + Math.floor(safeLvl / 6)));
    const spend = qA * itemA.unitPrice + qB * itemB.unitPrice;
    const wallet = spend + ri(15, Math.min(400, 45 + safeLvl * 14));
    const receipt = buildReceipt({
      storeName: "MyPet Store Basket",
      branch: "store",
      items: [
        { id: itemA.id, name: itemA.name, qty: qA, unitPrice: itemA.unitPrice, taxable: false },
        { id: itemB.id, name: itemB.name, qty: qB, unitPrice: itemB.unitPrice, taxable: false }
      ],
      walletBefore: wallet
    });
    receipt.hideTotal = true;
    receipt.hideChange = true;
    const ans = wallet - spend;
    const termA = qA > 1 ? `(${qA} × ${itemA.unitPrice})` : `${itemA.unitPrice}`;
    const termB = qB > 1 ? `(${qB} × ${itemB.unitPrice})` : `${itemB.unitPrice}`;
    return {
      topic: "Subtraction",
      ceoTopic: "Wallet Change",
      prefix: "",
      text: t("qCeoWalletChange", { wallet, eq: `${wallet} − ${termA} − ${termB}` }),
      ans,
      visual: { kind: "receipt", receipt },
      working: [
        `${qA} × ${itemA.unitPrice} = ${qA * itemA.unitPrice} (${itemA.name})`,
        `${qB} × ${itemB.unitPrice} = ${qB * itemB.unitPrice} (${itemB.name})`,
        `${wallet} − ${qA * itemA.unitPrice} − ${qB * itemB.unitPrice} = ${ans}`
      ]
    };
  }

  if (topic === "Restaurant") {
    const recipe = pick(RESTAURANT_RECIPES);
    const ingCost = getRecipeIngredientCost(recipe);
    const qty = ri(2, Math.min(10, 3 + Math.floor(safeLvl / 3)));
    const unitProfit = recipe.retail - ingCost;
    const totalProfit = unitProfit * qty;
    const ingLines = Object.entries(recipe.ingredients).map(([ingId, c]) => {
      const it = findBusinessItem(ingId);
      return `${c}× ${it.name} (${it.wholesale}c)`;
    });
    return {
      topic: "Word Problems",
      ceoTopic: "Restaurant",
      prefix: "",
      text: t("qCeoRestaurantProfit", { qty, dish: recipe.name, ingList: ingLines.join(" + "), sell: recipe.retail }),
      ans: totalProfit,
      working: [
        `Ingredients per dish: ${ingLines.join(" + ")} = ${ingCost} coins`,
        `Profit per ${recipe.name}: ${recipe.retail} − ${ingCost} = ${unitProfit} coins`,
        `${qty} dishes × ${unitProfit} = ${totalProfit} coins`
      ]
    };
  }

  // Bank Ledger (Side-by-Side Debit / Credit statement closing balance)
  const startBal = ri(60, Math.min(450, 120 + safeLvl * 18));
  const debit1 = ri(12, Math.min(90, 28 + safeLvl * 4));
  const credit1 = ri(25, Math.min(180, 45 + safeLvl * 6));
  const debit2 = safeLvl >= 3 ? ri(8, Math.min(60, 20 + safeLvl * 3)) : 0;
  const rows = [
    { label: "Opening Balance", debit: 0, credit: 0, bal: startBal, isOpen: true },
    { label: "Market Wholesale Stock", debit: debit1, credit: 0 },
    { label: "Customer Sales Credit", debit: 0, credit: credit1 }
  ];
  if (debit2 > 0) rows.push({ label: "Tax Man VAT Payment", debit: debit2, credit: 0 });
  const closing = startBal - debit1 + credit1 - debit2;
  return {
    topic: "Word Problems",
    ceoTopic: "Bank Ledger",
    prefix: "",
    text: t("qCeoBankBalance"),
    ans: closing,
    visual: { kind: "ledger", rows },
    working: [
      `Start: ${startBal}`,
      `After Debit (−${debit1}): ${startBal - debit1}`,
      `After Credit (+${credit1}): ${startBal - debit1 + credit1}`,
      ...(debit2 > 0 ? [`After Debit (−${debit2}): ${closing}`] : [])
    ]
  };
}

/* ================= PAPER RECEIPT & MINI LEDGER HTML RENDERERS ================= */
const escHtml = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

export function renderPaperReceiptHtml(receipt, t, opts = {}) {
  if (!receipt) return "";
  const compact = Boolean(opts.compact);
  const hideTotal = Boolean(opts.hideTotal || receipt.hideTotal);
  const hideVat = Boolean(opts.hideVat || receipt.hideVat);
  const hideChange = Boolean(opts.hideChange || receipt.hideChange);
  const stampedPaid = Boolean(opts.stampedPaid);

  const linesHtml = (receipt.lines || []).map((l) => `
    <div class="rcp-row">
      <div class="rcp-item">
        <span class="rcp-nm">${escHtml(l.name)}</span>
        <span class="rcp-meta">${l.qty} × ${l.unitPrice} · ${l.taxable ? escHtml(t("vat20Tag")) : escHtml(t("vat0Tag"))}</span>
      </div>
      <div class="rcp-amt">${l.lineSubtotal}</div>
    </div>
  `).join("");

  return `
    <div class="paper-receipt ${compact ? "is-compact" : ""}">
      ${stampedPaid ? `<div class="rcp-stamp">${escHtml(t("paidStamp"))}</div>` : ""}
      <div class="rcp-head">
        <div class="rcp-store">${escHtml(receipt.storeName)}</div>
        <div class="rcp-sub">${receipt.ts ? new Date(receipt.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""}</div>
      </div>
      <div class="rcp-dash"></div>
      <div class="rcp-lines">${linesHtml}</div>
      <div class="rcp-dash"></div>
      <div class="rcp-sum-row">
        <span>${escHtml(t("subtotalLbl"))}</span>
        <span class="rcp-num">${hideTotal ? "?" : receipt.subtotal}</span>
      </div>
      ${(receipt.vatTotal > 0 || receipt.lines?.some((l) => l.taxable)) ? `
        <div class="rcp-sum-row rcp-vat">
          <span>${escHtml(t("vatLineLbl"))}</span>
          <span class="rcp-num">${hideVat ? "?" : `+${receipt.vatTotal}`}</span>
        </div>
      ` : `
        <div class="rcp-sum-row rcp-vat-zero">
          <span>${escHtml(t("vatZeroLineLbl"))}</span>
          <span class="rcp-num">0</span>
        </div>
      `}
      <div class="rcp-sum-row rcp-grand">
        <span>${escHtml(t("grandTotalLbl"))}</span>
        <span class="rcp-num">${hideTotal ? "?" : `${receipt.grandTotal} ${escHtml(t("coinsShort"))}`}</span>
      </div>
      ${receipt.walletBefore !== null && receipt.walletBefore !== undefined ? `
        <div class="rcp-dash"></div>
        <div class="rcp-sum-row">
          <span>${escHtml(t("walletBeforeLbl"))}</span>
          <span class="rcp-num">${receipt.walletBefore}</span>
        </div>
        <div class="rcp-sum-row rcp-change">
          <span>${escHtml(t("changeLeftLbl"))}</span>
          <span class="rcp-num">${hideChange ? "?" : receipt.changeLeft}</span>
        </div>
      ` : receipt.paidWith !== null && receipt.paidWith !== undefined ? `
        <div class="rcp-dash"></div>
        <div class="rcp-sum-row">
          <span>${escHtml(t("customerPaidLbl"))}</span>
          <span class="rcp-num">${receipt.paidWith}</span>
        </div>
        <div class="rcp-sum-row rcp-change">
          <span>${escHtml(t("changeDueLbl"))}</span>
          <span class="rcp-num">${hideChange ? "?" : receipt.changeLeft}</span>
        </div>
      ` : ""}
    </div>
  `;
}

export function renderMiniLedgerQuestionHtml(rows, t) {
  return `
    <div class="mini-ledger-paper">
      <div class="ml-head">
        <span>${escHtml(t("bankDescCol"))}</span>
        <span class="ml-r">${escHtml(t("bankDebitCol"))}</span>
        <span class="ml-r">${escHtml(t("bankCreditCol"))}</span>
        <span class="ml-r">${escHtml(t("bankBalCol"))}</span>
      </div>
      ${rows.map((r) => `
        <div class="ml-row">
          <span>${escHtml(r.label)}</span>
          <span class="ml-r ml-deb">${r.debit ? `−${r.debit}` : "—"}</span>
          <span class="ml-r ml-cred">${r.credit ? `+${r.credit}` : "—"}</span>
          <span class="ml-r ml-bal">${r.isOpen ? r.bal : "?"}</span>
        </div>
      `).join("")}
    </div>
  `;
}
