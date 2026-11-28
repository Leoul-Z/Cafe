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
  image: string;
  tags: MenuTag[];
}

export interface MenuSection {
  id: MenuCategoryId;
  label: string;
  title: string;
  subtitle: string;
  columns: 3 | 4;
  imageHeightClass: string;
  items: MenuItem[];
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: "lattes",
    label: "LATTES & COFFEE",
    title: "Lattes & Coffee",
    subtitle: "OAT OR SOY +ETB 80 · ETHIOPIAN SINGLE ORIGIN",
    columns: 3,
    imageHeightClass: "h-56",
    items: [
      {
        id: "oat-latte",
        name: "Oat Latte",
        price: "ETB 260",
        description:
          "Double shot of roasted Ethiopian espresso with steamed oat milk.",
        image:
          "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&h=600&fit=crop",
        tags: ["VEGAN"],
      },
      {
        id: "caramel-latte",
        name: "Caramel Latte",
        price: "ETB 280",
        description:
          "Rich espresso, velvety steamed milk and house-made salted caramel.",
        image:
          "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&h=600&fit=crop",
        tags: ["VEG"],
      },
      {
        id: "vanilla-latte",
        name: "Vanilla Latte",
        price: "ETB 270",
        description:
          "Smooth espresso balanced with real vanilla bean and microfoam.",
        image:
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop",
        tags: ["VEG"],
      },
      {
        id: "iced-latte",
        name: "Iced Latte",
        price: "ETB 270",
        description:
          "Chilled double espresso poured over ice and cold milk.",
        image:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=600&fit=crop",
        tags: ["VEG", "ICED"],
      },
      {
        id: "macchiato",
        name: "Macchiato",
        price: "ETB 150",
        description:
          "Addis classic. Double ristretto topped with steamed milk in a small glass.",
        image:
          "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&h=600&fit=crop",
        tags: ["VEG"],
      },
      {
        id: "jebena-buna",
        name: "Jebena Buna",
        price: "ETB 120",
        description:
          "Single-origin Yirgacheffe brewed in a clay jebena, served with roasted barley kolo.",
        image: "/images/jebena-buna.jpg",
        tags: ["VEGAN"],
      },
    ],
  },
  {
    id: "hot-drinks",
    label: "HOT DRINKS",
    title: "Hot Drinks",
    subtitle: "BREWED FRESH TO ORDER",
    columns: 4,
    imageHeightClass: "h-48",
    items: [
      {
        id: "qeshem-shai",
        name: "Qeshem Shai (Spiced Tea)",
        price: "ETB 110",
        description:
          "Ethiopian black tea simmered with korarima, cloves, cinnamon and fresh ginger.",
        image:
          "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&h=600&fit=crop",
        tags: ["VEGAN", "GF"],
      },
      {
        id: "ceremonial-matcha",
        name: "Ceremonial Matcha Latte",
        price: "ETB 290",
        description:
          "Whisked green tea with your choice of steamed milk. Lightly sweet.",
        image:
          "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800&h=600&fit=crop",
        tags: ["VEG", "GF"],
      },
      {
        id: "hot-chocolate",
        name: "Spiced Hot Chocolate",
        price: "ETB 230",
        description:
          "70% dark chocolate melted into milk with korarima cardamom and sea salt.",
        image:
          "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800&h=600&fit=crop",
        tags: ["VEG", "GF"],
      },
      {
        id: "spiced-chai",
        name: "Spiced Chai Latte",
        price: "ETB 220",
        description:
          "Brewed from whole spices with black pepper, ginger and steamed milk.",
        image:
          "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&h=600&fit=crop",
        tags: ["VEG", "GF"],
      },
    ],
  },
  {
    id: "soft-drinks",
    label: "SOFT DRINKS",
    title: "Soft Drinks",
    subtitle: "CHILLED & REFRESHING",
    columns: 4,
    imageHeightClass: "h-48",
    items: [
      {
        id: "mango-avocado-spris",
        name: "Mango & Avocado Spris",
        price: "ETB 280",
        description:
          "Layered fresh mango, creamy avocado and a squeeze of fresh lime.",
        image:
          "https://images.unsplash.com/photo-1546173159-315724a31696?w=800&h=600&fit=crop",
        tags: ["VEGAN", "GF", "ICED"],
      },
      {
        id: "house-lemonade",
        name: "Fresh Mint Lemonade",
        price: "ETB 180",
        description:
          "Squeezed every morning with fresh garden mint and highland honey.",
        image:
          "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800&h=600&fit=crop",
        tags: ["VEG", "GF", "ICED"],
      },
      {
        id: "iced-berry-tea",
        name: "Iced Hibiscus & Berry Tea",
        price: "ETB 190",
        description:
          "Chilled hibiscus infusion with crushed berries and a slice of lime.",
        image:
          "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&h=600&fit=crop",
        tags: ["VEGAN", "GF", "ICED"],
      },
      {
        id: "ambo-citrus",
        name: "Ambo Sparkling Citrus",
        price: "ETB 130",
        description:
          "Ethiopian natural sparkling mineral water over ice with fresh orange.",
        image:
          "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&h=600&fit=crop",
        tags: ["VEGAN", "GF", "ICED"],
      },
    ],
  },
  {
    id: "cakes",
    label: "CAKES",
    title: "Cakes & Bakes",
    subtitle: "BAKED FRESH EVERY MORNING",
    columns: 4,
    imageHeightClass: "h-48",
    items: [
      {
        id: "chocolate-fudge-cake",
        name: "Chocolate Fudge Cake",
        price: "ETB 320",
        description:
          "Three layers of rich cocoa sponge with whipped dark chocolate ganache.",
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop",
        tags: ["VEG"],
      },
      {
        id: "raspberry-cream-cake",
        name: "Raspberry Cream Cake",
        price: "ETB 300",
        description:
          "Light vanilla sponge layered with whipped cream and fresh raspberries.",
        image:
          "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=600&fit=crop",
        tags: ["VEG"],
      },
      {
        id: "red-velvet-cake",
        name: "Red Velvet Cake",
        price: "ETB 320",
        description:
          "Velvety cocoa sponge finished with smooth cream cheese frosting.",
        image:
          "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=800&h=600&fit=crop",
        tags: ["VEG"],
      },
      {
        id: "spiced-honey-cake",
        name: "Spiced Honey Cake",
        price: "ETB 260",
        description:
          "Soft honey sponge infused with Ethiopian cardamom and toasted sesame.",
        image:
          "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&h=600&fit=crop",
        tags: ["VEG"],
      },
    ],
  },
];
