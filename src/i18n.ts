// Daliya language (owner, 2026-12-14): English / Bangla switch in the
// sidebar. Choice is remembered on the device; default English. Bangla
// renders in bundled Hind Siliguri so conjuncts (যুক্তাক্ষর) join properly.
export type Lang = "en" | "bn";

const BN: Record<string, string> = {
  Home: "হোম", Offer: "অফার", Search: "খুঁজুন", Saved: "সংরক্ষিত", Profile: "প্রোফাইল",
  Categories: "ক্যাটাগরি", Language: "ভাষা", Delivery: "ডেলিভারি",
  "Deals & Offers": "ডিল ও অফার", "Help & Support": "সাহায্য ও সাপোর্ট",
  Returns: "রিটার্ন", FAQs: "সাধারণ প্রশ্ন", "Email Support": "ইমেইল সাপোর্ট",
  "My Orders": "আমার অর্ডার", Wishlist: "উইশলিস্ট", Account: "অ্যাকাউন্ট",
  "Deliver to Dhaka, Bangladesh": "ঢাকা, বাংলাদেশে ডেলিভারি",
  "All Products": "সব প্রোডাক্ট", Honey: "মধু", Chips: "চিপস", "Oil & Ghee": "তেল ও ঘি",
  "Load More": "আরো দেখুন", "Add To Cart": "কার্টে যোগ করুন", "Add to Cart": "কার্টে যোগ করুন",
  "Buy Now": "এখনই কিনুন", Popular: "জনপ্রিয়", "Best Selling": "বেস্ট সেলিং",
  "Best Seller": "বেস্ট সেলার", Fresh: "ফ্রেশ", Save: "সাশ্রয়", "Out of stock": "স্টক শেষ",
  "Out of Stock": "স্টক শেষ", "In Stock": "স্টকে আছে", Quantity: "পরিমাণ",
  "Search your products, Categories or Brands": "প্রোডাক্ট, ক্যাটাগরি বা ব্র্যান্ড খুঁজুন",
  "Search products, categories": "প্রোডাক্ট, ক্যাটাগরি খুঁজুন",
  Suggestions: "সাজেশন", found: "টি পাওয়া গেছে",
  "Try another name, category or brand.": "অন্য নাম, ক্যাটাগরি বা ব্র্যান্ড চেষ্টা করুন।",
  Vegetables: "সবজি", Fruits: "ফল", "Rice & Grains": "চাল ও শস্য",
  "Dairy & Eggs": "দুধ ও ডিম", "Meat & Fish": "মাংস ও মাছ", Pantry: "প্যান্ট্রি",
  Beverages: "পানীয়", "Snacks & Instant": "স্ন্যাকস ও ইনস্ট্যান্ট",
  Cart: "কার্ট", Checkout: "চেকআউট", "Your Cart": "আপনার কার্ট",
  "Order Summary": "অর্ডারের সারাংশ", Subtotal: "সাবটোটাল",
  "Delivery Fee": "ডেলিভারি চার্জ", Total: "মোট", FREE: "ফ্রি", Free: "ফ্রি",
  "Proceed to Checkout": "চেকআউট করুন", "Continue Shopping": "কেনাকাটা চালিয়ে যান",
  "Your cart is empty": "আপনার কার্ট খালি",
  "Add some fresh groceries to get started.": "শুরু করতে কিছু তাজা বাজার যোগ করুন।",
  "Place Order": "অর্ডার করুন", "Cash on Delivery": "ক্যাশ অন ডেলিভারি",
  "Payment Method": "পেমেন্ট মাধ্যম", "Delivery Details": "ডেলিভারির তথ্য",
  "Full Name": "পুরো নাম", "Phone Number": "ফোন নম্বর", Address: "ঠিকানা",
  "Delivery Address": "ডেলিভারির ঠিকানা", "House, Road, Area, Dhaka": "বাসা, রোড, এলাকা, ঢাকা",
  "Welcome back": "আবার স্বাগতম", "Welcome to Daliya": "Daliya-তে স্বাগতম",
"Create your account": "অ্যাকাউন্ট তৈরি করুন",
  "Log in to order faster and track your deliveries.": "দ্রুত অর্ডার ও ডেলিভারি ট্র্যাক করতে লগইন করুন।",
  "Join Daliya for faster checkout, orders and wishlist.": "দ্রুত চেকআউট, অর্ডার ও উইশলিস্টের জন্য Daliya-তে যোগ দিন।",
  "Email Address": "ইমেইল ঠিকানা", Password: "পাসওয়ার্ড", "Log In": "লগইন করুন",
  "Create Account": "অ্যাকাউন্ট খুলুন", "New to Daliya?": "Daliya-তে নতুন?",
  "Create an account": "অ্যাকাউন্ট খুলুন", "Already have an account?": "আগে থেকেই অ্যাকাউন্ট আছে?",
  "Log in": "লগইন করুন", "Sign Up": "সাইন আপ করুন",
  "Log in with your phone number to order faster and track your deliveries.": "দ্রুত অর্ডার ও ডেলিভারি ট্র্যাক করতে ফোন নম্বর দিয়ে লগইন করুন।",
  "Your wishlist, cart and orders stay saved to your account.": "আপনার উইশলিস্ট, কার্ট ও অর্ডার আপনার অ্যাকাউন্টে সেভ থাকবে।",
  "Please wait…": "অপেক্ষা করুন…", "01XXXXXXXXX": "01XXXXXXXXX",
  "Enter your name": "আপনার নাম লিখুন", "At least 6 characters": "কমপক্ষে ৬ অক্ষর",
  "Phone number or password is incorrect.": "ফোন নম্বর বা পাসওয়ার্ড ভুল।",
  "An account with this phone number already exists. Please log in.": "এই ফোন নম্বরে আগেই অ্যাকাউন্ট আছে। লগইন করুন।",
  "Please enter a valid Bangladeshi phone number.": "সঠিক বাংলাদেশি ফোন নম্বর দিন।",
  "Password must be at least 6 characters.": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
  "Please enter your name.": "আপনার নাম লিখুন।",
  "Please enter your password.": "আপনার পাসওয়ার্ড লিখুন।",
  "Login is unavailable right now. Please try again soon.": "এখন লগইন করা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।",
  "Sign up is unavailable right now. Please try again soon.": "এখন সাইন আপ করা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।",
  "Profile Details": "প্রোফাইলের তথ্য",
  "Save Changes": "সেভ করুন", "My Wishlist": "আমার উইশলিস্ট", "My Cart": "আমার কার্ট",
  "Log Out": "লগআউট", "You are browsing as a guest": "আপনি অতিথি হিসেবে দেখছেন",
  "Log in to manage your profile, wishlist and saved addresses.": "প্রোফাইল, উইশলিস্ট ও ঠিকানা পরিচালনায় লগইন করুন।",
  "View My Orders": "আমার অর্ডার দেখুন", "Profile saved.": "প্রোফাইল সেভ হয়েছে।",
  "Please log in to save items to your wishlist.": "উইশলিস্টে সেভ করতে লগইন করুন।",
  "Fresh groceries delivered across Dhaka, Bangladesh.": "ঢাকা, বাংলাদেশ জুড়ে তাজা বাজার ডেলিভারি।",
  "Free delivery on orders over ৳2,000": "৳২,০০০-এর উপরে ফ্রি ডেলিভারি",
  Company: "কোম্পানি", Support: "সাপোর্ট", "About Daliya": "Daliya সম্পর্কে",
  "Delivery Info": "ডেলিভারির তথ্য", "Track Your Order": "অর্ডার ট্র্যাক করুন",
  "Returns & Refunds": "রিটার্ন ও রিফান্ড",
  "Cash on Delivery & bKash accepted": "ক্যাশ অন ডেলিভারি ও বিকাশ গ্রহণযোগ্য",
  Price: "দাম", Color: "রঙ", Brands: "ব্র্যান্ড", "On Discount": "ছাড়ে আছে",
  "No products match your filters": "আপনার ফিল্টারে কোনো প্রোডাক্ট মেলেনি",
  "Clear Filters": "ফিল্টার মুছুন", "View All Products": "সব প্রোডাক্ট দেখুন",
  "Matching products from across Daliya": "Daliya জুড়ে মিলে যাওয়া প্রোডাক্ট",
  "Discounted prices, while stock lasts": "ছাড়ের দাম, স্টক থাকা পর্যন্ত",
  "Everything fresh at Daliya, in one place": "Daliya-র সব তাজা বাজার, এক জায়গায়",
  Description: "বিবরণ", "Related Products": "সম্পর্কিত প্রোডাক্ট",
  "Order placed": "অর্ডার সম্পন্ন", Orders: "অর্ডার", "Order Details": "অর্ডারের বিবরণ",
  Pending: "অপেক্ষমাণ", Delivered: "ডেলিভারি হয়েছে", Cancelled: "বাতিল",
  "No orders yet": "এখনো কোনো অর্ডার নেই", "Your wishlist is empty": "আপনার উইশলিস্ট খালি",
  "Save products you love and find them here.": "পছন্দের প্রোডাক্ট সেভ করে এখানে পান।",
  "Log in to see your wishlist": "উইশলিস্ট দেখতে লগইন করুন",
  Remove: "মুছুন", Items: "আইটেম", item: "আইটেম", items: "আইটেম",
  "Thank you": "ধন্যবাদ", "Shopping Cart": "শপিং কার্ট", "Nothing to check out": "চেকআউট করার কিছু নেই", City: "শহর", "Order not found": "অর্ডার পাওয়া যায়নি", "Back to Orders": "অর্ডারে ফিরুন", "Help": "সাহায্য", About: "সম্পর্কে",
};

