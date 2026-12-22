// RockBot Maths — Illustrated Pictures & Crisp Vector Artwork Library (Zero Emojis)

const imgUrl = (file) => {
  try {
    return new URL(`./src/assets/images/${file}`, import.meta.url).href;
  } catch {
    return `./src/assets/images/${file}`;
  }
};

export const MODE_IMAGES = {
  quest: imgUrl("mode_maths_quest_1797780868537.jpg"),
  blitz: imgUrl("mode_speed_blitz_1797780867464.jpg"),
  diag: imgUrl("mode_brain_check_1797780866359.jpg"),
  tips: imgUrl("mode_maths_tips_1797784901123.jpg"),
  ceo: imgUrl("mode_mini_ceo_1797784904740.jpg"),
  sandbox: imgUrl("mode_sandbox_tables_1797780867479.jpg"),
  pet: imgUrl("mode_pet_sanctuary_1797780868259.jpg"),
  robot: imgUrl("mode_robot_workshop_1797780868110.jpg"),
  shop: imgUrl("mode_pet_store_1797784902605.jpg")
};

export const FOOD_IMAGES = {
  food_apple: imgUrl("foods/food_apple.png"),
  food_applejuice: imgUrl("foods/food_applejuice.png"),
  food_avocado: imgUrl("foods/food_avocado.png"),
  food_bagel: imgUrl("foods/food_bagel.png"),
  food_banana: imgUrl("foods/food_banana.png"),
  food_biscuit: imgUrl("foods/food_biscuit.png"),
  food_blueberry: imgUrl("foods/food_blueberry.png"),
  food_bread: imgUrl("foods/food_bread.png"),
  food_broccoli: imgUrl("foods/food_broccoli.png"),
  food_burger: imgUrl("foods/food_burger.png"),
  food_burrito: imgUrl("foods/food_burrito.png"),
  food_cake: imgUrl("foods/food_cake.png"),
  food_carrot: imgUrl("foods/food_carrot.png"),
  food_cheese: imgUrl("foods/food_cheese.png"),
  food_cheesecake: imgUrl("foods/food_cheesecake.png"),
  food_cherries: imgUrl("foods/food_cherries.png"),
  food_chicken: imgUrl("foods/food_chicken.png"),
  food_choccake: imgUrl("foods/food_choccake.png"),
  food_chocolate: imgUrl("foods/food_chocolate.png"),
  food_cookies: imgUrl("foods/food_cookies.png"),
  food_croissant: imgUrl("foods/food_croissant.png"),
  food_cucumber: imgUrl("foods/food_cucumber.png"),
  food_curry: imgUrl("foods/food_curry.png"),
  food_donut: imgUrl("foods/food_donut.png"),
  food_eggplant: imgUrl("foods/food_eggplant.png"),
  food_eggs: imgUrl("foods/food_eggs.png"),
  food_frenchtoast: imgUrl("foods/food_frenchtoast.png"),
  food_fries: imgUrl("foods/food_fries.png"),
  food_grapes: imgUrl("foods/food_grapes.png"),
  food_hotdog: imgUrl("foods/food_hotdog.png"),
  food_icecream: imgUrl("foods/food_icecream.png"),
  food_kiwi: imgUrl("foods/food_kiwi.png"),
  food_lasagna: imgUrl("foods/food_lasagna.png"),
  food_lemon: imgUrl("foods/food_lemon.png"),
  food_lollipop: imgUrl("foods/food_lollipop.png"),
  food_milk: imgUrl("foods/food_milk.png"),
  food_muffin: imgUrl("foods/food_muffin.png"),
  food_omelet: imgUrl("foods/food_omelet.png"),
  food_orange: imgUrl("foods/food_orange.png"),
  food_orangejuice: imgUrl("foods/food_orangejuice.png"),
  food_pancakes: imgUrl("foods/food_pancakes.png"),
  food_pasta: imgUrl("foods/food_pasta.png"),
  food_pasta_bowl: imgUrl("foods/food_pasta_bowl.png"),
  food_peach: imgUrl("foods/food_peach.png"),
  food_pear: imgUrl("foods/food_pear.png"),
  food_pepper: imgUrl("foods/food_pepper.png"),
  food_pizza: imgUrl("foods/food_pizza.png"),
  food_plum: imgUrl("foods/food_plum.png"),
  food_popcorn: imgUrl("foods/food_popcorn.png"),
  food_potato: imgUrl("foods/food_potato.png"),
  food_ramen: imgUrl("foods/food_ramen.png"),
  food_rice: imgUrl("foods/food_rice.png"),
  food_salad: imgUrl("foods/food_salad.png"),
  food_sandwich: imgUrl("foods/food_sandwich.png"),
  food_seafood: imgUrl("foods/food_seafood.png"),
  food_shrimp: imgUrl("foods/food_shrimp.png"),
  food_smoothie: imgUrl("foods/food_smoothie.png"),
  food_soup: imgUrl("foods/food_soup.png"),
  food_spinach: imgUrl("foods/food_spinach.png"),
  food_steak: imgUrl("foods/food_steak.png"),
  food_strawberry: imgUrl("foods/food_strawberry.png"),
  food_sushi: imgUrl("foods/food_sushi.png"),
  food_sweetpotato: imgUrl("foods/food_sweetpotato.png"),
  food_tacos: imgUrl("foods/food_tacos.png"),
  food_tomato: imgUrl("foods/food_tomato.png"),
  food_tuna: imgUrl("foods/food_tuna.png"),
  food_waffles: imgUrl("foods/food_waffles.png"),
  food_watermelon: imgUrl("foods/food_watermelon.png")
};

/* ================= CRISP VECTOR COUNTRY FLAGS ================= */
export function renderFlagSvg(code, w = 22) {
  const h = Math.round((w * 15) / 22);
  let inner = "";
  if (code === "pl") {
    inner = `<rect width="22" height="7.5" fill="#ffffff"/><rect y="7.5" width="22" height="7.5" fill="#dc143c"/>`;
  } else if (code === "fr") {
    inner = `<rect width="7.34" height="15" fill="#0055a4"/><rect x="7.34" width="7.33" height="15" fill="#ffffff"/><rect x="14.67" width="7.33" height="15" fill="#ef4135"/>`;
  } else if (code === "de") {
    inner = `<rect width="22" height="5" fill="#111827"/><rect y="5" width="22" height="5" fill="#dd0000"/><rect y="10" width="22" height="5" fill="#ffce00"/>`;
  } else if (code === "it") {
    inner = `<rect width="7.34" height="15" fill="#009246"/><rect x="7.34" width="7.33" height="15" fill="#ffffff"/><rect x="14.67" width="7.33" height="15" fill="#ce2b37"/>`;
  } else if (code === "es") {
    inner = `<rect width="22" height="3.8" fill="#aa151b"/><rect y="3.8" width="22" height="7.4" fill="#f1bf00"/><rect y="11.2" width="22" height="3.8" fill="#aa151b"/><rect x="4.6" y="5.6" width="2.8" height="3.8" rx="0.8" fill="#aa151b"/>`;
  } else {
    inner = `
      <rect width="22" height="15" fill="#012169"/>
      <path d="M0,0 L22,15 M22,0 L0,15" stroke="#ffffff" stroke-width="3"/>
      <path d="M0,0 L22,15 M22,0 L0,15" stroke="#c8102e" stroke-width="1.3"/>
      <path d="M11,0 V15 M0,7.5 H22" stroke="#ffffff" stroke-width="4.6"/>
      <path d="M11,0 V15 M0,7.5 H22" stroke="#c8102e" stroke-width="2.6"/>
    `;
  }
  return `<svg class="flag-svg" viewBox="0 0 22 15" width="${w}" height="${h}" aria-hidden="true"><defs><clipPath id="fc_${code}_${w}"><rect width="22" height="15" rx="3"/></clipPath></defs><g clip-path="url(#fc_${code}_${w})">${inner}</g><rect x=".4" y=".4" width="21.2" height="14.2" rx="2.8" fill="none" stroke="rgba(255,255,255,.35)" stroke-width=".8"/></svg>`;
}

