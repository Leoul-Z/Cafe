export type MenuCategoryId =
  | "lattes"
  | "hot-drinks"
  | "soft-drinks"
  | "cakes";

export type MenuTag = "VEGAN" | "VEG" | "GF" | "ICED";

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  image?: string;
  tags: MenuTag[];
  ingredients?: string[];
  allergens?: string[];
}

export interface MenuSection {
  id: MenuCategoryId;
  number: string;
  label: string;
  title: string;
  image: string;
  items: MenuItem[];
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: "lattes",
    number: "01",
    label: "Lattes & Coffee",
    title: "Lattes & Coffee",
    image:
      "/images/unsplash/photo-1572442388796-11668a67e53d.jpg",
    items: [
      {
        id: "oat-latte",
        name: "Oat Latte",
        price: "260",
        description:
          "Double shot of roasted Ethiopian espresso with steamed oat milk.",
        image:
          "/images/unsplash/photo-1541167760496-1628856ab772.jpg",
        tags: ["VEGAN"],
        ingredients: ["Ethiopian espresso", "Steamed oat milk"],
        allergens: ["Oats (may contain gluten)"],
      },
      {
        id: "caramel-latte",
        name: "Caramel Latte",
        price: "280",
        description:
          "Rich espresso, velvety steamed milk and house-made salted caramel.",
        image:
          "/images/unsplash/photo-1572442388796-11668a67e53d.jpg",
        tags: ["VEG"],
        ingredients: ["Ethiopian espresso", "Whole milk", "Salted caramel syrup", "Sea salt"],
        allergens: ["Dairy"],
      },
      {
        id: "ceremonial-matcha-latte",
        name: "Ceremonial Matcha Latte",
        price: "290",
        description:
          "Whisked green tea with your choice of steamed milk. Lightly sweet.",
        image:
          "/images/unsplash/photo-1515823064-d6e0c04616a7.jpg",
        tags: ["VEG", "GF"],
        ingredients: ["Ceremonial matcha", "Steamed milk", "Cane sugar"],
        allergens: ["Dairy"],
      },
      {
        id: "buna",
        name: "Buna (Traditional Coffee)",
        price: "90",
        description:
          "Freshly roasted beans brewed in a jebena, served with frankincense.",
        image:
          "/images/unsplash/photo-1510591509098-f4fdc6d0ff04.jpg",
        tags: ["VEGAN", "GF"],
        ingredients: ["Freshly roasted Ethiopian coffee beans", "Filtered water"],
        allergens: [],
      },
      {
        id: "macchiato",
        name: "Macchiato",
        price: "120",
        description:
          "Addis-style espresso marked with a layer of foamed milk.",
        image:
          "/images/unsplash/photo-1514432324607-a09d9b4aefdd.jpg",
        tags: ["VEG"],
        ingredients: ["Ethiopian espresso", "Foamed milk"],
        allergens: ["Dairy"],
      },
      {
        id: "iced-latte",
        name: "Iced Latte",
        price: "250",
        description: "Double espresso over ice with cold milk. Ask for oat.",
        image:
          "/images/unsplash/photo-1461023058943-07fcbe16d735.jpg",
        tags: ["VEG", "ICED"],
        ingredients: ["Ethiopian espresso", "Cold milk", "Ice"],
        allergens: ["Dairy"],
      },
    ],
  },
  {
    id: "hot-drinks",
    number: "02",
    label: "Hot Drinks",
    title: "Hot Drinks",
    image:
      "/images/unsplash/photo-1576092768241-dec231879fc3.jpg",
    items: [
      {
        id: "qeshem-shai",
        name: "Qesher Tea (Spiced Tea)",
        price: "110",
        description:
          "Ethiopian tea simmered with cloves, cinnamon and fresh ginger.",
        image:
          "/images/unsplash/photo-1576092768241-dec231879fc3.jpg",
        tags: ["VEGAN", "GF"],
        ingredients: ["Coffee husks (qesher)", "Cloves", "Cinnamon", "Fresh ginger"],
        allergens: [],
      },
      {
        id: "hot-chocolate",
        name: "Hot Chocolate",
        price: "180",
        description: "Melted dark chocolate whisked into steamed milk.",
        image:
          "/images/unsplash/photo-1542990253-0d0f5be5f0ed.jpg",
        tags: ["VEG", "GF"],
        ingredients: ["Dark chocolate", "Steamed milk", "Cocoa powder", "Sugar"],
        allergens: ["Dairy", "Soy (lecithin)"],
      },
      {
        id: "ginger-lemon-honey",
        name: "Ginger Lemon Honey",
        price: "120",
        description: "Fresh ginger and lemon steeped with highland honey.",
        image:
          "/images/unsplash/photo-1544787219-7f47ccb76574.jpg",
        tags: ["VEG", "GF"],
        ingredients: ["Fresh ginger", "Lemon juice", "Highland honey", "Hot water"],
        allergens: [],
      },
      {
        id: "ethiopian-spiced-coffee",
        name: "Ethiopian Spiced Coffee",
        price: "130",
        description: "Black coffee with a touch of cardamom and cinnamon.",
        image:
          "/images/unsplash/photo-1509042239860-f550ce710b93.jpg",
        tags: ["VEGAN", "GF"],
        ingredients: ["Ethiopian coffee", "Cardamom", "Cinnamon"],
        allergens: [],
      },
    ],
  },
  {
    id: "soft-drinks",
    number: "03",
    label: "Soft Drinks",
    title: "Soft Drinks",
    image:
      "/images/unsplash/photo-1621263764928-df1444c5e859.jpg",
    items: [
      {
        id: "mango-avocado-spris",
        name: "Mango & Avocado Spris",
        price: "280",
        description:
          "Layered fresh mango, creamy avocado and a squeeze of fresh lime.",
        image:
          "/images/unsplash/photo-1546173159-315724a31696.jpg",
        tags: ["VEGAN", "GF", "ICED"],
        ingredients: ["Fresh mango", "Ripe avocado", "Lime juice", "Ice"],
        allergens: [],
      },
      {
        id: "fresh-mint-lemonade",
        name: "Fresh Mint Lemonade",
        price: "180",
        description:
          "Squeezed every morning with fresh garden mint and highland honey.",
        image:
          "/images/unsplash/photo-1621263764928-df1444c5e859.jpg",
        tags: ["VEG", "GF", "ICED"],
        ingredients: ["Fresh lemon juice", "Garden mint", "Highland honey", "Sparkling water"],
        allergens: [],
      },
      {
        id: "fresh-avocado-juice",
        name: "Fresh Avocado Juice",
        price: "200",
        description: "Thick blended avocado with a drizzle of lime and honey.",
        image:
          "/images/unsplash/photo-1513558161293-cdaf765ed2fd.jpg",
        tags: ["VEG", "GF"],
        ingredients: ["Ripe avocado", "Lime juice", "Highland honey", "Filtered water"],
        allergens: [],
      },
      {
        id: "iced-hibiscus-tea",
        name: "Iced Hibiscus Tea",
        price: "160",
        description: "Tart hibiscus brewed cold with orange peel.",
        image:
          "/images/unsplash/photo-1556679343-c7306c1976bc.jpg",
        tags: ["VEGAN", "ICED"],
        ingredients: ["Dried hibiscus petals", "Orange peel", "Filtered water", "Ice"],
        allergens: [],
      },
    ],
  },
  {
    id: "cakes",
    number: "04",
    label: "Cakes & Bakes",
    title: "Cakes & Bakes",
    image:
      "/images/unsplash/photo-1578985545062-69928b1d9587.jpg",
    items: [
      {
        id: "chocolate-fudge-cake",
        name: "Chocolate Fudge Cake",
        price: "320",
        description:
          "Three layers of rich cocoa sponge with whipped dark chocolate ganache.",
        image:
          "/images/unsplash/photo-1578985545062-69928b1d9587.jpg",
        tags: ["VEG"],
        ingredients: ["Wheat flour", "Cocoa powder", "Dark chocolate", "Butter", "Eggs", "Cream", "Sugar"],
        allergens: ["Gluten", "Dairy", "Eggs", "Soy"],
      },
      {
        id: "raspberry-cream-cake",
        name: "Raspberry Cream Cake",
        price: "300",
        description:
          "Light vanilla sponge layered with whipped cream and fresh raspberries.",
        image:
          "/images/unsplash/photo-1565958011703-44f9829ba187.jpg",
        tags: ["VEG"],
        ingredients: ["Wheat flour", "Fresh raspberries", "Whipped cream", "Eggs", "Vanilla", "Sugar"],
        allergens: ["Gluten", "Dairy", "Eggs"],
      },
      {
        id: "carrot-cake",
        name: "Carrot Cake",
        price: "280",
        description:
          "Spiced carrot and walnut sponge with cream cheese frosting.",
        image:
          "/images/unsplash/photo-1621303837174-89787a7d4729.jpg",
        tags: ["VEG"],
        ingredients: ["Wheat flour", "Fresh carrots", "Walnuts", "Cream cheese", "Eggs", "Cinnamon", "Sugar"],
        allergens: ["Gluten", "Dairy", "Eggs", "Tree Nuts (walnuts)"],
      },
      {
        id: "banana-bread",
        name: "Banana Bread",
        price: "150",
        description:
          "Warm, thick-cut slice baked with ripe bananas. Great with buna.",
        image:
          "/images/unsplash/photo-1555507036-ab1f4038808a.jpg",
        tags: ["VEG"],
        ingredients: ["Ripe bananas", "Wheat flour", "Butter", "Eggs", "Brown sugar", "Cinnamon"],
        allergens: ["Gluten", "Dairy", "Eggs"],
      },
    ],
  },
];
