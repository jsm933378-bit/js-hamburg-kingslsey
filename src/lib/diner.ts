export const diner = {
  name: "The Whistle Stop",
  shortName: "Whistle Stop",
  tagline: "Family diner at the end of the line",
  established: 1974,
  phone: "(555) 014-1974",
  email: "hello@whistlestopdiner.example",
  address: {
    street: "918 Depot Lane",
    city: "Riverton",
    state: "OH",
    zip: "44266",
  },
} as const;

export const hours: { days: string; time: string; daysOfWeek: number[] }[] = [
  { days: "Monday – Thursday", time: "6:30 AM – 8:00 PM", daysOfWeek: [1, 2, 3, 4] },
  { days: "Friday – Saturday", time: "6:30 AM – 9:00 PM", daysOfWeek: [5, 6] },
  { days: "Sunday", time: "7:00 AM – 3:00 PM", daysOfWeek: [0] },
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
    name: "Rosa’s Chocolate Cream Pie",
    price: "$5.50",
    blurb: "The same recipe from the first week we opened. One slice never lasts.",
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
        description: "Rosa’s Tuesday loaf, any day of the week. Mash and green beans.",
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
        name: "Rosa’s Chocolate Cream Pie",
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
  headline: "Three generations. One depot. Same skillet.",
  intro:
    "Hank Moretti spent thirty years in the cab of a steam switcher before he hung up his gloves. Rosa wanted a place where railroad families could sit down to a real breakfast. They bought the old Riverton depot, kept the original ticket window, and opened the doors on a Thursday in March of 1974.",
  story: [
    "The first week we served coffee in mismatched mugs and pie on whatever plates the church basement could spare. People still came. They came after the night shift. They came with kids in pajamas. They came because the hash browns were honest and somebody remembered their name.",
    "Hank ran the flat-top. Rosa ran the room. Their daughter Gina took the register at sixteen and never really left. Today Gina’s kids work Saturday mornings, and the same skillet still lives on the left burner.",
    "We are not a theme restaurant. The trains were our life, so the diner looks like the place we came from: black iron, safety orange, a whistle on the wall that still works. Come hungry. Stay for a second cup.",
  ],
  timeline: [
    {
      year: "1974",
      title: "Doors open",
      detail:
        "Hank and Rosa buy the boarded-up Riverton depot and serve the first Caboose Skillet.",
    },
    {
      year: "1989",
      title: "Gina takes the keys",
      detail:
        "The second generation steps in. The ticket window becomes the pie case. Nothing else changes on purpose.",
    },
    {
      year: "2008",
      title: "The third shift",
      detail:
        "Grandkids start on Saturday mornings. Junior engineers still get a paper hat.",
    },
    {
      year: "Today",
      title: "Same line",
      detail:
        "Breakfast all day, pie by the slice, coffee that does not quit. We are still a family diner.",
    },
  ],
  crew: [
    {
      name: "Gina Moretti-Hale",
      role: "Owner & morning grill",
      note: "Hank and Rosa’s daughter. Knows your order if you have been twice.",
    },
    {
      name: "Tommy Hale",
      role: "Evenings & the burger press",
      note: "Married in. Stays late. Guards the Iron Horse recipe.",
    },
    {
      name: "Nina Hale",
      role: "Weekend pies",
      note: "Rosa’s chocolate cream, still by hand, still no shortcuts.",
    },
  ],
} as const;