/* ================= CRISP UI VECTOR ICONS ================= */
export function uiIcon(name, size = 16, cls = "") {
  const s = size;
  const map = {
    bolt: `<polygon points="13,2 4,14 11,14 10,22 20,10 13,10" fill="#ffbe0b" stroke="#92400e" stroke-width="1.3" stroke-linejoin="round"/>`,
    coin: `<circle cx="12" cy="12" r="9.5" fill="#ffbe0b" stroke="#b45309" stroke-width="1.6"/><circle cx="12" cy="12" r="6.4" fill="none" stroke="#fef08a" stroke-width="1.3"/><polygon points="12,7.5 13.4,10.6 16.7,11 14.2,13.2 14.9,16.5 12,14.8 9.1,16.5 9.8,13.2 7.3,11 10.6,10.6" fill="#fffbeb"/>`,
    flame: `<path d="M12.5,2 C15.5,6 19,8.5 19,13.5 C19,17.8 15.9,21 12,21 C8.1,21 5,17.8 5,13.5 C5,10.5 6.8,8 8.5,6.5 C8.5,9 10,10 10.8,9.5 C10.4,6.5 11.2,4 12.5,2 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.3" stroke-linejoin="round"/><path d="M12,10.5 C13.8,12.5 15,14 15,16 C15,18 13.7,19.3 12,19.3 C10.3,19.3 9,18 9,16 C9,14.5 10.2,12.5 12,10.5 Z" fill="#fde047"/>`,
    heart: `<path d="M12,20.5 C12,20.5 4,15 4,9.2 C4,6.2 6.3,4 9,4 C10.7,4 11.6,4.9 12,5.8 C12.4,4.9 13.3,4 15,4 C17.7,4 20,6.2 20,9.2 C20,15 12,20.5 12,20.5 Z" fill="#fb7185" stroke="#9f1239" stroke-width="1.4" stroke-linejoin="round"/><circle cx="8.5" cy="8.2" r="1.5" fill="#ffe4e6" opacity=".8"/>`,
    food: `<circle cx="12" cy="13.5" r="7.2" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.4"/><path d="M12,6.5 C12,4 13.5,2.5 15.5,2.5" fill="none" stroke="#78350f" stroke-width="2" stroke-linecap="round"/><ellipse cx="15.2" cy="5.2" rx="3" ry="1.6" transform="rotate(-24 15.2 5.2)" fill="#22c55e"/><ellipse cx="9.3" cy="11.2" rx="1.6" ry="2.6" transform="rotate(-20 9.3 11.2)" fill="#fca5a5" opacity=".7"/>`,
    star: `<polygon points="12,2.5 14.9,8.5 21.5,9.4 16.7,14 17.9,20.5 12,17.4 6.1,20.5 7.3,14 2.5,9.4 9.1,8.5" fill="#facc15" stroke="#a16207" stroke-width="1.4" stroke-linejoin="round"/>`,
    trophy: `<path d="M6,4 H18 V9.5 C18,13 15.4,15.5 12,15.5 C8.6,15.5 6,13 6,9.5 Z" fill="#facc15" stroke="#a16207" stroke-width="1.5"/><path d="M6,6 H3.2 C3.2,10 4.5,11.5 6.5,11.5 M18,6 H20.8 C20.8,10 19.5,11.5 17.5,11.5" fill="none" stroke="#facc15" stroke-width="1.8" stroke-linecap="round"/><rect x="10.2" y="15.5" width="3.6" height="3.2" fill="#eab308"/><rect x="7" y="18.7" width="10" height="2.8" rx="1.2" fill="#b45309"/>`,
    calendar: `<rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.4"/><rect x="3.5" y="5" width="17" height="5" rx="2" fill="#0284c7"/><line x1="8" y1="3" x2="8" y2="6.8" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/><line x1="16" y1="3" x2="16" y2="6.8" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/><rect x="6.5" y="12.5" width="3.5" height="3.5" rx=".8" fill="#fff"/><rect x="12" y="12.5" width="5.5" height="3.5" rx=".8" fill="#bae6fd"/>`,
    lock: `<rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/><path d="M8,10.5 V7.5 C8,5 9.8,3.2 12,3.2 C14.2,3.2 16,5 16,7.5 V10.5" fill="none" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="15.2" r="1.5" fill="#78350f"/>`,
    user: `<circle cx="12" cy="8.2" r="4.2" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.5"/><path d="M4.5,20 C5.2,15.8 8.2,13.6 12,13.6 C15.8,13.6 18.8,15.8 19.5,20" fill="#bae6fd" stroke="#0369a1" stroke-width="1.5" stroke-linecap="round"/>`,
    soundOn: `<polygon points="4,9 8.5,9 14,4.8 14,19.2 8.5,15 4,15" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.4" stroke-linejoin="round"/><path d="M17,8.5 C18.6,10.2 18.6,13.8 17,15.5 M19.5,6 C22,9.2 22,14.8 19.5,18" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>`,
    soundOff: `<polygon points="4,9 8.5,9 14,4.8 14,19.2 8.5,15 4,15" fill="#94a3b8" stroke="#334155" stroke-width="1.4" stroke-linejoin="round"/><path d="M16.5,9 L21.5,15 M21.5,9 L16.5,15" stroke="#fb7185" stroke-width="2" stroke-linecap="round"/>`,
    globe: `<circle cx="12" cy="12" r="9" fill="#0284c7" stroke="#bae6fd" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9" fill="none" stroke="#bae6fd" stroke-width="1.3"/><line x1="3" y1="12" x2="21" y2="12" stroke="#bae6fd" stroke-width="1.3"/><path d="M4.8,7.5 H19.2 M4.8,16.5 H19.2" stroke="#bae6fd" stroke-width="1.1"/>`,
    rocket: `<path d="M7,16 L3.5,17 L6.5,12 Z M17,16 L20.5,17 L17.5,12 Z" fill="#ef4444"/><path d="M12,2.5 C15.8,5.5 17.5,10 17,17 H7 C6.5,10 8.2,5.5 12,2.5 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.2,6.2 C10.3,4.2 11.2,3.1 12,2.5 C12.8,3.1 13.7,4.2 14.8,6.2 Z" fill="#ef4444"/><circle cx="12" cy="10.8" r="2.5" fill="#38bdf8" stroke="#0f172a" stroke-width="1.3"/><polygon points="10,17 12,22 14,17" fill="#facc15"/>`,
    clock: `<circle cx="12" cy="12.5" r="8.5" fill="#f8fafc" stroke="#0284c7" stroke-width="1.8"/><line x1="12" y1="12.5" x2="12" y2="8" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="12.5" x2="15.5" y2="14" stroke="#ef4444" stroke-width="1.8" stroke-linecap="round"/><rect x="10" y="2" width="4" height="2" rx=".8" fill="#38bdf8"/>`,
    bulb: `<path d="M9,16.5 C6.5,15 5.5,12.2 6,9.5 C6.5,6.2 9,4 12,4 C15,4 17.5,6.2 18,9.5 C18.5,12.2 17.5,15 15,16.5 V18 H9 Z" fill="#fde047" stroke="#a16207" stroke-width="1.4" stroke-linejoin="round"/><rect x="9.3" y="18" width="5.4" height="2.6" rx="1" fill="#94a3b8"/>`,
    robot: `<rect x="5" y="6" width="14" height="12" rx="4" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.5"/><line x1="12" y1="6" x2="12" y2="3" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="2.5" r="1.5" fill="#ffbe0b"/><rect x="7.5" y="9" width="9" height="6" rx="2" fill="#0f172a"/><circle cx="10" cy="12" r="1.2" fill="#38bdf8"/><circle cx="14" cy="12" r="1.2" fill="#38bdf8"/>`,
    pet: `<circle cx="12" cy="14.5" r="4.5" fill="#fbbf24" stroke="#78350f" stroke-width="1.4"/><circle cx="7" cy="9.5" r="2.2" fill="#fbbf24" stroke="#78350f" stroke-width="1.3"/><circle cx="11" cy="7" r="2.2" fill="#fbbf24" stroke="#78350f" stroke-width="1.3"/><circle cx="15" cy="7.8" r="2.2" fill="#fbbf24" stroke="#78350f" stroke-width="1.3"/><circle cx="18" cy="11.2" r="2" fill="#fbbf24" stroke="#78350f" stroke-width="1.3"/>`,
    cart: `<path d="M3,5 H6 L8.5,15.5 H18.5 L20.5,8 H7.2" fill="none" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="19" r="1.8" fill="#ffbe0b"/><circle cx="17.2" cy="19" r="1.8" fill="#ffbe0b"/>`,
    bag: `<rect x="5" y="8" width="14" height="12.5" rx="3" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.5"/><path d="M9,8 V6 C9,4.3 10.3,3 12,3 C13.7,3 15,4.3 15,6 V8" fill="none" stroke="#bae6fd" stroke-width="2"/><rect x="8" y="13" width="8" height="4.5" rx="1.4" fill="#0284c7"/>`,
    dice: `<rect x="4" y="4" width="16" height="16" rx="3.5" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/><circle cx="8.5" cy="8.5" r="1.4" fill="#0f172a"/><circle cx="15.5" cy="8.5" r="1.4" fill="#0f172a"/><circle cx="12" cy="12" r="1.4" fill="#ef4444"/><circle cx="8.5" cy="15.5" r="1.4" fill="#0f172a"/><circle cx="15.5" cy="15.5" r="1.4" fill="#0f172a"/>`,
    shuffle: `<path d="M4,8 H8.5 L15.5,16 H20 M4,16 H8.5 L15.5,8 H20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><polyline points="17.5,5.5 20.5,8 17.5,10.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="17.5,13.5 20.5,16 17.5,18.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    print: `<rect x="6" y="3.5" width="12" height="5.5" rx="1" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/><rect x="3.5" y="8.5" width="17" height="8" rx="2.2" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.4"/><rect x="6.5" y="13.5" width="11" height="7" rx="1" fill="#fff" stroke="#334155" stroke-width="1.3"/><line x1="8.5" y1="16" x2="15.5" y2="16" stroke="#64748b" stroke-width="1.3"/><line x1="8.5" y1="18.3" x2="13.5" y2="18.3" stroke="#64748b" stroke-width="1.3"/>`,
    grid: `<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1.8" fill="#facc15"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="1.8" fill="#38bdf8"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="1.8" fill="#4ade80"/><rect x="13" y="13" width="7.5" height="7.5" rx="1.8" fill="#f472b6"/>`,
    paper: `<rect x="5" y="3" width="14" height="18" rx="2.4" fill="#fffdf7" stroke="#334155" stroke-width="1.5"/><line x1="8" y1="8" x2="16" y2="8" stroke="#0284c7" stroke-width="1.6" stroke-linecap="round"/><line x1="8" y1="12" x2="16" y2="12" stroke="#64748b" stroke-width="1.5" stroke-linecap="round"/><line x1="8" y1="16" x2="13" y2="16" stroke="#64748b" stroke-width="1.5" stroke-linecap="round"/>`,
    chart: `<rect x="4" y="13" width="4" height="7" rx="1.2" fill="#38bdf8"/><rect x="10" y="9" width="4" height="11" rx="1.2" fill="#a855f7"/><rect x="16" y="4.5" width="4" height="15.5" rx="1.2" fill="#22c55e"/>`,
    briefcase: `<rect x="3.5" y="7.5" width="17" height="12.5" rx="2.6" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/><path d="M9,7.5 V5.2 C9,4.5 9.6,4 10.3,4 H13.7 C14.4,4 15,4.5 15,5.2 V7.5" fill="none" stroke="#fde68a" stroke-width="1.8"/><rect x="10" y="12" width="4" height="3" rx=".8" fill="#fef08a"/>`,
    check: `<circle cx="12" cy="12" r="9.5" fill="#22c55e"/><polyline points="7.5,12.2 10.6,15.3 16.8,8.8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    cross: `<circle cx="12" cy="12" r="9.5" fill="#ef4444"/><path d="M8.5,8.5 L15.5,15.5 M15.5,8.5 L8.5,15.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
    logout: `<path d="M10,4 H6 C4.8,4 4,4.8 4,6 V18 C4,19.2 4.8,20 6,20 H10" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M10,12 H20 M16,8 L20,12 L16,16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
    cloud: `<path d="M7,18 H17.5 C19.7,18 21.2,16.4 21.2,14.3 C21.2,12.4 19.8,10.9 18,10.6 C17.5,7.4 14.8,5.2 11.6,5.2 C8.5,5.2 6,7.4 5.5,10.4 C3.8,10.8 2.8,12.3 2.8,14.1 C2.8,16.3 4.6,18 7,18 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.4"/>`,
    sparkle: `<path d="M12,2.5 L14,9.5 L21,11.5 L14,13.5 L12,20.5 L10,13.5 L3,11.5 L10,9.5 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.2" stroke-linejoin="round"/>`,
    brain: `<circle cx="12" cy="12" r="9" fill="#0d9488" stroke="#99f6e4" stroke-width="1.5"/><circle cx="9.2" cy="10" r="2.2" fill="#5eead4"/><circle cx="14.8" cy="10" r="2.2" fill="#fde047"/><circle cx="12" cy="15.2" r="2.2" fill="#38bdf8"/><path d="M9.2,10 L14.8,10 L12,15.2 Z" fill="none" stroke="#fff" stroke-width="1.3"/>`,
    refresh: `<path d="M19,12 A7,7 0 1 1 16.8,6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><polyline points="17,3.5 17.5,7.5 13.5,7.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
    infinity: `<path d="M8.5,8 C5.8,8 4,9.8 4,12 C4,14.2 5.8,16 8.5,16 C11.4,16 12.6,8 15.5,8 C18.2,8 20,9.8 20,12 C20,14.2 18.2,16 15.5,16 C12.6,16 11.4,8 8.5,8 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    receipt: `<path d="M5,3 H19 V21 L16.5,19.2 L14,21 L12,19.2 L10,21 L7.5,19.2 L5,21 Z" fill="#fffdf7" stroke="#334155" stroke-width="1.5" stroke-linejoin="round"/><line x1="8" y1="8" x2="16" y2="8" stroke="#0284c7" stroke-width="1.6" stroke-linecap="round"/><line x1="8" y1="11.5" x2="16" y2="11.5" stroke="#64748b" stroke-width="1.4" stroke-linecap="round"/><line x1="8" y1="15" x2="13.5" y2="15" stroke="#64748b" stroke-width="1.4" stroke-linecap="round"/>`,
    bank: `<polygon points="12,3 21,8 3,8" fill="#fbbf24" stroke="#78350f" stroke-width="1.4" stroke-linejoin="round"/><rect x="4" y="18.5" width="16" height="2.5" rx="1" fill="#e2e8f0"/><line x1="7" y1="9" x2="7" y2="18" stroke="#e2e8f0" stroke-width="2.2"/><line x1="12" y1="9" x2="12" y2="18" stroke="#e2e8f0" stroke-width="2.2"/><line x1="17" y1="9" x2="17" y2="18" stroke="#e2e8f0" stroke-width="2.2"/>`,
    tax: `<rect x="4" y="4" width="16" height="16" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/><line x1="8.5" y1="15.5" x2="15.5" y2="8.5" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.2" cy="9.2" r="1.7" fill="#dc2626"/><circle cx="14.8" cy="14.8" r="1.7" fill="#dc2626"/>`,
    chef: `<path d="M7,13 C4.8,13 3.5,11.3 4,9.2 C4.4,7.5 5.9,6.6 7.5,6.8 C8.3,4.8 10,3.5 12,3.5 C14,3.5 15.7,4.8 16.5,6.8 C18.1,6.6 19.6,7.5 20,9.2 C20.5,11.3 19.2,13 17,13 V18.5 H7 Z" fill="#f8fafc" stroke="#334155" stroke-width="1.5" stroke-linejoin="round"/><line x1="7" y1="15.5" x2="17" y2="15.5" stroke="#ef4444" stroke-width="1.6"/>`,
    market: `<path d="M3,9 L5,4 H19 L21,9 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.3"/><rect x="5" y="9" width="14" height="11" rx="1.5" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/><rect x="9.5" y="13" width="5" height="7" fill="#22c55e"/>`,
    transfer: `<path d="M4,8 H19 M15,4 L19,8 L15,12 M20,16 H5 M9,12 L5,16 L9,20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
    waste: `<path d="M5,7 H19 M9,7 V4.5 C9,3.9 9.5,3.5 10.1,3.5 H13.9 C14.5,3.5 15,3.9 15,4.5 V7" fill="none" stroke="#fda4af" stroke-width="1.8" stroke-linecap="round"/><path d="M6.5,7 L7.8,20 C7.9,20.6 8.4,21 9,21 H15 C15.6,21 16.1,20.6 16.2,20 L17.5,7 Z" fill="#fb7185" stroke="#881337" stroke-width="1.4" stroke-linejoin="round"/><line x1="10.2" y1="10.5" x2="10.5" y2="17.5" stroke="#ffe4e6" stroke-width="1.5" stroke-linecap="round"/><line x1="13.8" y1="10.5" x2="13.5" y2="17.5" stroke="#ffe4e6" stroke-width="1.5" stroke-linecap="round"/>`,
    profit: `<polyline points="3,17 9,11 13,14 21,6" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><polyline points="16,6 21,6 21,11" fill="none" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
  };
  return `<svg class="ui-ico ${cls}" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${map[name] || map.sparkle}</svg>`;
}

