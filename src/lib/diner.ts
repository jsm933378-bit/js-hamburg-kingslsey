export const diner = {
  name: "J&S Hamburg",
  fullName: "J&S Hamburg Kingsley",
  shortName: "J&S",
  tagline: "Family diner on Main Street, Kingsley",
  established: 1978,
  phone: "(231) 263-8500",
  phoneTel: "+12312638500",
  mapsUrl: "https://maps.google.com/?q=413+W+Main+St+Kingsley+MI+49649",
  address: {
    street: "413 W Main St",
    city: "Kingsley",
    state: "MI",
    zip: "49649",
  },
} as const;

export const hours: { days: string; time: string; daysOfWeek: number[] }[] = [
  { days: "Wednesday – Friday", time: "7:00 AM – 3:00 PM", daysOfWeek: [3, 4, 5] },
  { days: "Saturday – Sunday", time: "8:00 AM – 3:00 PM", daysOfWeek: [6, 0] },
  { days: "Monday – Tuesday", time: "Closed", daysOfWeek: [1, 2] },
];

export function getTodayHours() {
  const today = new Date().getDay();
  return hours.find((row) => row.daysOfWeek.includes(today)) ?? hours[0];
}

export const featuredPlates = [
  {
    name: "Caboose Skillet",
    price: "$13.50",
    blurb: "Two eggs, crispy hash, sausage, peppers, and a blanket of cheddar.",
    badge: "All day",
  },
  {
    name: "Iron Horse Burger",
    price: "$14.00",
    blurb: "Smash patty, grilled onions, diner sauce, American, toasted bun.",
    badge: "House favorite",
  },
  {
    name: "Chocolate Cream Pie",
    price: "$5.50",
    blurb: "A cold slice after a hot burger. One never lasts long on Main Street.",
    badge: "Save room",
  },
] as const;

export type MenuCategoryId =
  | "breakfast"
  | "skillets"
  | "plates"
  | "sides"
  | "sweets"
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
    id: "breakfast",
    label: "Breakfast",
    note: "Served all day. Coffee refills stay on the house.",
    items: [
      {
        name: "Depot French Toast",
        price: "$11.50",
        description:
          "Thick-cut griddle toast, orange zest, powdered sugar, warm maple.",
        tags: ["Vegetarian"],
      },
      {
        name: "Engineer’s Two-Egg Plate",
        price: "$10.00",
        description:
          "Eggs any style, toast, hash browns, and your choice of bacon or sausage.",
      },
      {
        name: "Hotcakes & Links",
        price: "$10.50",
        description: "Three buttermilk cakes, butter, maple, two sausage links.",
        tags: ["Kids love it"],
      },
      {
        name: "Western Omelet",
        price: "$12.00",
        description: "Ham, onion, pepper, cheddar. Comes with toast and hash.",
      },
      {
        name: "Steel-Cut Oatmeal",
        price: "$7.50",
        description: "Brown sugar, raisins, and a side of toast.",
        tags: ["Vegetarian"],
      },
    ],
  },
  {
    id: "skillets",
    label: "Skillets & Sandwiches",
    items: [
      {
        name: "Caboose Skillet",
        price: "$13.50",
        description:
          "Eggs, hash, sausage, roasted peppers, melted cheddar. The one people drive for.",
        tags: ["Signature"],
      },
      {
        name: "Garden Skillet",
        price: "$12.50",
        description: "Eggs, hash, mushrooms, spinach, tomato, Swiss.",
        tags: ["Vegetarian"],
      },
      {
        name: "Trackside Reuben",
        price: "$13.00",
        description: "Corned beef, sauerkraut, Swiss, Russian dressing, rye, pickle.",
      },
      {
        name: "Club Car Club",
        price: "$13.50",
        description: "Turkey, bacon, lettuce, tomato, mayo, toasted triple-decker.",
      },
      {
        name: "Grilled Cheese & Tomato",
        price: "$9.00",
        description: "American on sourdough, cup of tomato soup on the side.",
        tags: ["Vegetarian"],
      },
    ],
  },
  {
    id: "plates",
    label: "Burgers & Plates",
    note: "Burgers come with fries or slaw. Sub a cup of chili for $1.50.",
    items: [
      {
        name: "Iron Horse Burger",
        price: "$14.00",
        description:
          "Smash patty, grilled onions, diner sauce, American cheese, toasted bun.",
        tags: ["Signature"],
      },
      {
        name: "Mushroom Swiss Burger",
        price: "$14.50",
        description: "Sautéed mushrooms, Swiss, garlic aioli.",
      },
      {
        name: "Open-Faced Hot Turkey",
        price: "$15.00",
        description: "Roast turkey, mashed potatoes, gravy, cranberry relish.",
      },
      {
        name: "Meatloaf Plate",
        price: "$14.50",
        description: "House meatloaf, mashed potatoes, gravy, and green beans.",
      },
      {
        name: "Coal Car Chili Bowl",
        price: "$9.50",
        description: "Slow pot chili, cheddar, onion, saltines. Add a dog for $3.",
      },
    ],
  },
  {
    id: "sides",
    label: "Sides",
    items: [
      { name: "Hash Browns", price: "$3.50", description: "Crisp edges. Always." },
      { name: "Hand-Cut Fries", price: "$3.75", description: "Salted in the window." },
      { name: "Mashed Potatoes & Gravy", price: "$3.75", description: "Real potatoes." },
      { name: "Side Salad", price: "$4.00", description: "House ranch or Italian." },
      { name: "Cup of Chili", price: "$4.50", description: "Same pot as the bowl." },
      { name: "Bacon or Sausage", price: "$3.50", description: "Three strips or two links." },
    ],
  },
  {
    id: "sweets",
    label: "Pie & Sweets",
    items: [
      {
        name: "Chocolate Cream Pie",
        price: "$5.50",
        description: "Deep chocolate, whipped cream, chocolate shavings.",
        tags: ["Don’t skip this"],
      },
      {
        name: "Apple Crumb Pie",
        price: "$5.00",
        description: "Cinnamon apples, brown sugar crumb. Warm it up if you want.",
      },
      {
        name: "Banana Cream",
        price: "$5.00",
        description: "Vanilla custard, sliced banana, toasted coconut.",
      },
      {
        name: "Sundae",
        price: "$4.50",
        description: "Vanilla, hot fudge or butterscotch, cherry. Obviously.",
      },
    ],
  },
  {
    id: "drinks",
    label: "Coffee & Fountain",
    items: [
      {
        name: "Diner Coffee",
        price: "$2.50",
        description: "Bottomless. We mean it.",
      },
      {
        name: "Hot Tea",
        price: "$2.50",
        description: "Black, green, or chamomile.",
      },
      {
        name: "Fountain Soda",
        price: "$2.75",
        description: "Coke, Diet, Sprite, root beer, lemonade.",
      },
      {
        name: "Chocolate Milkshake",
        price: "$5.50",
        description: "Thick enough for two straws.",
      },
      {
        name: "Orange Juice",
        price: "$3.25",
        description: "The bright stuff. Small or large.",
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
      note: "Breakfast and burgers on Main Street, Wednesday through Sunday.",
    },
    {
      name: "Feed the Kids",
      role: "The other shift",
      note: "Project Feed the Kids packs meals for local children. The diner and the mission run together.",
    },
  ],
} as const;
