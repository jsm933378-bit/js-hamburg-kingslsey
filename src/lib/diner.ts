export const diner = {
  name: "J&S Hamburg",
  fullName: "J&S Hamburg Kingsley",
  shortName: "J&S",
  tagline: "Family diner on Main Street, Kingsley",
  established: 1978,
  phone: "(231) 263-8500",
  phoneTel: "+12312638500",
  email: "Jshamburgsouthairport@yahoo.com",
  mapsUrl: "https://maps.google.com/?q=413+W+Main+St+Kingsley+MI+49649",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=413+W+Main+St+Kingsley+MI+49649&output=embed",
  orderUrl: "https://jshamburgkingsley.kwickmenu.com/",
  southAirportUrl: "https://jshamburgsouth.com/",
  printedMenus: [
    {
      src: "/images/kingsley-breakfast-menu.jpg",
      label: "Breakfast",
      width: 1294,
      height: 2000,
    },
    {
      src: "/images/kingsley-lunch-menu.jpg",
      label: "Burgers & sandwiches",
      width: 5712,
      height: 4284,
    },
  ],
  address: {
    street: "413 W Main St",
    city: "Kingsley",
    state: "MI",
    zip: "49649",
  },
} as const;

export const hours: { days: string; time: string; daysOfWeek: number[] }[] = [
  {
    days: "Wednesday – Friday",
    time: "7:00 AM – 3:00 PM",
    daysOfWeek: [3, 4, 5],
  },
  {
    days: "Saturday – Sunday",
    time: "8:00 AM – 3:00 PM",
    daysOfWeek: [6, 0],
  },
  { days: "Monday – Tuesday", time: "Closed", daysOfWeek: [1, 2] },
];

export function getTodayHours() {
  const today = new Date().getDay();
  return hours.find((row) => row.daysOfWeek.includes(today)) ?? hours[0];
}

export const menuRevision = "Rev. 8/2025";
export const menuFeeNote =
  "4% fee on all non-cash transactions. Ask your server about items cooked to order or served raw.";

export const featuredPlates = [
  {
    name: "Kingsley Platter",
    price: "$14",
    blurb: "Three eggs, choice of potato, two breakfast meats, and toast. The hometown plate.",
    badge: "Breakfast",
  },
  {
    name: "Bronco",
    price: "$16",
    blurb: "1/3 lb hand-pattied, bacon, pepper jack, haystack onions, homemade BBQ, served with fries.",
    badge: "House burger",
  },
  {
    name: "2 Homemade Cakes",
    price: "$5",
    blurb: "The cakes people drive over for. Blueberry and chocolate chip stacks too.",
    badge: "Famous",
  },
] as const;

export type MenuCategoryId =
  | "omelets"
  | "platters"
  | "hash"
  | "pancakes"
  | "appetizers"
  | "soups"
  | "sandwiches"
  | "burgers"
  | "sides"
  | "treats"
  | "drinks";

export type MenuItem = {
  name: string;
  price: string;
  description: string;
  tags?: string[];
};