const WORDS: Record<string, string> = {
  Green: "সবুজ", Red: "লাল", Yellow: "হলুদ", White: "সাদা", Brown: "বাদামি", Black: "কালো",
  Fresh: "তাজা", Raw: "কাঁচা", Pure: "খাঁটি", Organic: "অর্গানিক", Premium: "প্রিমিয়াম",
  Capsicum: "ক্যাপসিকাম", Banana: "কলা", Avocado: "অ্যাভোকাডো", Rice: "চাল", Milk: "দুধ",
  Lemon: "লেবু", Tea: "চা", Chips: "চিপস", Beef: "গরুর মাংস", Honey: "মধু", Oil: "তেল",
  Chicken: "মুরগি", Broccoli: "ব্রকলি", Eggs: "ডিম", Egg: "ডিম", Tomato: "টমেটো",
  Potato: "আলু", Onion: "পেঁয়াজ", Carrot: "গাজর", Cucumber: "শসা", Apple: "আপেল",
  Orange: "কমলা", Mango: "আম", Grapes: "আঙুর", Lentils: "ডাল", Cheese: "চিজ",
  Yogurt: "দই", Butter: "মাখন", Juice: "জুস", Coffee: "কফি", Hilsa: "ইলিশ",
  Shrimp: "চিংড়ি", Sugar: "চিনি", Turmeric: "হলুদ", Noodles: "নুডলস",
  Cauliflower: "ফুলকপি", Cabbage: "বাঁধাকপি", Eggplant: "বেগুন", Pumpkin: "কুমড়া",
  Chili: "মরিচ", Garlic: "রসুন", Ginger: "আদা", Spinach: "পালং শাক",
  Pineapple: "আনারস", Watermelon: "তরমুজ", Papaya: "পেঁপে", Strawberry: "স্ট্রবেরি",
  Kiwi: "কিউই", Pear: "নাশপাতি", Guava: "পেয়ারা", Coconut: "নারকেল", Flour: "আটা",
  Oats: "ওটস", Chickpeas: "ছোলা", Semolina: "সুজি", Paneer: "পনির", Cream: "ক্রিম",
  Ghee: "ঘি", Cola: "কোলা", Water: "পানি", Mutton: "খাসির মাংস", Fish: "মাছ",
  Crab: "কাঁকড়া", Sausage: "সসেজ", Salmon: "স্যামন", Salt: "লবণ", Sauce: "সস",
  Ketchup: "কেচাপ", Biscuits: "বিস্কুট", Chocolate: "চকলেট", Cashew: "কাজুবাদাম",
  Dates: "খেজুর", Almonds: "বাদাম", Walnuts: "আখরোট", Pistachios: "পেস্তা",
  Raisins: "কিশমিশ", Peanuts: "চিনাবাদাম", Pasta: "পাস্তা", Bread: "পাউরুটি",
  Cake: "কেক", Donut: "ডোনাট", Croissant: "ক্রোসাঁ", Jam: "জ্যাম", Vinegar: "ভিনেগার",
  Mayonnaise: "মেয়োনিজ", Popcorn: "পপকর্ন", Crackers: "ক্র্যাকার্স", Cookies: "কুকিজ",
  Wafer: "ওয়েফার", Cornflakes: "কর্নফ্লেক্স", Chanachur: "চানাচুর", Nachos: "নাচোস",
  Granola: "গ্রানোলা", Muesli: "মুসলি", Spaghetti: "স্প্যাগেটি", Macaroni: "ম্যাকারনি",
  Soup: "স্যুপ", Paratha: "পরোটা", Samosa: "সমুসা", Momos: "মোমো", Bun: "বান",
  Seeds: "বীজ", Seed: "বীজ", Powder: "পাউডার", Leaves: "পাতা", Leaf: "পাতা",
  Whole: "আস্ত", Minced: "কিমা", Breast: "বুকের মাংস", Wings: "উইংস", Liver: "কলিজা",
  Ribs: "রিবস", Steak: "স্টেক", Goat: "ছাগল", Buffalo: "মহিষ", Duck: "হাঁস",
  Turkey: "টার্কি", Lamb: "ভেড়া", Quail: "কোয়েল", Prawn: "চিংড়ি", Squid: "স্কুইড",
  Tuna: "টুনা", Lobster: "লবস্টার", Oyster: "ঝিনুক", Octopus: "অক্টোপাস",
  Sweet: "মিষ্টি", Sour: "টক", Spicy: "ঝাল", Instant: "ইনস্ট্যান্ট", Frozen: "ফ্রোজেন",
  Dried: "শুকনো", Roasted: "ভাজা", Mixed: "মিশ্র", Big: "বড়", Small: "ছোট",
  Baby: "বেবি", Cherry: "চেরি", Blueberry: "ব্লুবেরি", Raspberry: "রাস্পবেরি",
  Blackberry: "ব্ল্যাকবেরি", Cranberry: "ক্র্যানবেরি", Fig: "ডুমুর", Peach: "পিচ",
  Plum: "আলুবোখারা", Apricot: "খুবানি", Lychee: "লিচু", Jackfruit: "কাঁঠাল",
  Pomegranate: "ডালিম", Tamarind: "তেঁতুল", Melon: "তরমুজ", Dragon: "ড্রাগন",
  Fruit: "ফল", Star: "স্টার", Passion: "প্যাশন", Grapefruit: "জাম্বুরা",
  Mandarin: "কমলা", Malta: "মাল্টা", Pomelo: "জাম্বুরা", Olive: "জলপাই",
  Mushroom: "মাশরুম", Corn: "ভুট্টা", Peas: "মটরশুঁটি", Beans: "শিম", Bean: "শিম",
  Gourd: "লাউ", Radish: "মূলা", Beetroot: "বিট", Okra: "ঢেঁড়স", Drumstick: "সজনে",
  Kale: "কেল", Lettuce: "লেটুস", Celery: "সেলারি", Leek: "লিক", Zucchini: "জুকিনি",
  Asparagus: "অ্যাসপারাগাস", Turnip: "শালগম", Taro: "কচু", Fennel: "মৌরি",
  Barley: "যব", Quinoa: "কিনোয়া", Vermicelli: "সেমাই", Sago: "সাবুদানা",
  Soybeans: "সয়াবিন", Millet: "বাজরা", Sorghum: "জোয়ার", Couscous: "কুসকুস",
  Chia: "চিয়া", Flaxseed: "তিসি", Sesame: "তিল", Sunflower: "সূর্যমুখী",
  Mustard: "সরিষা", Soybean: "সয়াবিন", Canola: "ক্যানোলা", OliveOil: "জলপাই তেল",
  Molasses: "গুড়", Cumin: "জিরা", Coriander: "ধনে", Cardamom: "এলাচ",
  Cinnamon: "দারুচিনি", Cloves: "লবঙ্গ", Nutmeg: "জায়ফল", Paprika: "পাপরিকা",
  Oregano: "ওরেগানো", Masala: "মসলা", Biryani: "বিরিয়ানি", Garam: "গরম",
  Pepper: "গোলমরিচ", Bay: "তেজপাতা", Nigella: "কালোজিরা",
  Poppy: "পোস্ত", Fenugreek: "মেথি", Chat: "চাট", Panch: "পাঁচ", Phoron: "ফোড়ন",
  Lassi: "লাচ্ছি", Kulfi: "কুলফি", Rasmalai: "রসমালাই", Sandesh: "সন্দেশ",
  Roshogolla: "রসগোল্লা", Doi: "দই", Mishti: "মিষ্টি", Borhani: "বোরহানি",
  Falooda: "ফালুদা", Sherbet: "শরবত", Lemonade: "লেমনেড", Smoothie: "স্মুদি",
  Cappuccino: "ক্যাপুচিনো", Espresso: "এসপ্রেসো", Matcha: "মাচা", Herbal: "হার্বাল",
  Iced: "আইসড", Energy: "এনার্জি", Drink: "ড্রিংক", Soda: "সোডা",
  Dozen: "ডজন", Litre: "লিটার", Pack: "প্যাক", Bottle: "বোতল", Jar: "জার",
};

export function tr(text: string, lang: Lang): string {
  if (lang === "en") return text;
  return BN[text] ?? text;
}

export function productName(name: string, lang: Lang): string {
  if (lang === "en") return name;
  return name
    .split(/(\s+|-)/)
    .map((w) => WORDS[w] ?? w)
    .join("");
}

export function weightLabel(label: string, lang: Lang): string {
  if (lang === "en") return label;
  return bnNum(label.replace(/gm/g, "গ্রাম").replace(/kg/g, "কেজি").replace(/Litre/g, "লিটার").replace(/Dozen/g, "ডজন").replace(/pcs/g, "পিস"));
}

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export function bnNum(s: string | number): string {
  return String(s).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]!);
}

export function takaLang(n: number, lang: Lang): string {
  const base = `৳${n.toLocaleString("en-IN")}.00`;
  return lang === "bn" ? bnNum(base) : base;
}
