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

export const featuredPlates = [
  {
    name: "Homemade Pancakes",
    price: "Ask",
    blurb: "The cakes people drive over for. Stack them, or swap toast on a platter.",
    badge: "Famous",
  },
  {
    name: "Bronco Burger",
    price: "Ask",
    blurb: "Hand-pattied 1/3 lb, bacon, pepper jack, haystack onions, homemade BBQ.",
    badge: "House burger",
  },
  {
    name: "Country Fried Steak",
    price: "Ask",
    blurb: "Hand-battered steak, sausage gravy, two eggs, potato, and toast. All day.",
    badge: "All day",
  },
] as const;

export type MenuCategoryId =
  | "breakfast"
  | "omelets"
  | "burgers"
  | "sandwiches"
  | "sides"
  | "sweets";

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
    id: "breakfast",
    label: "Breakfast platters",
    note: "Breakfast anytime while we are open. Same South Airport favorites, cooked on Main Street.",
    items: [
      {
        name: "South Airport",
        price: "Ask",
        description:
          "Two eggs, choice of potato, bacon, sausage, or ham, and toast.",
        tags: ["Classic"],
      },
      {
        name: "Traverse City",
        price: "Ask",
        description:
          "Three eggs, choice of potato, two breakfast meats, and toast.",
      },
      {
        name: "Hungry Man",
        price: "Ask",
        description:
          "Three eggs, two bacon, two sausage, a thick slice of ham, potato, and toast.",
        tags: ["Big"],
      },
      {
        name: "Country Fried Steak",
        price: "Ask",
        description:
          "Two eggs, homemade country fried steak under sausage gravy, potato, and toast.",
      },
      {
        name: "Biscuits & Gravy",
        price: "Ask",
        description:
          "Fresh biscuits smothered in sausage gravy, served with two eggs.",
      },
      {
        name: "Stuffed Biscuits & Gravy",
        price: "Ask",
        description:
          "Two biscuits stuffed with hash browns, eggs, and American cheese, then the gravy.",
      },
      {
        name: "2, 2, 2 & 2",
        price: "Ask",
        description: "Two eggs, two pancakes, two bacon, two sausage.",
      },
      {
        name: "Steak & Eggs",
        price: "Ask",
        description: "8 oz sirloin, two eggs, choice of potato, and toast.",
      },
      {
        name: "Western Hash Browns",
        price: "Ask",
        description:
          "Two eggs over hash browns with peppers, onions, tomatoes, mushrooms, cheddar, and ham or sausage.",
      },
      {
        name: "Eggs Fitzgerald",
        price: "Ask",
        description:
          "Basted eggs and corned beef on an open English muffin, sausage gravy, horseradish, green onions.",
      },
      {
        name: "Breakfast Burrito",
        price: "Ask",
        description:
          "Egg, sausage, onion, green pepper, and cheddar in a flour tortilla.",
      },
      {
        name: "Breakfast Sandwich",
        price: "Ask",
        description: "Sausage, egg, and cheese. Single or double.",
      },
      {
        name: "Classic Corned Beef Hash",
        price: "Ask",
        description:
          "Homemade hash mixed with American fries, two eggs, and toast. Not from a can.",
        tags: ["Scratch"],
      },
      {
        name: "Border Corned Beef Hash",
        price: "Ask",
        description: "Hash topped with salsa and pepper jack, two eggs, toast.",
      },
      {
        name: "Irish Corned Beef Hash",
        price: "Ask",
        description: "Hash topped with Swiss, two eggs, and toast.",
      },
      {
        name: "American Hash",
        price: "Ask",
        description:
          "Fresh ground beef, onion, and mushrooms, American cheese, two eggs, toast.",
      },
    ],
  },
  {
    id: "omelets",
    label: "Omelets",
    note: "Served with toast or a pancake. Build-your-own extras: veggies $1, meats $2, potato or cheese $1.",
    items: [
      {
        name: "Farmers",
        price: "Ask",
        description:
          "American fries, sausage, tomatoes, mushrooms, and American cheese.",
      },
      {
        name: "Southern",
        price: "Ask",
        description:
          "American fries, sausage, mushrooms, American cheese, smothered in sausage gravy.",
      },
      {
        name: "Western",
        price: "Ask",
        description:
          "Ham, green peppers, onions, mushrooms, and American cheese.",
      },
      {
        name: "Denver",
        price: "Ask",
        description:
          "Bacon, green peppers, onions, mushrooms, and American cheese.",
      },
      {
        name: "German",
        price: "Ask",
        description:
          "Sausage, hash browns, green onions, sour cream, and American cheese.",
      },
      {
        name: "Bacon Cheese Burger",
        price: "Ask",
        description:
          "Bacon, ground beef, hash brown, and American cheese, folded into an omelet.",
      },
      {
        name: "Mediterranean",
        price: "Ask",
        description: "Bacon, tomatoes, spinach, and feta.",
      },
      {
        name: "Veggie",
        price: "Ask",
        description:
          "Onions, green pepper, tomato, spinach, and mushroom.",
        tags: ["No meat"],
      },
      {
        name: "Ultimate",
        price: "Ask",
        description: "Six-egg omelet: farmers and western combo with a blend of cheese.",
        tags: ["Six egg"],
      },
      {
        name: "Mega Meat",
        price: "Ask",
        description:
          "Six eggs, ham, bacon, sausage, hash browns, American, Swiss, and cheddar.",
        tags: ["Six egg"],
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers",
    note: "Specialty 1/3 lb hand-pattied burgers, served with fries. Fresh patties daily.",
    items: [
      {
        name: "Bronco",
        price: "Ask",
        description:
          "Bacon, pepper jack, haystack onions, and homemade BBQ sauce.",
        tags: ["House"],
      },
      {
        name: "Cowboy",
        price: "Ask",
        description:
          "Grilled mushrooms, fried onions, bacon, pepper jack, homemade BBQ.",
      },
      {
        name: "BOB",
        price: "Ask",
        description:
          "Bacon, American cheese, fried egg, hash browns, and mayo.",
      },
      {
        name: "Popper",
        price: "Ask",
        description:
          "Jalapeño and cream cheese with homemade sriracha strawberry jam sauce.",
      },
      {
        name: "Fire House",
        price: "Ask",
        description: "Jalapeños, pepper jack, and zesty mayo.",
      },
      {
        name: "BLT Burger",
        price: "Ask",
        description: "Bacon, lettuce, tomato, and mayo on a burger.",
      },
      {
        name: "Pilot",
        price: "Ask",
        description: "American cheese, bacon, ketchup, mustard, pickle, and onion.",
      },
      {
        name: "Blue",
        price: "Ask",
        description: "Bacon, bleu cheese, lettuce, tomato, and mayo.",
      },
      {
        name: "Olive",
        price: "Ask",
        description: "Olives, Swiss cheese, and mayo.",
      },
      {
        name: "Patty Melt",
        price: "Ask",
        description: "Swiss cheese and fried onions on homemade rye.",
      },
      {
        name: "1/4 lb Single or Double",
        price: "Ask",
        description:
          "Classic diner burger with chips and a pickle. Make it deluxe with lettuce, tomato, and mayo.",
      },
    ],
  },
  {
    id: "sandwiches",
    label: "Sandwiches & platters",
    note: "Most sandwiches come with fries or chips. Make any sandwich a wrap. All-you-can-eat beer-battered fish is market price.",
    items: [
      {
        name: "Crispy Chicken",
        price: "Ask",
        description:
          "Crispy chicken breast, cheddar, lettuce, tomato, and mayo on a bun, with fries.",
      },
      {
        name: "Reuben",
        price: "Ask",
        description:
          "Corned beef, Swiss, sauerkraut, and thousand island on rye, with fries.",
      },
      {
        name: "The Boss",
        price: "Ask",
        description:
          "Corned beef, turkey, American, Swiss, lettuce, pickles, and fire-house sauce on a grilled bun.",
      },
      {
        name: "Philly Steak",
        price: "Ask",
        description:
          "Rib steak, green peppers, onions, and Swiss on a sub, with fries.",
      },
      {
        name: "Pulled Pork",
        price: "Ask",
        description:
          "Slow-cooked pork, homemade barbecue, haystack onions, with fries.",
      },
      {
        name: "Beer Battered Fish Sandwich",
        price: "Ask",
        description:
          "Famous beer-battered fish, tartar, lettuce, and tomato on a grilled bun.",
      },
      {
        name: "Club",
        price: "Ask",
        description:
          "Turkey, bacon, ham, Swiss, American, lettuce, tomato, and mayo on toasted homemade white.",
      },
      {
        name: "The Boss Lady",
        price: "Ask",
        description: "BLT on wheat with a fried egg, served with fries.",
      },
      {
        name: "Hot Turkey or Roast Beef",
        price: "Ask",
        description: "On Texas toast, topped with gravy.",
      },
      {
        name: "Home Style Meat Loaf",
        price: "Ask",
        description:
          "Old-fashioned homemade, with coleslaw and mashed potatoes or house fries.",
      },
      {
        name: "Beer Battered Fish",
        price: "Ask",
        description:
          "Two-piece or three-piece. All you can eat at market price, with fries and slaw.",
        tags: ["Market"],
      },
    ],
  },
  {
    id: "sides",
    label: "Ala carte & sides",
    note: "Kingsley window prices for the breakfast extras. Other sides, ask the grill.",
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
        name: "Toast, Fries, or Hash Browns",
        price: "$3",
        description: "The usual sides.",
      },
      {
        name: "Oatmeal",
        price: "$6",
        description: "A bowl when the skillet is too much.",
      },
      {
        name: "1/2 Biscuits & Gravy",
        price: "$7",
        description: "Half order of biscuits and sausage gravy.",
      },
      {
        name: "English Muffin",
        price: "Ask",
        description: "Toasted, ready for butter or an egg.",
      },
      {
        name: "House Fries or Waffle Fries",
        price: "Ask",
        description: "Hand-cut house fries or waffle fries.",
      },
      {
        name: "Onion Rings",
        price: "Ask",
        description: "Half pound, beer battered.",
      },
    ],
  },
  {
    id: "sweets",
    label: "Cakes, coffee & shakes",
    note: "Homemade pancakes, hand-dipped ice cream, and a cup that does not quit. Kingsley has the larger coffee and ice cream.",
    items: [
      {
        name: "Homemade Pancakes",
        price: "Ask",
        description:
          "One cake or two. Blueberry and chocolate chip on the board too.",
        tags: ["Famous"],
      },
      {
        name: "French Toast",
        price: "Ask",
        description: "Classic, or cinnamon-roll French toast.",
      },
      {
        name: "Grilled Cinnamon Roll",
        price: "Ask",
        description: "On the breakfast board and the dessert board.",
      },
      {
        name: "Malts & Shakes",
        price: "Ask",
        description:
          "Chocolate, vanilla, cherry, strawberry, Oreo, peanut butter, banana, and more. Thick enough for two straws.",
      },
      {
        name: "Pie of the Day",
        price: "Ask",
        description: "Ask the window what came out of the oven.",
      },
      {
        name: "Coffee",
        price: "Ask",
        description: "Drip, and plenty of it. Larger cup at Kingsley.",
      },
    ],
  },
];

export const family = {
  headline: "A Kingsley diner with Traverse City roots.",
  intro:
    "J&S Hamburg Kingsley is a family-owned diner at 413 W Main Street. We carry the same recipes that have kept the South Airport J&S busy in Traverse City since 1978 — burgers, breakfast, and a cup that does not quit.",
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