export type MenuCategory = {
  id: MenuCategoryId;
  label: string;
  note?: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "omelets",
    label: "Omelets",
    note: "Breakfast anytime. Served with toast. Substitute a pancake for $1.",
    items: [
      {
        name: "Western",
        price: "$14",
        description: "Ham, green peppers, onions, mushrooms, and American cheese.",
        tags: ["House"],
      },
      {
        name: "Farmers",
        price: "$14",
        description:
          "American fries, sausage, tomatoes, mushrooms, and American cheese.",
      },
      {
        name: "Ultimate",
        price: "$17",
        description:
          "Six-egg omelet: farmers and western combo with a blend of cheese.",
        tags: ["Six egg"],
      },
      {
        name: "Denver",
        price: "$14",
        description:
          "Bacon, green peppers, onions, mushrooms, and American cheese.",
      },
      {
        name: "German",
        price: "$14",
        description:
          "Sausage, hash browns, green onions, sour cream, and American cheese.",
      },
      {
        name: "Bacon Cheese Burger",
        price: "$15",
        description: "Bacon, ground beef, hash brown, and American cheese.",
      },
      {
        name: "Southern",
        price: "$15",
        description:
          "American fries, sausage, mushrooms, and American cheese, smothered in sausage gravy.",
        tags: ["House"],
      },
      {
        name: "Mega Meat",
        price: "$17",
        description:
          "Six-egg omelet, ham, bacon, sausage, hash browns, American, Swiss, and cheddar.",
        tags: ["Six egg"],
      },
      {
        name: "Mediterranean",
        price: "$14",
        description: "Bacon, tomatoes, spinach, and feta cheese.",
      },
      {
        name: "Veggie",
        price: "$13",
        description: "Onions, green pepper, tomato, spinach, and mushroom.",
        tags: ["No meat"],
      },
      {
        name: "Cheese Omelet",
        price: "$11",
        description: "Build your own from here. Add-ons below.",
      },
      {
        name: "Extra veggie",
        price: "$1",
        description: "Mushrooms, onions, tomatoes, green peppers, or spinach. Each.",
        tags: ["Add-on"],
      },
      {
        name: "Extra breakfast meat",
        price: "$2",
        description: "Ham, bacon, or sausage. Each.",
        tags: ["Add-on"],
      },
      {
        name: "Extra potato",
        price: "$1",
        description: "Hash browns or American fries.",
        tags: ["Add-on"],
      },
      {
        name: "Extra cheese",
        price: "$1",
        description: "American, Swiss, pepper jack, cheddar, or feta.",
        tags: ["Add-on"],
      },
      {
        name: "Chili",
        price: "$2",
        description: "A scoop of chili on an omelet.",
        tags: ["Add-on"],
      },
    ],
  },
  {
    id: "platters",
    label: "Platters",
    note: "Breakfast anytime. Choice of potato on the platters that list it.",
    items: [
      {
        name: "Hungry Man",
        price: "$16",
        description:
          "Three eggs, two bacon strips, two sausage links, a thick slice of ham, choice of potato, and toast.",
        tags: ["House"],
      },
      {
        name: "Kingsley",
        price: "$14",
        description:
          "Three eggs, choice of potato, choice of two breakfast meats, and toast.",
        tags: ["House"],
      },
      {
        name: "Main Street",
        price: "$12",
        description:
          "Two eggs, choice of potato, choice of bacon, sausage, or ham, and toast.",
      },
      {
        name: "Stuffed Biscuits & Gravy",
        price: "$15",
        description:
          "Two homemade biscuits stuffed with hash browns, eggs, and American cheese, smothered in sausage gravy.",
        tags: ["House"],
      },
      {
        name: "Biscuits & Gravy",
        price: "$12",
        description:
          "Homemade freshly baked biscuits smothered in sausage gravy, served with two eggs.",
      },
      {
        name: "Breakfast Burrito",
        price: "$12",
        description:
          "Egg, sausage, onion, green pepper, and cheddar cheese wrapped in a flour tortilla.",
      },
      {
        name: "Breakfast Sandwich",
        price: "$6 / $7",
        description:
          "Sausage, egg, and cheese on an English muffin. Single $6, double $7.",
      },
      {
        name: "Country Fried Steak",
        price: "$15",
        description:
          "Two eggs, homemade country fried steak topped with sausage gravy, choice of potato, and toast.",
        tags: ["House"],
      },
      {
        name: "Loaded Breakfast Tots",
        price: "$10",
        description:
          "Tater tots smothered in sausage gravy, topped with bacon and green onion.",
      },
      {
        name: "Western Hash Browns",
        price: "$14",
        description:
          "Two eggs, hash browns, grilled green peppers, onions, tomatoes, mushrooms, cheddar cheese, choice of ham or sausage.",
        tags: ["House"],
      },
    ],
  },
  {
    id: "hash",
    label: "Hash specials",
    note: "Not from a can. Corned beef hash is homemade fresh daily, baked, and served with homemade American fries.",
    items: [
      {
        name: "Classic Corned Beef Hash",
        price: "$14",
        description: "Mixed with American fries, served with two eggs and toast.",
      },
      {
        name: "Border Corned Beef Hash",
        price: "$14",
        description:
          "Topped with salsa and pepper jack cheese, two eggs, and toast.",
      },
      {
        name: "Irish Corned Beef Hash",
        price: "$14",
        description: "Topped with Swiss cheese, two eggs, and toast.",
      },
      {
        name: "American Hash",
        price: "$14",
        description:
          "Fresh ground beef, onion, and mushrooms, topped with American cheese, two eggs, and toast.",
        tags: ["House"],
      },
    ],
  },
  {
    id: "pancakes",
    label: "Pancakes & more",
    items: [
      {
        name: "2 Homemade Cakes",
        price: "$5",
        description: "Two homemade pancakes.",
        tags: ["Famous"],
      },
      {
        name: "1 Homemade Cake",
        price: "$3",
        description: "One homemade pancake.",
      },
      {
        name: "2 Blueberry Cakes",
        price: "$7",
        description: "Two blueberry pancakes.",
      },
      {
        name: "2 Chocolate Chip Cakes",
        price: "$7",
        description: "Two chocolate chip pancakes.",
      },
      {
        name: "French Toast",
        price: "$7",
        description: "Classic French toast.",
      },
      {
        name: "Cinnamon Roll French Toast",
        price: "$9",
        description: "Cinnamon roll, griddled as French toast.",
      },
      {
        name: "Grilled Cinnamon Roll",
        price: "$5",
        description: "A cinnamon roll, grilled.",
      },
      {
        name: "Side of Olds Maple Syrup",
        price: "$2",
        description: "Real maple on the side.",
      },
    ],
  },
  {
    id: "sides",
    label: "Ala carte",
    items: [
      {
        name: "2 Eggs and Toast",
        price: "$7",
        description: "Just the eggs and toast.",
      },
      {
        name: "Breakfast Meats",
        price: "$5",
        description: "Bacon, sausage, or ham on the side.",
      },
      {
        name: "Corned Beef Hash",
        price: "$9",
        description: "Homemade hash, ala carte.",
      },
      {
        name: "Toast",
        price: "$3",
        description: "A side of toast.",
      },
      {
        name: "American Fries",
        price: "$3",
        description: "Homemade American fries.",
      },
      {
        name: "Hash Browns",
        price: "$3",
        description: "A side of hash browns.",
      },
      {
        name: "English Muffin",
        price: "$3",
        description: "Toasted English muffin.",
      },
      {
        name: "Oatmeal",
        price: "$6",
        description: "A bowl of oatmeal.",
      },
      {
        name: "Coleslaw",
        price: "$2",
        description: "A side of slaw.",
      },
      {
        name: "Apple Sauce",
        price: "$2",
        description: "A side of apple sauce.",
      },
      {
        name: "Waffle Fries",
        price: "$4",
        description: "A side of waffle fries.",
      },
      {
        name: "House Fries",
        price: "$3",
        description: "A side of house fries.",
      },
      {
        name: "Onion Chips",
        price: "$5",
        description: "A side of onion chips.",
      },
      {
        name: "Chicken Strips",
        price: "$13",
        description: "Four breaded breast fillets with fries.",
      },
      {
        name: "Coney Dogs",
        price: "$12",
        description: "Two Detroit-style coneys with fries.",
      },
    ],
  },
  {
    id: "appetizers",
    label: "Appetizers",
    items: [
      {
        name: "Chili Fries",
        price: "$10",
        description:
          "Waffle fries smothered in homemade chili, cheddar cheese, and onions.",
      },
      {
        name: "Fried Pickle Spears",
        price: "$8",
        description: "Delicious pickles, hand-battered and deep fried.",
      },
      {
        name: "Deep Fried Mushrooms",
        price: "$8",
        description: "Deep fried mushrooms.",
      },
      {
        name: "Fried Mozzarella Squares",
        price: "$8",
        description: "Fried mozzarella squares.",
      },
      {
        name: "Crispy Battered Wings",
        price: "$16",
        description: "Twelve wings. BBQ, buffalo, or original.",
      },
      {
        name: "Gero's Loaded Tots",
        price: "$10",
        description:
          "Tater tots covered in nacho cheese, diced bacon, ranch, and green onion.",
      },
    ],
  },
  {
    id: "soups",
    label: "Soup & salads",
    note: "Ask your server about the homemade soup of the day.",
    items: [
      {
        name: "Homemade Soup or Chili",
        price: "$6 / $7",
        description: "Cup $6, bowl $7.",
      },
      {
        name: "Chef Salad",
        price: "$14",
        description:
          "Lettuce, ham, turkey, tomato, American cheese, Swiss cheese, and a boiled egg.",
      },
      {
        name: "House Salad",
        price: "$7",
        description: "Lettuce, tomatoes, cheddar cheese, red onions, and croutons.",
      },
    ],
  },
  {
    id: "sandwiches",
    label: "Sandwiches",
    note: "Add waffle fries, tots, or onion chips for $2. Make any sandwich a wrap.",
    items: [
      {
        name: "Crispy Chicken",
        price: "$12",
        description:
          "Crispy chicken breast, cheddar, lettuce, tomato, and mayo on a bun. Crispy or buffalo. Served with fries.",
      },
      {
        name: "Reuben",
        price: "$13",
        description:
          "Corned beef, Swiss, sauerkraut, and thousand island on rye. Served with fries.",
      },
      {
        name: "The Boss",
        price: "$14",
        description:
          "Sliced corned beef, turkey, American, Swiss, lettuce, pickles, and fire-house sauce on a grilled bun. Served with fries.",
        tags: ["House"],
      },
      {
        name: "Philly Steak",
        price: "$14",
        description:
          "Rib steak, green peppers, onions, and Swiss piled high on a sub. Served with fries.",
      },
      {
        name: "4 Cheese Grilled Cheese",
        price: "$12",
        description:
          "Swiss, American, cheddar, and pepper jack on homemade grilled white. Served with fries.",
        tags: ["House"],
      },
      {
        name: "Grilled Ham & Cheese",
        price: "$13",
        description:
          "Sliced pit ham and American cheese on homemade white. Served with fries.",
      },
      {
        name: "Tuna Melt",
        price: "$14",
        description:
          "Homemade tuna salad, American cheese, lettuce, and tomato on homemade grilled white. Served with fries.",
      },
      {
        name: "Pulled Pork",
        price: "$14",
        description:
          "Slow-cooked pork, homemade barbecue, and haystack onions. Served with fries.",
      },
      {
        name: "BLT",
        price: "$12",
        description:
          "Bacon, fresh lettuce, tomato, and mayo on homemade white. Served with chips.",
      },
      {
        name: "Club",
        price: "$16",
        description:
          "Turkey, bacon, ham, Swiss, American, lettuce, tomato, and mayo on toasted homemade white. Served with chips.",
        tags: ["House"],
      },
      {
        name: "Buffalo Chicken Ranch Wrap",
        price: "$13",
        description:
          "Crispy chicken tossed with buffalo sauce, lettuce, tomatoes, cheddar, and ranch. Served with chips.",
      },
      {
        name: "South West Chicken Wrap",
        price: "$13",
        description:
          "Crispy chicken tossed with southwest sauce, lettuce, tortilla strips, and cheddar. Served with chips.",
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers",
    note: "Fresh hand-pattied daily. Classic burgers come with chips and a pickle spear. Add waffle fries, tots, or onion chips for $2. Make it a basket with house fries and slaw for $3.",
    items: [
      {
        name: "1/4 lb Single",
        price: "$10",
        description: "Quarter-pound burger with chips and a pickle. Deluxe: lettuce, tomato, and mayo.",
      },
      {
        name: "1/4 lb Double",
        price: "$12",
        description: "Two quarter-pound patties with chips and a pickle.",
      },
      {
        name: "J&S Double Smash Patty",
        price: "$11",
        description: "Two smash patties, the Kingsley way.",
      },
      {
        name: "Bronco",
        price: "$16",
        description:
          "1/3 lb, bacon, pepper jack, haystack onions, homemade BBQ. Served with fries.",
        tags: ["House"],
      },
      {
        name: "Cowboy",
        price: "$16",
        description:
          "1/3 lb, grilled mushrooms, fried onions, bacon, pepper jack, homemade BBQ. Served with fries.",
        tags: ["House"],
      },
      {
        name: "Fire House",
        price: "$14",
        description:
          "1/3 lb, jalapeños, pepper jack, and zesty mayo. Served with fries.",
      },
      {
        name: "Breakfast Burger",
        price: "$15",
        description:
          "1/3 lb, bacon, American cheese, fried egg, hash browns, and mayo. Served with fries.",
      },
      {
        name: "Conductor",
        price: "$14",
        description:
          "1/3 lb, American cheese, bacon, ketchup, mustard, pickles, and onion. Served with fries.",
        tags: ["House"],
      },
      {
        name: "Olive",
        price: "$14",
        description: "1/3 lb, olives, Swiss cheese, and mayo. Served with fries.",
      },
      {
        name: "Patty Melt",
        price: "$13",
        description:
          "Swiss cheese and fried onions on homemade rye bread.",
      },
      {
        name: "Burger toppers",
        price: "$1",
        description:
          "Each: fried onion, mushrooms, jalapeños, olives, or bacon. Cheese: American, cheddar, pepper jack, or Swiss.",
        tags: ["Add-on"],
      },
    ],
  },
  {
    id: "treats",
    label: "Tasty treats",
    note: "Ask for the ice cream and coffee menu too.",
    items: [
      {
        name: "Grilled Cinnamon Roll",
        price: "$5",
        description: "A cinnamon roll, grilled.",
      },
      {
        name: "Carrot Cake",
        price: "$8",
        description: "A slice of carrot cake.",
      },
      {
        name: "Regular Shake",
        price: "$6",
        description:
          "Chocolate, vanilla, cherry, strawberry, Oreo, chocolate Oreo, or chocolate peanut butter. Topped with whipped cream.",
      },
      {
        name: "Specialty Shake or Malt",
        price: "$7",
        description:
          "Chocolate raspberry, M&M, strawberry banana, chocolate banana, root beer float, or mint. Topped with whipped cream.",
      },
    ],
  },
  {
    id: "drinks",
    label: "Beverages",
    items: [
      {
        name: "Coffee",
        price: "$3",
        description: "A cup that does not quit.",
      },
      {
        name: "Hot Tea",
        price: "$3",
        description: "Hot tea.",
      },
      {
        name: "Fresh Brewed Ice Tea",
        price: "$3",
        description: "Fresh brewed iced tea.",
      },
      {
        name: "Sweet Tea",
        price: "$3",
        description: "Sweet iced tea.",
      },
      {
        name: "Raspberry Ice Tea",
        price: "$3",
        description: "Raspberry iced tea.",
      },
      {
        name: "Lemonade",
        price: "$3",
        description: "Classic lemonade.",
      },
      {
        name: "Cherry Lemonade",
        price: "$3",
        description: "Cherry lemonade.",
      },
      {
        name: "Strawberry Lemonade",
        price: "$3",
        description: "Strawberry lemonade.",
      },
      {
        name: "Raspberry Lemonade",
        price: "$3",
        description: "Raspberry lemonade.",
      },
      {
        name: "Shirley Temple",
        price: "$3",
        description: "A Shirley Temple.",
      },
      {
        name: "Arnold Palmer",
        price: "$3",
        description: "Iced tea and lemonade.",
      },
      {
        name: "Soft Drink",
        price: "$3",
        description:
          "Pepsi, Diet Pepsi, Mug Root Beer, Starry, Mtn. Dew, Dr. Pepper, Orange Crush, or Cherry Pepsi.",
      },
      {
        name: "Juice or Milk",
        price: "$3 / $4",
        description:
          "Apple, orange, tomato, milk, or chocolate milk. Small $3, large $4.",
      },
    ],
  },
];

export const family = {
  headline: "A Kingsley diner with Traverse City roots.",
  intro:
    "J&S Hamburg Kingsley is a family-owned diner at 413 W Main Street. We carry the same recipes that have kept the South Airport J&S busy in Traverse City since 1978 — breakfast, burgers, and a cup that does not quit.",
  story: [
    "Jason and Tiffany McQueer took the keys to J&S Hamburg South Airport in 2014 and kept it a small-town diner: honest plates, regulars by name, and a grill that starts early.",
    "Kingsley asked for a place like that on Main Street. In 2025 we opened this second location so you do not have to drive into town for the same breakfast, the same burger, and the same welcome.",
    "When we are not on the line, we pack meals for Project Feed the Kids, the nonprofit the family started so no kid around here has to go without lunch. Come hungry. Stay for a second cup.",
  ],
  timeline: [
    {
      year: "1978",
      title: "The J&S line starts",
      detail:
        "The South Airport diner in Traverse City begins the recipes we still cook today.",
    },
    {
      year: "2014",
      title: "Family takes the keys",
      detail:
        "Jason and Tiffany McQueer buy J&S Hamburg South and keep it family-run.",
    },
    {
      year: "2020",
      title: "Project Feed the Kids",
      detail:
        "The family starts packing meals so kids in Kingsley and around the region eat, even when school is out.",
    },
    {
      year: "2025",
      title: "Kingsley opens",
      detail:
        "413 W Main Street. Same quality, hometown hours, a locomotive on the wall and a burger on the grill.",
    },
  ],
  crew: [
    {
      name: "Family owned",
      role: "Jason & Tiffany McQueer",
      note: "The same owners as the South Airport diner. Small town cooking, no shortcuts.",
    },
    {
      name: "Kingsley",
      role: "413 W Main Street",
      note: "Breakfast and burgers on Main Street, Wednesday through Sunday. Drive-through when you are in a hurry.",
    },
    {
      name: "Feed the Kids",
      role: "The other shift",
      note: "Project Feed the Kids packs meals for local children. The diner and the mission run together.",
    },
  ],
} as const;