/* ================= BESPOKE 16:9 ILLUSTRATED MODE SCENES ================= */
export function renderModeSceneSvg(key) {
  if (key === "tips") {
    return `<svg viewBox="0 0 320 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="tipsBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#312e81"/><stop offset="55%" stop-color="#4f46e5"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient>
        <radialGradient id="tipsGlow" cx="50%" cy="46%" r="44%"><stop offset="0%" stop-color="#fde047" stop-opacity=".62"/><stop offset="100%" stop-color="#fde047" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="320" height="180" fill="url(#tipsBg)"/>
      <circle cx="160" cy="82" r="82" fill="url(#tipsGlow)"/>
      <rect x="24" y="18" width="272" height="136" rx="14" fill="#1e1b4b" stroke="#a78bfa" stroke-width="3" opacity=".82"/>
      <path d="M52,126 Q98,42 158,84 T266,52" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 5" opacity=".75"/>
      <polygon points="56,56 82,42 94,70 68,84" fill="#22d3ee" opacity=".32" stroke="#67e8f9" stroke-width="2"/>
      <circle cx="250" cy="112" r="24" fill="#ec4899" opacity=".28" stroke="#f9a8d4" stroke-width="2"/>
      <polygon points="244,44 268,62 240,74" fill="#4ade80" opacity=".35" stroke="#86efac" stroke-width="2"/>
      <g transform="translate(160,82)">
        <line x1="0" y1="-54" x2="0" y2="-43" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        <line x1="-38" y1="-36" x2="-29" y2="-28" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        <line x1="38" y1="-36" x2="29" y2="-28" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        <line x1="-48" y1="0" x2="-37" y2="0" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        <line x1="48" y1="0" x2="37" y2="0" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        <path d="M-24,-4 C-24,-22 -14,-34 0,-34 C14,-34 24,-22 24,-4 C24,8 16,16 12,24 H-12 C-16,16 -24,8 -24,-4 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
        <path d="M-9,-4 L-3,6 L3,-4 L9,6" fill="none" stroke="#ea580c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="-12" y="24" width="24" height="8" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
        <rect x="-9" y="33" width="18" height="7" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
      </g>
      <path d="M68,120 L71,128 L79,131 L71,134 L68,142 L65,134 L57,131 L65,128 Z" fill="#fde047"/>
      <path d="M220,38 L222,44 L228,46 L222,48 L220,54 L218,48 L212,46 L218,44 Z" fill="#38bdf8"/>
    </svg>`;
  }
  if (key === "ceo") {
    return `<svg viewBox="0 0 320 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ceoSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="55%" stop-color="#ea580c"/><stop offset="100%" stop-color="#7c2d12"/></linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#ceoSky)"/>
      <circle cx="268" cy="36" r="24" fill="#fef08a" opacity=".75"/>
      <path d="M0,145 Q90,115 180,140 T320,128 V180 H0 Z" fill="#15803d"/>
      <rect x="66" y="74" width="136" height="82" rx="6" fill="#fef3c7" stroke="#78350f" stroke-width="3"/>
      <rect x="74" y="114" width="120" height="42" fill="#b45309"/>
      <rect x="60" y="108" width="148" height="11" rx="4" fill="#fbbf24" stroke="#78350f" stroke-width="2.5"/>
      <g>
        <path d="M56,42 H212 L222,74 H46 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
        <polygon points="78,42 104,42 100,74 72,74" fill="#fffbeb"/>
        <polygon points="130,42 156,42 158,74 130,74" fill="#fffbeb"/>
        <polygon points="182,42 206,42 214,74 186,74" fill="#fffbeb"/>
      </g>
      <rect x="88" y="84" width="24" height="24" rx="5" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
      <path d="M112,89 C120,89 120,102 112,102" fill="none" stroke="#854d0e" stroke-width="2.5"/>
      <polygon points="124,90 138,90 135,108 127,108" fill="#fef08a" stroke="#854d0e" stroke-width="2"/>
      <line x1="133" y1="81" x2="131" y2="96" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/>
      <g transform="translate(232,126)">
        <ellipse cx="0" cy="22" rx="22" ry="7" fill="#b45309"/>
        <ellipse cx="0" cy="14" rx="22" ry="7" fill="#facc15" stroke="#92400e" stroke-width="2"/>
        <ellipse cx="0" cy="6" rx="22" ry="7" fill="#fde047" stroke="#92400e" stroke-width="2"/>
        <ellipse cx="0" cy="-2" rx="22" ry="7" fill="#facc15" stroke="#92400e" stroke-width="2"/>
        <ellipse cx="30" cy="24" rx="18" ry="6" fill="#facc15" stroke="#92400e" stroke-width="2"/>
        <ellipse cx="30" cy="16" rx="18" ry="6" fill="#fde047" stroke="#92400e" stroke-width="2"/>
      </g>
      <polyline points="200,98 228,80 248,88 286,52" fill="none" stroke="#4ade80" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="272,52 288,50 284,66" fill="none" stroke="#4ade80" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }
  if (key === "shop") {
    return `<svg viewBox="0 0 320 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="shopBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#831843"/><stop offset="55%" stop-color="#db2777"/><stop offset="100%" stop-color="#f472b6"/></linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#shopBg)"/>
      <rect x="28" y="22" width="264" height="138" rx="16" fill="#fdf2f8" stroke="#831843" stroke-width="3.5"/>
      <path d="M22,22 H298 V52 Q275,64 252,52 Q229,64 206,52 Q183,64 160,52 Q137,64 114,52 Q91,64 68,52 Q45,64 22,52 Z" fill="#ec4899" stroke="#831843" stroke-width="2.5"/>
      <rect x="68" y="22" width="46" height="33" fill="#fff" opacity=".88"/>
      <rect x="160" y="22" width="46" height="33" fill="#fff" opacity=".88"/>
      <rect x="252" y="22" width="44" height="33" fill="#fff" opacity=".88"/>
      <rect x="44" y="132" width="232" height="10" rx="5" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <g transform="translate(86,108)">
        <polygon points="-20,22 -16,-6 -5,8 0,-12 5,8 16,-6 20,22" fill="#facc15" stroke="#854d0e" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="0" cy="11" r="4" fill="#ef4444"/><circle cx="-11" cy="13" r="3" fill="#38bdf8"/><circle cx="11" cy="13" r="3" fill="#22c55e"/>
      </g>
      <g transform="translate(160,104)">
        <path d="M-24,14 A24,24 0 0 1 24,14" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
        <rect x="-30" y="6" width="11" height="22" rx="5.5" fill="#ec4899" stroke="#831843" stroke-width="2"/>
        <rect x="19" y="6" width="11" height="22" rx="5.5" fill="#ec4899" stroke="#831843" stroke-width="2"/>
      </g>
      <g transform="translate(232,110)">
        <circle cx="-10" cy="8" r="14" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
        <ellipse cx="-4" cy="-7" rx="6" ry="3" transform="rotate(-24 -4 -7)" fill="#22c55e"/>
        <path d="M14,-6 H26 L30,14 C31,19 27,22 20,22 C13,22 9,19 10,14 Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/>
        <rect x="16" y="-12" width="8" height="6" rx="2" fill="#a855f7" stroke="#3b0764" stroke-width="1.6"/>
      </g>
    </svg>`;
  }
  return `<svg class="mode-scene-svg" viewBox="0 0 320 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="fb_${key}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#172554"/><stop offset="55%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#312e81"/></linearGradient></defs>
    <rect width="320" height="180" fill="url(#fb_${key})"/>
    <path d="M0,45 H320 M0,90 H320 M0,135 H320 M64,0 V180 M128,0 V180 M192,0 V180 M256,0 V180" stroke="#38bdf8" stroke-width="1" opacity=".12"/>
    <polygon points="88,40 124,76 88,112 52,76" fill="none" stroke="#38bdf8" stroke-width="2" opacity=".28"/>
    <polygon points="232,62 272,102 232,142 192,102" fill="none" stroke="#facc15" stroke-width="2" opacity=".24"/>
    <path d="M160,64 L165,81 L182,86 L165,91 L160,108 L155,91 L138,86 L155,81 Z" fill="#fde047" opacity=".45"/>
  </svg>`;
}

export function renderModeBanner(modeKey, altText) {
  const src = MODE_IMAGES[modeKey];
  if (!src) {
    return `<div class="mode-art">${renderModeSceneSvg(modeKey)}</div>`;
  }
  const escAlt = String(altText || "").replace(/"/g, "&quot;");
  return `<div class="mode-art">
    <div class="mode-art-fallback" aria-hidden="true">${renderModeSceneSvg(modeKey)}</div>
    <img class="mode-banner-img" src="${src}" alt="${escAlt}" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none'"/>
  </div>`;
}

/* ================= PET SPECIES ILLUSTRATED PORTRAITS ================= */
export function renderSpeciesPortrait(speciesId, size = 30) {
  const s = speciesId || "puppy";
  let inner = "";
  if (s === "kitty") {
    inner = `
      <polygon points="10,20 7,5 20,14" fill="#ffa94d" stroke="#2b1e16" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="34,20 37,5 24,14" fill="#ffa94d" stroke="#2b1e16" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="11,17 10,9 17,14" fill="#ff8fab"/>
      <polygon points="33,17 34,9 27,14" fill="#ff8fab"/>
      <circle cx="22" cy="24" r="13" fill="#ffa94d" stroke="#2b1e16" stroke-width="2"/>
      <circle cx="17" cy="23" r="2.2" fill="#1e293b"/><circle cx="27" cy="23" r="2.2" fill="#1e293b"/>
      <polygon points="20,26 24,26 22,28.5" fill="#fb7185"/>
      <path d="M8,24 H13 M8,27 H13 M31,24 H36 M31,27 H36" stroke="#2b1e16" stroke-width="1.4" stroke-linecap="round"/>
    `;
  } else if (s === "dino") {
    inner = `
      <polygon points="14,12 18,4 22,11" fill="#facc15" stroke="#14532d" stroke-width="1.8"/>
      <polygon points="22,11 26,4 30,12" fill="#facc15" stroke="#14532d" stroke-width="1.8"/>
      <circle cx="22" cy="24" r="13" fill="#4ade80" stroke="#14532d" stroke-width="2"/>
      <ellipse cx="22" cy="30" rx="8" ry="5" fill="#dcfce7"/>
      <circle cx="17" cy="22" r="2.3" fill="#14532d"/><circle cx="27" cy="22" r="2.3" fill="#14532d"/>
      <path d="M16,29 Q22,33 28,29" fill="none" stroke="#14532d" stroke-width="2" stroke-linecap="round"/>
    `;
  } else if (s === "bunny") {
    inner = `
      <ellipse cx="16" cy="11" rx="4" ry="9" transform="rotate(-8 16 11)" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <ellipse cx="28" cy="11" rx="4" ry="9" transform="rotate(8 28 11)" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <ellipse cx="16" cy="11.5" rx="2" ry="5.5" transform="rotate(-8 16 11.5)" fill="#fda4af"/>
      <ellipse cx="28" cy="11.5" rx="2" ry="5.5" transform="rotate(8 28 11.5)" fill="#fda4af"/>
      <circle cx="22" cy="26" r="12" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <circle cx="17.5" cy="25" r="2.1" fill="#1e293b"/><circle cx="26.5" cy="25" r="2.1" fill="#1e293b"/>
      <ellipse cx="22" cy="28.5" rx="2.3" ry="1.6" fill="#fb7185"/>
    `;
  } else if (s === "panda") {
    inner = `
      <circle cx="11" cy="13" r="5" fill="#1e293b"/><circle cx="33" cy="13" r="5" fill="#1e293b"/>
      <circle cx="22" cy="24" r="13" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
      <ellipse cx="16.5" cy="23.5" rx="4.2" ry="3.5" transform="rotate(-15 16.5 23.5)" fill="#1e293b"/>
      <ellipse cx="27.5" cy="23.5" rx="4.2" ry="3.5" transform="rotate(15 27.5 23.5)" fill="#1e293b"/>
      <circle cx="16.5" cy="23.5" r="1.5" fill="#fff"/><circle cx="27.5" cy="23.5" r="1.5" fill="#fff"/>
      <ellipse cx="22" cy="28" rx="2.6" ry="1.8" fill="#1e293b"/>
    `;
  } else if (s === "fox") {
    inner = `
      <polygon points="10,20 6,4 20,14" fill="#f97316" stroke="#431407" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="34,20 38,4 24,14" fill="#f97316" stroke="#431407" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="22" cy="24" r="13" fill="#f97316" stroke="#431407" stroke-width="2"/>
      <path d="M10,25 Q22,34 34,25 Q30,36 22,37 Q14,36 10,25 Z" fill="#fff7ed"/>
      <circle cx="17" cy="23" r="2.2" fill="#1e293b"/><circle cx="27" cy="23" r="2.2" fill="#1e293b"/>
      <circle cx="22" cy="28" r="2.2" fill="#1e293b"/>
    `;
  } else {
    inner = `
      <ellipse cx="9" cy="24" rx="4.8" ry="8.5" transform="rotate(12 9 24)" fill="#d98a42" stroke="#2b1e16" stroke-width="2"/>
      <ellipse cx="35" cy="24" rx="4.8" ry="8.5" transform="rotate(-12 35 24)" fill="#d98a42" stroke="#2b1e16" stroke-width="2"/>
      <circle cx="22" cy="23" r="13" fill="#f5b971" stroke="#2b1e16" stroke-width="2"/>
      <circle cx="17" cy="22" r="2.2" fill="#1e293b"/><circle cx="27" cy="22" r="2.2" fill="#1e293b"/>
      <ellipse cx="22" cy="26.5" rx="2.8" ry="2" fill="#2b1e16"/>
      <path d="M18,30 Q22,33 26,30" fill="none" stroke="#2b1e16" stroke-width="1.8" stroke-linecap="round"/>
    `;
  }
  return `<svg class="species-svg" viewBox="0 0 44 42" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}

/* ================= PET STORE & INVENTORY ITEM ILLUSTRATIONS ================= */
export function renderShopItemSvg(itemId, size = 56) {
  if (FOOD_IMAGES[itemId]) {
    return `<img class="item-art-img" src="${FOOD_IMAGES[itemId]}" width="${size}" height="${size}" alt="" loading="lazy" decoding="async"/>`;
  }
  let inner = "";
  switch (itemId) {
    case "food_apple":
      inner = `<circle cx="32" cy="36" r="17" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/><path d="M32,19 C32,13 36,10 40,10" fill="none" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="41" cy="17" rx="8" ry="4" transform="rotate(-24 41 17)" fill="#22c55e" stroke="#14532d" stroke-width="1.6"/><ellipse cx="25" cy="30" rx="3.5" ry="6" transform="rotate(-18 25 30)" fill="#fca5a5" opacity=".7"/>`;
      break;
    case "food_burger":
      inner = `<path d="M13,30 C13,18 51,18 51,30 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.4"/><circle cx="24" cy="23" r="1.4" fill="#fef3c7"/><circle cx="32" cy="21" r="1.4" fill="#fef3c7"/><circle cx="40" cy="23" r="1.4" fill="#fef3c7"/><path d="M11,33 Q18,29 25,33 T39,33 T53,33" fill="none" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/><rect x="13" y="34" width="38" height="7" rx="3.5" fill="#7c2d12" stroke="#431407" stroke-width="2"/><polygon points="17,34 47,34 39,40 24,39" fill="#facc15"/><rect x="14" y="41" width="36" height="9" rx="4.5" fill="#f59e0b" stroke="#78350f" stroke-width="2.4"/>`;
      break;
    case "food_pizza":
      inner = `<polygon points="32,10 52,50 12,50" fill="#fde047" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/><path d="M10,49 Q32,57 54,49" fill="none" stroke="#d97706" stroke-width="7" stroke-linecap="round"/><circle cx="32" cy="28" r="4" fill="#ef4444"/><circle cx="24" cy="40" r="4.2" fill="#ef4444"/><circle cx="39" cy="41" r="4.2" fill="#ef4444"/><circle cx="32" cy="36" r="2.2" fill="#22c55e"/>`;
      break;
    case "med_potion":
      inner = `<rect x="26" y="10" width="12" height="7" rx="2" fill="#d97706" stroke="#78350f" stroke-width="2"/><rect x="24" y="16" width="16" height="5" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="2"/><path d="M26,21 L15,44 C13,49 17,54 23,54 H41 C47,54 51,49 49,44 L38,21 Z" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="2.4"/><path d="M19,38 H45 L48,45 C49,49 46,52 41,52 H23 C18,52 15,49 16,45 Z" fill="#22d3ee"/><circle cx="27" cy="44" r="2.5" fill="#fff" opacity=".8"/><circle cx="36" cy="46" r="2" fill="#fff" opacity=".8"/>`;
      break;
    case "med_super":
      inner = `<g transform="rotate(-32 32 32)"><rect x="14" y="22" width="36" height="20" rx="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.4"/><path d="M32,22 H40 C45.5,22 50,26.5 50,32 C50,37.5 45.5,42 40,42 H32 Z" fill="#facc15"/><line x1="32" y1="22" x2="32" y2="42" stroke="#7f1d1d" stroke-width="2"/><ellipse cx="22" cy="27" rx="4" ry="2" fill="#fff" opacity=".55"/></g>`;
      break;
    case "toy_ball":
      inner = `<circle cx="32" cy="32" r="18" fill="#a3e635" stroke="#365314" stroke-width="2.5"/><path d="M20,18 Q28,32 20,46 M44,18 Q36,32 44,46" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="24" r="3" fill="#ecfccb" opacity=".7"/>`;
      break;
    case "toy_rocket":
    case "hat_rocket":
      inner = `<path d="M20,44 L10,48 L18,32 Z M44,44 L54,48 L46,32 Z" fill="#ef4444" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/><path d="M32,8 C42,16 46,28 44,46 H20 C18,28 22,16 32,8 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/><path d="M25,18 C27.5,13 30,10 32,8 C34,10 36.5,13 39,18 Z" fill="#ef4444"/><circle cx="32" cy="29" r="7" fill="#38bdf8" stroke="#1e293b" stroke-width="2.4"/><circle cx="29.5" cy="26.5" r="2.2" fill="#fff"/><polygon points="26,46 32,57 38,46" fill="#ffbe0b"/><polygon points="29,46 32,53 35,46" fill="#ef4444"/>`;
      break;
    case "hat_bunny":
      inner = `<ellipse cx="22" cy="22" rx="6.5" ry="15" transform="rotate(-12 22 22)" fill="#f8fafc" stroke="#334155" stroke-width="2.4"/><ellipse cx="22" cy="23" rx="3.2" ry="9.5" transform="rotate(-12 22 23)" fill="#fda4af"/><ellipse cx="42" cy="22" rx="6.5" ry="15" transform="rotate(12 42 22)" fill="#f8fafc" stroke="#334155" stroke-width="2.4"/><ellipse cx="42" cy="23" rx="3.2" ry="9.5" transform="rotate(12 42 23)" fill="#fda4af"/><path d="M12,42 Q32,32 52,42" fill="none" stroke="#ec4899" stroke-width="7" stroke-linecap="round"/>`;
      break;
    case "hat_cat":
      inner = `<path d="M12,44 Q32,20 52,44 L49,34 L44,16 L36,28 Q32,25 28,28 L20,16 L15,34 Z" fill="#a855f7" stroke="#3b0764" stroke-width="2.4" stroke-linejoin="round"/><polygon points="19,31 21,22 26,29" fill="#f9a8d4"/><polygon points="45,31 43,22 38,29" fill="#f9a8d4"/><path d="M10,44 Q32,36 54,44" fill="none" stroke="#facc15" stroke-width="6" stroke-linecap="round"/>`;
      break;
    case "hat_crown":
      inner = `<polygon points="11,46 15,20 26,33 32,14 38,33 49,20 53,46" fill="#facc15" stroke="#854d0e" stroke-width="2.5" stroke-linejoin="round"/><rect x="11" y="42" width="42" height="7" rx="3" fill="#eab308" stroke="#854d0e" stroke-width="2"/><circle cx="32" cy="35" r="4" fill="#ef4444"/><circle cx="20" cy="37" r="3" fill="#38bdf8"/><circle cx="44" cy="37" r="3" fill="#22c55e"/>`;
      break;
    case "acc_phones":
      inner = `<path d="M14,36 A18,18 0 0 1 50,36" fill="none" stroke="#38bdf8" stroke-width="5.5" stroke-linecap="round"/><rect x="8" y="30" width="11" height="20" rx="5.5" fill="#ec4899" stroke="#831843" stroke-width="2.2"/><rect x="45" y="30" width="11" height="20" rx="5.5" fill="#ec4899" stroke="#831843" stroke-width="2.2"/>`;
      break;
    case "cloth_hoodie":
      inner = `<path d="M22,16 Q32,10 42,16 L54,28 L46,35 L43,31 V52 H21 V31 L18,35 L10,28 Z" fill="#6366f1" stroke="#1e1b4b" stroke-width="2.4" stroke-linejoin="round"/><rect x="24" y="37" width="16" height="9" rx="4" fill="#4f46e5"/><line x1="28" y1="21" x2="28" y2="30" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/><line x1="36" y1="21" x2="36" y2="30" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>`;
      break;
    case "cloth_dress":
      inner = `<path d="M23,14 H41 L38,28 L52,52 Q32,57 12,52 L26,28 Z" fill="#ec4899" stroke="#831843" stroke-width="2.4" stroke-linejoin="round"/><path d="M18,40 Q32,44 46,40" fill="none" stroke="#fde047" stroke-width="4.5"/><path d="M15,47 Q32,51 49,47" fill="none" stroke="#38bdf8" stroke-width="4"/>`;
      break;
    case "shoes_sneakers":
      inner = `<path d="M12,38 L16,24 L27,26 L36,34 L50,36 C54,37 55,44 50,46 H14 C10,46 10,41 12,38 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.4" stroke-linejoin="round"/><rect x="11" y="44" width="43" height="6" rx="3" fill="#fff" stroke="#334155" stroke-width="2"/><line x1="25" y1="29" x2="30" y2="33" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><line x1="29" y1="27" x2="34" y2="31" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`;
      break;
    case "med_first_aid":
      inner = `<path d="M24,18 V14 C24,11.5 26,10 28.5,10 H35.5 C38,10 40,11.5 40,14 V18" fill="none" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round"/><rect x="10" y="18" width="44" height="34" rx="7" fill="#f8fafc" stroke="#991b1b" stroke-width="2.6"/><rect x="28" y="25" width="8" height="20" rx="2" fill="#ef4444"/><rect x="22" y="31" width="20" height="8" rx="2" fill="#ef4444"/>`;
      break;
    case "food_bread":
      inner = `<path d="M12,30 C10,20 18,14 32,14 C46,14 54,20 52,30 L50,48 C50,51 47,53 44,53 H20 C17,53 14,51 14,48 Z" fill="#d97706" stroke="#78350f" stroke-width="2.4"/><path d="M18,28 C18,21 24,18 32,18 C40,18 46,21 46,28 V49 H18 Z" fill="#fef3c7"/><line x1="25" y1="22" x2="29" y2="27" stroke="#b45309" stroke-width="2" stroke-linecap="round"/><line x1="35" y1="22" x2="39" y2="27" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>`;
      break;
    case "food_milk":
      inner = `<polygon points="22,12 42,12 46,22 18,22" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2" stroke-linejoin="round"/><rect x="18" y="22" width="28" height="32" rx="3" fill="#ffffff" stroke="#0369a1" stroke-width="2.4"/><rect x="18" y="32" width="28" height="12" fill="#38bdf8"/><circle cx="32" cy="38" r="3.5" fill="#fff"/>`;
      break;
    case "food_eggs":
      inner = `<ellipse cx="24" cy="36" rx="12" ry="15" transform="rotate(-12 24 36)" fill="#fef3c7" stroke="#92400e" stroke-width="2.2"/><ellipse cx="40" cy="35" rx="12" ry="15" transform="rotate(10 40 35)" fill="#fffbeb" stroke="#92400e" stroke-width="2.2"/><circle cx="40" cy="37" r="6" fill="#f59e0b"/>`;
      break;
    case "food_banana":
      inner = `<path d="M16,42 C24,52 46,48 50,20 C44,34 30,40 16,35 C13,34 13,39 16,42 Z" fill="#facc15" stroke="#854d0e" stroke-width="2.4" stroke-linejoin="round"/><path d="M49,20 L52,14" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>`;
      break;
    case "food_carrot":
      inner = `<path d="M14,50 L28,22 C31,17 41,20 42,27 L20,52 C17,54 13,52 14,50 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.4" stroke-linejoin="round"/><path d="M36,20 L44,10 M38,22 L51,16 M35,19 L36,10" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/><line x1="25" y1="33" x2="31" y2="37" stroke="#c2410c" stroke-width="2" stroke-linecap="round"/><line x1="20" y1="42" x2="25" y2="45" stroke="#c2410c" stroke-width="2" stroke-linecap="round"/>`;
      break;
    case "food_tomato":
      inner = `<circle cx="32" cy="36" r="17" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.4"/><polygon points="32,14 35,21 43,19 37,24 41,29 32,25 23,29 27,24 21,19 29,21" fill="#22c55e" stroke="#14532d" stroke-width="1.4"/><ellipse cx="25" cy="32" rx="3" ry="5" transform="rotate(-18 25 32)" fill="#fca5a5" opacity=".65"/>`;
      break;
    case "food_broccoli":
      inner = `<rect x="27" y="34" width="10" height="19" rx="4" fill="#86efac" stroke="#14532d" stroke-width="2.2"/><circle cx="22" cy="28" r="10" fill="#22c55e" stroke="#14532d" stroke-width="2.2"/><circle cx="42" cy="28" r="10" fill="#22c55e" stroke="#14532d" stroke-width="2.2"/><circle cx="32" cy="21" r="11" fill="#16a34a" stroke="#14532d" stroke-width="2.2"/>`;
      break;
    case "food_strawberry":
      inner = `<path d="M32,53 C20,48 14,34 18,24 C21,18 43,18 46,24 C50,34 44,48 32,53 Z" fill="#f43f5e" stroke="#881337" stroke-width="2.4"/><polygon points="20,21 32,14 44,21 36,24 32,20 28,24" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/><circle cx="26" cy="30" r="1.4" fill="#fef08a"/><circle cx="37" cy="30" r="1.4" fill="#fef08a"/><circle cx="32" cy="37" r="1.4" fill="#fef08a"/><circle cx="27" cy="43" r="1.4" fill="#fef08a"/><circle cx="36" cy="43" r="1.4" fill="#fef08a"/>`;
      break;
    case "food_blueberry":
      inner = `<circle cx="24" cy="38" r="12" fill="#4f46e5" stroke="#1e1b4b" stroke-width="2.2"/><circle cx="40" cy="38" r="12" fill="#4338ca" stroke="#1e1b4b" stroke-width="2.2"/><circle cx="32" cy="25" r="12" fill="#6366f1" stroke="#1e1b4b" stroke-width="2.2"/><circle cx="28" cy="21" r="2.5" fill="#c7d2fe" opacity=".7"/>`;
      break;
    case "food_cheese":
      inner = `<polygon points="10,44 54,44 54,26 18,16 10,28" fill="#facc15" stroke="#854d0e" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="34" r="4" fill="#ca8a04"/><circle cx="40" cy="36" r="5" fill="#ca8a04"/><circle cx="34" cy="25" r="2.5" fill="#ca8a04"/>`;
      break;
    case "food_pasta":
    case "food_pasta_bowl":
      inner = `<path d="M12,34 H52 C51,47 43,53 32,53 C21,53 13,47 12,34 Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.4"/><path d="M16,34 Q24,20 32,28 T48,34" fill="#fde047" stroke="#a16207" stroke-width="2.4"/><circle cx="26" cy="29" r="3.5" fill="#ef4444"/><circle cx="38" cy="29" r="3.5" fill="#ef4444"/><circle cx="32" cy="24" r="2.2" fill="#22c55e"/>`;
      break;
    case "food_chicken":
      inner = `<ellipse cx="28" cy="30" rx="15" ry="12" transform="rotate(-24 28 30)" fill="#d97706" stroke="#78350f" stroke-width="2.4"/><path d="M38,38 L49,47" stroke="#fef3c7" stroke-width="7" stroke-linecap="round"/><circle cx="51" cy="45" r="4" fill="#fffbeb" stroke="#92400e" stroke-width="1.6"/><circle cx="48" cy="50" r="4" fill="#fffbeb" stroke="#92400e" stroke-width="1.6"/>`;
      break;
    case "food_donut":
      inner = `<circle cx="32" cy="32" r="20" fill="#d97706" stroke="#78350f" stroke-width="2.4"/><path d="M13,30 C13,18 22,12 32,12 C42,12 51,18 51,30 C47,35 43,31 39,34 C35,37 31,33 27,35 C22,37 17,34 13,30 Z" fill="#f472b6"/><circle cx="32" cy="32" r="7" fill="#1e244d" stroke="#78350f" stroke-width="2"/><line x1="22" y1="20" x2="26" y2="23" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/><line x1="38" y1="19" x2="42" y2="22" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/><line x1="43" y1="28" x2="46" y2="26" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`;
      break;
    case "food_chocolate":
      inner = `<rect x="14" y="10" width="36" height="44" rx="4" fill="#78350f" stroke="#451a03" stroke-width="2.4"/><path d="M14,34 L50,28 V54 H14 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/><line x1="26" y1="10" x2="26" y2="32" stroke="#451a03" stroke-width="2"/><line x1="38" y1="10" x2="38" y2="30" stroke="#451a03" stroke-width="2"/><line x1="14" y1="21" x2="50" y2="21" stroke="#451a03" stroke-width="2"/>`;
      break;
    case "food_cookies":
      inner = `<circle cx="32" cy="32" r="20" fill="#d97706" stroke="#78350f" stroke-width="2.4"/><circle cx="24" cy="24" r="3" fill="#451a03"/><circle cx="40" cy="26" r="2.8" fill="#451a03"/><circle cx="32" cy="34" r="3.2" fill="#451a03"/><circle cx="23" cy="40" r="2.5" fill="#451a03"/><circle cx="41" cy="41" r="2.8" fill="#451a03"/>`;
      break;
    case "food_muffin":
      inner = `<polygon points="18,34 46,34 42,52 22,52" fill="#f59e0b" stroke="#78350f" stroke-width="2.2"/><path d="M14,34 C14,20 22,13 32,13 C42,13 50,20 50,34 Z" fill="#d97706" stroke="#78350f" stroke-width="2.4"/><circle cx="26" cy="24" r="2.6" fill="#4338ca"/><circle cx="37" cy="23" r="2.6" fill="#4338ca"/><circle cx="31" cy="29" r="2.4" fill="#4338ca"/>`;
      break;
    case "food_icecream":
      inner = `<polygon points="22,32 42,32 32,56" fill="#f59e0b" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/><circle cx="32" cy="24" r="13" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.2"/><circle cx="32" cy="11" r="3.5" fill="#ef4444"/>`;
      break;
    case "food_cake":
      inner = `<rect x="14" y="28" width="36" height="24" rx="4" fill="#fde047" stroke="#92400e" stroke-width="2.4"/><path d="M14,28 H50 V35 Q44,40 38,35 Q32,40 26,35 Q20,40 14,35 Z" fill="#f472b6"/><rect x="30" y="16" width="4" height="12" fill="#38bdf8"/><circle cx="32" cy="13" r="3" fill="#f97316"/>`;
      break;
    case "food_smoothie":
      inner = `<line x1="36" y1="8" x2="32" y2="22" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/><path d="M18,24 H46 L42,54 H22 Z" fill="#fb7185" stroke="#881337" stroke-width="2.4" stroke-linejoin="round"/><path d="M18,24 C18,16 46,16 46,24 Z" fill="#fff1f2" stroke="#881337" stroke-width="2"/>`;
      break;
    case "food_salad":
      inner = `<path d="M12,34 H52 C51,47 43,53 32,53 C21,53 13,47 12,34 Z" fill="#f8fafc" stroke="#334155" stroke-width="2.4"/><circle cx="24" cy="28" r="8" fill="#22c55e"/><circle cx="38" cy="28" r="8" fill="#4ade80"/><circle cx="31" cy="24" r="8" fill="#16a34a"/><circle cx="25" cy="30" r="3.5" fill="#ef4444"/><circle cx="39" cy="30" r="3.5" fill="#f97316"/>`;
      break;
    case "food_pancakes":
      inner = `<ellipse cx="32" cy="46" rx="20" ry="7" fill="#d97706" stroke="#78350f" stroke-width="2"/><ellipse cx="32" cy="38" rx="19" ry="7" fill="#f59e0b" stroke="#78350f" stroke-width="2"/><ellipse cx="32" cy="30" rx="18" ry="7" fill="#fbbf24" stroke="#78350f" stroke-width="2"/><rect x="27" y="24" width="10" height="5" rx="1.5" fill="#fef08a"/><circle cx="23" cy="28" r="3" fill="#4f46e5"/><circle cx="41" cy="28" r="3" fill="#4f46e5"/>`;
      break;
    case "food_omelet":
      inner = `<ellipse cx="32" cy="38" rx="22" ry="12" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><path d="M16,38 C16,24 48,24 48,38 Z" fill="#facc15" stroke="#a16207" stroke-width="2.4"/><circle cx="28" cy="32" r="2.2" fill="#22c55e"/><circle cx="37" cy="33" r="2.2" fill="#ef4444"/>`;
      break;
    case "food_cheesecake":
      inner = `<polygon points="12,48 52,48 52,30 18,22" fill="#fef3c7" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/><polygon points="18,22 52,30 52,25 22,17" fill="#f43f5e"/><rect x="12" y="45" width="40" height="5" fill="#b45309"/><circle cx="38" cy="20" r="4" fill="#e11d48"/>`;
      break;
    default:
      inner = `<rect x="14" y="14" width="36" height="36" rx="10" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.4"/>`;
  }
  return `<svg class="item-art-svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}

/* ================= ROBOT SHOP 41-PART ILLUSTRATIONS ================= */
export function renderRobotPartSvg(item, size = 56) {
  if (!item) return "";
  if (item.cat === "color") {
    return `<svg class="item-art-svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
      <defs><radialGradient id="c_${item.id}" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#fff" stop-opacity=".75"/><stop offset="45%" stop-color="${item.val}"/><stop offset="100%" stop-color="${item.shade || item.val}"/></radialGradient></defs>
      <circle cx="32" cy="32" r="22" fill="url(#c_${item.id})" stroke="rgba(255,255,255,.55)" stroke-width="2.5"/>
      <ellipse cx="25" cy="22" rx="6" ry="3.5" transform="rotate(-25 25 22)" fill="#fff" opacity=".55"/>
    </svg>`;
  }
  if (item.cat === "bg") {
    let sc = `<circle cx="18" cy="18" r="10" fill="#fff" opacity=".16"/><circle cx="48" cy="20" r="12" fill="#ff3b82" opacity=".28"/>`;
    if (item.id === "bg_neon") sc = `<g stroke="#00d4ff" stroke-width="1.4" opacity=".6"><line x1="6" y1="42" x2="58" y2="42"/><line x1="6" y1="50" x2="58" y2="50"/><line x1="24" y1="36" x2="12" y2="56"/><line x1="40" y1="36" x2="52" y2="56"/></g><circle cx="32" cy="24" r="11" fill="#ec4899" opacity=".65"/>`;
    else if (item.id === "bg_lava") sc = `<circle cx="46" cy="18" r="8" fill="#fb923c"/><path d="M6,46 Q20,36 34,44 T58,40 V58 H6 Z" fill="#f97316"/>`;
    else if (item.id === "bg_space") sc = `<circle cx="16" cy="18" r="2" fill="#fff"/><circle cx="46" cy="16" r="1.8" fill="#fde047"/><circle cx="36" cy="32" r="10" fill="#8b5cf6"/><ellipse cx="36" cy="32" rx="18" ry="4.5" fill="none" stroke="#fde047" stroke-width="2" transform="rotate(-18 36 32)"/>`;
    else if (item.id === "bg_cyber") sc = `<g fill="#334155"><rect x="10" y="28" width="10" height="28"/><rect x="24" y="18" width="12" height="38"/><rect x="40" y="24" width="14" height="32"/></g><g fill="#38bdf8"><rect x="27" y="23" width="3" height="4"/><rect x="31" y="31" width="3" height="4"/><rect x="44" y="30" width="3" height="4"/></g>`;
    else if (item.id === "bg_forest") sc = `<polygon points="24,54 10,54 17,28" fill="#10b981"/><polygon points="52,54 34,54 43,22" fill="#34d399"/><circle cx="20" cy="18" r="6" fill="#fef08a" opacity=".7"/>`;
    return `<svg class="item-art-svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="14" fill="${item.val}" stroke="rgba(255,255,255,.4)" stroke-width="2.2"/>
      ${sc}
    </svg>`;
  }

  let inner = "";
  switch (item.id) {
    case "hat_none":
      inner = `<rect x="14" y="18" width="36" height="28" rx="10" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.4"/><rect x="20" y="24" width="24" height="16" rx="6" fill="#f8fafc"/><circle cx="27" cy="32" r="2.8" fill="#0f172a"/><circle cx="37" cy="32" r="2.8" fill="#0f172a"/>`;
      break;
    case "hat_antenna":
      inner = `<line x1="32" y1="50" x2="32" y2="20" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round"/><circle cx="32" cy="17" r="8" fill="#ffbe0b" stroke="#78350f" stroke-width="2.2"/><path d="M18,22 A16,16 0 0 1 18,12 M46,22 A16,16 0 0 0 46,12" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>`;
      break;
    case "hat_mohawk":
      inner = `<polygon points="14,48 20,14 31,34 40,10 50,48" fill="#ff3b82" stroke="#831843" stroke-width="2.4" stroke-linejoin="round"/>`;
      break;
    case "hat_phones":
      return renderShopItemSvg("acc_phones", size);
    case "hat_rocket":
      return renderShopItemSvg("hat_rocket", size);
    case "hat_crown":
      return renderShopItemSvg("hat_crown", size);
    case "hat_viking":
      inner = `<path d="M16,46 Q32,20 48,46 Z" fill="#64748b" stroke="#0f172a" stroke-width="2.4"/><path d="M17,40 C6,34 4,20 12,14 C13,24 17,29 24,33 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/><path d="M47,40 C58,34 60,20 52,14 C51,24 47,29 40,33 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>`;
      break;
    case "hat_wizard":
      inner = `<ellipse cx="32" cy="48" rx="23" ry="6" fill="#6d28d9" stroke="#1e1b4b" stroke-width="2.2"/><polygon points="32,8 14,47 50,47" fill="#8b5cf6" stroke="#1e1b4b" stroke-width="2.4" stroke-linejoin="round"/><polygon points="32,24 34,30 40,30.5 35.5,34.5 37,40 32,37 27,40 28.5,34.5 24,30.5 30,30" fill="#fde047"/>`;
      break;
    case "eye_none":
      inner = `<circle cx="22" cy="32" r="9" fill="#fff" stroke="#1e293b" stroke-width="2.4"/><circle cx="22" cy="32" r="4.5" fill="#0f172a"/><circle cx="24" cy="30" r="1.8" fill="#fff"/><circle cx="42" cy="32" r="9" fill="#fff" stroke="#1e293b" stroke-width="2.4"/><circle cx="42" cy="32" r="4.5" fill="#0f172a"/><circle cx="44" cy="30" r="1.8" fill="#fff"/>`;
      break;
    case "eye_shades":
      inner = `<rect x="8" y="23" width="21" height="16" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/><rect x="35" y="23" width="21" height="16" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/><line x1="29" y1="29" x2="35" y2="29" stroke="#cbd5e1" stroke-width="3.5"/><line x1="12" y1="28" x2="20" y2="28" stroke="#fff" stroke-width="2" opacity=".6"/><line x1="39" y1="28" x2="47" y2="28" stroke="#fff" stroke-width="2" opacity=".6"/>`;
      break;
    case "eye_star":
      inner = `<polygon points="20,18 23,26 31,26.8 25,32 26.8,40 20,35.6 13.2,40 15,32 9,26.8 17,26" fill="#facc15" stroke="#92400e" stroke-width="1.8"/><polygon points="44,18 47,26 55,26.8 49,32 50.8,40 44,35.6 37.2,40 39,32 33,26.8 41,26" fill="#facc15" stroke="#92400e" stroke-width="1.8"/>`;
      break;
    case "eye_visor":
      inner = `<rect x="8" y="22" width="48" height="20" rx="10" fill="#00f5d4" stroke="#0f172a" stroke-width="2.6"/><line x1="16" y1="29" x2="38" y2="29" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
      break;
    case "eye_laser":
      inner = `<rect x="10" y="22" width="44" height="20" rx="10" fill="#ef4444" stroke="#1e293b" stroke-width="2.5"/><circle cx="24" cy="32" r="4" fill="#fef08a"/><circle cx="40" cy="32" r="4" fill="#fef08a"/><line x1="4" y1="32" x2="10" y2="32" stroke="#ff3b82" stroke-width="4" stroke-linecap="round"/><line x1="54" y1="32" x2="60" y2="32" stroke="#ff3b82" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case "body_bolt":
      inner = `<polygon points="34,8 17,35 30,35 26,56 47,27 34,27" fill="#ffbe0b" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>`;
      break;
    case "body_star":
      inner = `<circle cx="32" cy="32" r="20" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/><polygon points="32,16 36.5,26 47,27 39,34 41.5,45 32,39.5 22.5,45 25,34 17,27 27.5,26" fill="#fde047"/>`;
      break;
    case "body_jetpack":
      inner = `<rect x="14" y="14" width="14" height="28" rx="6" fill="#94a3b8" stroke="#1e293b" stroke-width="2.4"/><rect x="36" y="14" width="14" height="28" rx="6" fill="#94a3b8" stroke="#1e293b" stroke-width="2.4"/><rect x="28" y="22" width="8" height="10" fill="#334155"/><polygon points="17,42 21,57 25,42" fill="#ffbe0b"/><polygon points="39,42 43,57 47,42" fill="#ffbe0b"/>`;
      break;
    case "body_eq":
      inner = `<rect x="10" y="14" width="44" height="36" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.4"/><rect x="16" y="28" width="7" height="16" rx="2" fill="#00d4ff"/><rect x="28.5" y="20" width="7" height="24" rx="2" fill="#ff3b82"/><rect x="41" y="25" width="7" height="19" rx="2" fill="#22c55e"/>`;
      break;
    case "body_shield":
      inner = `<path d="M14,12 H50 V32 C50,45 32,55 32,55 C32,55 14,45 14,32 Z" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.5"/><path d="M20,18 H44 V32 C44,40 32,48 32,48 C32,48 20,40 20,32 Z" fill="#2563eb"/><polygon points="32,23 34.8,29.5 41.5,30 36.5,34.5 38,41 32,37.5 26,41 27.5,34.5 22.5,30 29.2,29.5" fill="#ffbe0b"/>`;
      break;
    case "gear_guitar":
      inner = `<g transform="rotate(-35 32 32)"><rect x="29" y="6" width="6" height="32" rx="2" fill="#92400e" stroke="#1e293b" stroke-width="2"/><ellipse cx="32" cy="44" rx="13" ry="15" fill="#ef4444" stroke="#fff" stroke-width="2.4"/><circle cx="32" cy="42" r="4" fill="#1e293b"/></g>`;
      break;
    case "gear_mic":
      inner = `<line x1="32" y1="30" x2="32" y2="56" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="22" r="12" fill="#fbbf24" stroke="#78350f" stroke-width="2.4"/><line x1="21" y1="22" x2="43" y2="22" stroke="#78350f" stroke-width="2"/>`;
      break;
    case "gear_bolt":
      inner = `<line x1="18" y1="54" x2="34" y2="30" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/><polygon points="38,8 25,29 35,29 31,46 49,23 39,23" fill="#ffbe0b" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>`;
      break;
    case "gear_trophy":
      inner = `<path d="M16,12 H48 V28 C48,37 41,43 32,43 C23,43 16,37 16,28 Z" fill="#facc15" stroke="#854d0e" stroke-width="2.5"/><path d="M16,17 H10 C10,27 13,31 18,31 M48,17 H54 C54,27 51,31 46,31" fill="none" stroke="#facc15" stroke-width="3.2" stroke-linecap="round"/><rect x="27" y="43" width="10" height="7" fill="#eab308"/><rect x="20" y="50" width="24" height="6" rx="2.5" fill="#92400e"/>`;
      break;
    case "gear_keytar":
      inner = `<g transform="rotate(-18 32 32)"><rect x="8" y="21" width="48" height="22" rx="6" fill="#a855f7" stroke="#1e1b4b" stroke-width="2.4"/><rect x="13" y="30" width="38" height="9" rx="2" fill="#fff"/><line x1="21" y1="30" x2="21" y2="39" stroke="#0f172a" stroke-width="2"/><line x1="29" y1="30" x2="29" y2="39" stroke="#0f172a" stroke-width="2"/><line x1="37" y1="30" x2="37" y2="39" stroke="#0f172a" stroke-width="2"/><line x1="45" y1="30" x2="45" y2="39" stroke="#0f172a" stroke-width="2"/></g>`;
      break;
    case "gear_wand":
      inner = `<line x1="14" y1="54" x2="38" y2="26" stroke="#8b5cf6" stroke-width="6" stroke-linecap="round"/><polygon points="42,8 45.8,17.5 56,18.2 48.2,24.8 50.5,34.5 42,29.2 33.5,34.5 35.8,24.8 28,18.2 38.2,17.5" fill="#facc15" stroke="#92400e" stroke-width="2"/>`;
      break;
    case "bot_none":
      inner = `<circle cx="32" cy="32" r="18" fill="none" stroke="#64748b" stroke-width="3" stroke-dasharray="5 4"/><line x1="22" y1="22" x2="42" y2="42" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>`;
      break;
    case "bot_drone":
      inner = `<line x1="14" y1="20" x2="50" y2="20" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/><line x1="32" y1="20" x2="32" y2="29" stroke="#94a3b8" stroke-width="3"/><ellipse cx="32" cy="37" rx="19" ry="11" fill="#00d4ff" stroke="#0c4a6e" stroke-width="2.4"/><circle cx="32" cy="37" r="5.5" fill="#ffbe0b"/>`;
      break;
    case "bot_boom":
      inner = `<path d="M22,24 V16 H42 V24" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/><rect x="10" y="24" width="44" height="26" rx="6" fill="#ff3b82" stroke="#831843" stroke-width="2.4"/><circle cx="21" cy="37" r="7" fill="#1e293b" stroke="#fff" stroke-width="2"/><circle cx="43" cy="37" r="7" fill="#1e293b" stroke="#fff" stroke-width="2"/>`;
      break;
    case "bot_orb":
      inner = `<circle cx="32" cy="32" r="15" fill="#a855f7" stroke="#3b0764" stroke-width="2.4"/><ellipse cx="32" cy="32" rx="25" ry="7" fill="none" stroke="#38bdf8" stroke-width="3" transform="rotate(-14 32 32)"/><circle cx="27" cy="29" r="2.6" fill="#fff"/><circle cx="37" cy="29" r="2.6" fill="#fff"/>`;
      break;
    case "bot_star":
      inner = `<polygon points="32,10 38,24 53,25.5 41.5,35.5 45,50 32,42 19,50 22.5,35.5 11,25.5 26,24" fill="#ffbe0b" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/><circle cx="27" cy="31" r="2.5" fill="#1e293b"/><circle cx="37" cy="31" r="2.5" fill="#1e293b"/>`;
      break;
    default:
      inner = `<circle cx="32" cy="32" r="16" fill="#38bdf8"/>`;
  }
  return `<svg class="item-art-svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}

/* ================= RESULT SCREEN STAR / TROPHY RIBBON ================= */
export function renderResultVisual(playMode, stars = 3) {
  if (playMode === "BLITZ") {
    return `<div class="res-ribbon">${uiIcon("bolt", 34)}${uiIcon("flame", 40)}${uiIcon("bolt", 34)}</div>`;
  }
  if (playMode === "ROCKET") {
    return `<div class="res-ribbon">${uiIcon("rocket", 36)}${uiIcon("trophy", 42)}${uiIcon("rocket", 36)}</div>`;
  }
  const s = Math.max(0, Math.min(3, Number(stars) || 0));
  return `<div class="res-ribbon">${[1, 2, 3].map(i => `
    <svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true">
      <polygon points="12,2.5 14.9,8.5 21.5,9.4 16.7,14 17.9,20.5 12,17.4 6.1,20.5 7.3,14 2.5,9.4 9.1,8.5"
        fill="${i <= s ? '#facc15' : 'rgba(255,255,255,.15)'}"
        stroke="${i <= s ? '#a16207' : 'rgba(255,255,255,.35)'}"
        stroke-width="1.4" stroke-linejoin="round"/>
    </svg>
  `).join("")}</div>`;
}

export function renderStageStars(stars = 0) {
  const s = Math.max(0, Math.min(3, Number(stars) || 0));
  return `<span class="ico-inline" style="gap:3px">${[1, 2, 3].map(i => `
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <polygon points="12,2.5 14.9,8.5 21.5,9.4 16.7,14 17.9,20.5 12,17.4 6.1,20.5 7.3,14 2.5,9.4 9.1,8.5"
        fill="${i <= s ? '#facc15' : 'rgba(255,255,255,.16)'}"
        stroke="${i <= s ? '#a16207' : 'rgba(255,255,255,.32)'}"
        stroke-width="1.4" stroke-linejoin="round"/>
    </svg>
  `).join("")}</span>`;
}

/* ================= FIRST-PERSON RESTAURANT CHEF CHARACTER ================= */
export function renderChefCharacterSvg(accent = "#38bdf8", phase = "idle", size = 148) {
  const eyesHappy = phase === "plated"
    ? `<path d="M51,73 Q56,67 61,73 M79,73 Q84,67 89,73" fill="none" stroke="${accent}" stroke-width="3.6" stroke-linecap="round"/>`
    : `<circle cx="56" cy="72" r="4.8" fill="${accent}"/><circle cx="54.5" cy="70.5" r="1.6" fill="#fff"/>
       <circle cx="84" cy="72" r="4.8" fill="${accent}"/><circle cx="82.5" cy="70.5" r="1.6" fill="#fff"/>`;
  const mouth = phase === "sizzle"
    ? `<ellipse cx="70" cy="84" rx="6.5" ry="4.5" fill="#fb7185" stroke="#0f172a" stroke-width="1.6"/>`
    : phase === "plated"
      ? `<path d="M59,81 Q70,92 81,81" fill="#fde047" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>`
      : `<path d="M60,82 Q70,89 80,82" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>`;
  const rightTool = phase === "chop"
    ? `<g class="fp-chef-tool-chop" transform="translate(106,88)">
         <rect x="-4" y="-6" width="12" height="22" rx="4" fill="#92400e" stroke="#451a03" stroke-width="2"/>
         <path d="M2,-6 L2,-34 Q18,-30 18,-6 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
       </g>`
    : phase === "plated"
      ? `<g class="fp-chef-tool-wave" transform="translate(110,82)">
           <polygon points="0,-24 5,-10 19,-8 8,2 11,16 0,9 -11,16 -8,2 -19,-8 -5,-10" fill="#fde047" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>
         </g>`
      : `<g class="${phase === 'sizzle' ? 'fp-chef-tool-stir' : ''}" transform="translate(108,86)">
           <rect x="-3" y="-32" width="6" height="44" rx="3" fill="#d97706" stroke="#78350f" stroke-width="1.8"/>
           <rect x="-10" y="-44" width="20" height="16" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
           <line x1="-5" y1="-40" x2="-5" y2="-32" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>
           <line x1="0" y1="-40" x2="0" y2="-32" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>
           <line x1="5" y1="-40" x2="5" y2="-32" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>
         </g>`;

  return `<svg class="fp-chef-svg phase-${phase}" viewBox="0 0 140 150" width="${size}" height="${Math.round(size * 150 / 140)}" aria-hidden="true">
    <defs>
      <linearGradient id="chefJacket" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e2e8f0"/>
      </linearGradient>
      <linearGradient id="chefHead" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f1f5f9"/><stop offset="100%" stop-color="#cbd5e1"/>
      </linearGradient>
    </defs>
    <!-- Tall Pleated Chef Toque Hat -->
    <g class="fp-chef-hat">
      <path d="M41,44 C31,44 26,33 32,24 C36,18 44,17 49,20 C53,9 63,5 70,5 C77,5 87,9 91,20 C96,17 104,18 108,24 C114,33 109,44 99,44 Z" fill="#ffffff" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M55,22 Q56,33 55,40 M70,17 V40 M85,22 Q84,33 85,40" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
      <rect x="42" y="40" width="56" height="11" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="2.2"/>
      <rect x="42" y="46" width="56" height="4.5" fill="#ef4444"/>
    </g>
    <!-- Robot Chef Head -->
    <rect x="36" y="50" width="68" height="46" rx="16" fill="url(#chefHead)" stroke="#1e293b" stroke-width="2.6"/>
    <rect x="29" y="65" width="8" height="16" rx="4" fill="${accent}" stroke="#0f172a" stroke-width="2"/>
    <rect x="103" y="65" width="8" height="16" rx="4" fill="${accent}" stroke="#0f172a" stroke-width="2"/>
    <!-- Visor Face -->
    <rect x="44" y="58" width="52" height="31" rx="10" fill="#0f172a"/>
    ${eyesHappy}
    ${mouth}
    <!-- Rosy Cheeks -->
    <circle cx="49" cy="80" r="3.2" fill="#fb7185" opacity=".45"/>
    <circle cx="91" cy="80" r="3.2" fill="#fb7185" opacity=".45"/>
    <!-- Chef Coat & Apron -->
    <path d="M32,148 C34,114 48,100 70,100 C92,100 106,114 108,148 Z" fill="url(#chefJacket)" stroke="#1e293b" stroke-width="2.6"/>
    <!-- Red Chef Neckerchief -->
    <path d="M50,99 Q70,111 90,99 L81,115 L70,109 L59,115 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
    <!-- Double-breasted Coat Buttons -->
    <circle cx="62" cy="124" r="2.7" fill="#334155"/><circle cx="78" cy="124" r="2.7" fill="#334155"/>
    <circle cx="62" cy="136" r="2.7" fill="#334155"/><circle cx="78" cy="136" r="2.7" fill="#334155"/>
    <!-- Left Arm / Oven Mitt -->
    <path d="M36,118 C22,122 18,134 28,140" fill="none" stroke="#e2e8f0" stroke-width="11" stroke-linecap="round"/>
    <circle cx="28" cy="138" r="8" fill="${accent}" stroke="#0f172a" stroke-width="2.2"/>
    <!-- Right Arm + Kitchen Tool -->
    <path d="M104,118 C115,115 117,104 110,96" fill="none" stroke="#e2e8f0" stroke-width="11" stroke-linecap="round"/>
    ${rightTool}
    <circle cx="108" cy="96" r="7.5" fill="${accent}" stroke="#0f172a" stroke-width="2.2"/>
  </svg>`;
}

