import type { Language } from "$lib/i18n/config";

export type MenuItem = {
  name: string;
  description?: string;
  price?: number;
  tight?: boolean;
};

export type DrinkSection = {
  title?: string;
  price?: number;
  note?: string;
  items?: MenuItem[];
};

type MenuContent = {
  food: {
    title: string;
    items: MenuItem[];
    tastingMenus: MenuItem[];
  };
  drinks: {
    title: string;
    columns: [DrinkSection[], DrinkSection[]];
    featured: {
      title: string;
      columns: [MenuItem[], MenuItem[]];
    };
  };
  tasting: {
    title: string;
    courses: MenuItem[][];
  };
};

export const menuContent: Record<Language, MenuContent> = {
  cz: {
    food: {
      title: "Jídlo",
      items: [
        { name: "Cibulový chléb", description: "Rajčatové máslo", price: 185 },
        { name: "Mrkvový salát s jablkem", price: 205 },
        {
          name: "Candát",
          description: "Česnekové výhonky, Ocet z Fernetu Citrus, Libeček",
          price: 405,
        },
        {
          name: "Houby a Kroupy",
          description: "Černý česnek, Majoránka",
          price: 310,
        },
        {
          name: "Kanec a Šípek",
          description: "Tatarák z kýty, Grilovaný bok",
          price: 405,
        },
        {
          name: "Misozuke",
          description: "Dýně, Ocet z Becherovky, Dýňové miso",
          price: 210,
        },
        {
          name: "Rybí palačinka",
          description: "Siven, Jikry, Mlíčí",
          price: 345,
        },
        {
          name: "Kachna",
          description: "Droby, Stehno, Červené zelí",
          price: 430,
        },
        {
          name: "Podzimní grilovaná zelenina",
          description: "Jablečné kosho",
          price: 230,
        },
        {
          name: "Hovězí",
          description: "Jazyk, Loupaná plec, Křen",
          price: 490,
        },
        {
          name: "Žlutá řepa",
          description: "Svařák, Jogurt",
          price: 200,
        },
        { name: "Buchty", description: "Vlašský ořech, Vaječňák", price: 310 },
      ],
      tastingMenus: [
        { name: "Menší Hostina", price: 1920 },
        {
          name: "Větší Hostina",
          description:
            "(Vinné párování 1450, Alkoholické párování 1330, Nealkoholické párování 780)",
          price: 2390,
        },
      ],
    },
    drinks: {
      title: "Nápoje",
      columns: [
        [
          {
            title: "Nealko",
            items: [
              { name: "Filtrovaná voda / soda", price: 55 },
              { name: "Kombucha JZT", price: 110, tight: true },
              { name: "Kaštanová Cream Soda", price: 120, tight: true },
              { name: "Šípkový ledový čaj", price: 100 },
            ],
          },
          { title: "Čepované Pivo", price: 95 },
        ],
        [
          {
            title: "Nealkoholické Koktejly",
            items: [
              {
                name: "KSN #2",
                description: "Ne - aperitivo, Rakytník",
                price: 220,
              },
              {
                name: "NeNegroni",
                description: "Náš Nealko Vermouth, Bylinky",
                price: 230,
              },
              {
                name: "Sober Paloma",
                description: "Nealko Agave destilát, Grep, Sůl, Pepř",
                price: 235,
              },
            ],
          },
        ],
      ],
      featured: {
        title: "Alkoholické Koktejly",
        columns: [
          [
            {
              name: "Les & Pole, Mezcal... !",
              description: "Mezcal, Vermouth bianco, Sherry fino, Celer, Smrk",
              price: 260,
            },
            {
              name: "Cosmopolitan ?",
              description: "Vodka, Citronový olej, Aronie",
              price: 270,
            },
            {
              name: "Vin Vin High",
              description:
                "Pisco, Vermouth, Champagne cordial, Bílý čaj, Máta, Hroznové víno, Sultánky",
              price: 275,
            },
            {
              name: "Negroni z léta",
              description:
                "Vermouth blend, Gin blend, Rubby Pampelle, Grapefruit",
              price: 270,
            },
            {
              name: "Domácí limonáda",
              description: "Aquavit, Gin, Grep³, Kmín",
              price: 280,
            },
            {
              name: "London Fog a.k.a. Podzimní Highball",
              description: "Cognac, Máslo, Kaštan, Černý čaj s mlékem",
              price: 280,
            },
          ],
          [
            {
              name: "InCidre Martini",
              description: "Calvados, Pommeau, Cidre oxymel",
              price: 260,
            },
            {
              name: "Raketo - Plane",
              description: "Bourbon, Aperol, Amaro Nonino, Rakytník",
              price: 270,
            },
            {
              name: "Něco místo Whiskey sour",
              description:
                "Whiskey, Umeshu likér, Ume švestka, Hojicha, Mléčná pěna",
              price: 270,
            },
            {
              name: "Oříškové cappuccino",
              description:
                "Rum blend, Káva, Kořeněná mandle, Lískooříškový orgeat, Miso",
              price: 265,
            },
            {
              name: "Amaro Tonic",
              description: "Amaro, Tonic z vodního kefíru",
              price: 260,
            },
            {
              name: "Charlie Chaplin Long Version",
              description: "Sloe Gin, Meruňková brandy, Mandle, Šípek",
              price: 270,
            },
          ],
        ],
      },
    },
    tasting: {
      title: "Degustační menu",
      courses: [
        [
          {
            name: "Candát",
            description: "Česnekové výhonky, Ocet z Fernetu Citrus, Libeček",
          },
          { name: "Rybí palačinka", description: "Siven, Jikry, Mlíčí" },
        ],
        [{ name: "Houby a Kroupy", description: "Černý česnek, Majoránka" }],
        [
          {
            name: "Kanec a Šípek",
            description: "Tatarák z kýty, Grilovaný bok",
          },
        ],
        [
          { name: "Kachna", description: "Droby, Stehno, Červené zelí" },
          {
            name: "Misozuke",
            description: "Dýně, Ocet z Becherovky, Dýňové miso",
          },
        ],
        [{ name: "Cibulový chléb", description: "Rajčatové máslo" }],
        [
          { name: "Hovězí", description: "Jazyk, Loupaná plec, Křen" },
          {
            name: "Podzimní grilovaná zelenina",
            description: "Jablečné kosho",
          },
        ],
        [{ name: "Žlutá řepa", description: "Svařák, Jogurt" }],
        [{ name: "Buchty", description: "Vlašský ořech, Vaječňák" }],
      ],
    },
  },
  en: {
    food: {
      title: "Food",
      items: [
        { name: "Onion Bread", description: "Tomato butter", price: 185 },
        { name: "Carrot salad with apples", price: 205 },
        {
          name: "Pike Perch",
          description: "Garlic shoots, Fernet Citrus vinegar, Lovage",
          price: 405,
        },
        {
          name: "Mushrooms & Barley",
          description: "Black garlic, Marjoram",
          price: 310,
        },
        {
          name: "Wild Boar & Rosehip",
          description: "Tartare, Grilled belly",
          price: 405,
        },
        {
          name: "Misozuke",
          description: "Pumpkin, Becherovka vinegar, Pumpkin miso",
          price: 210,
        },
        {
          name: "Fish Pancake",
          description: "Arctic char, Roe, Milt",
          price: 345,
        },
        { name: "Duck", description: "Offal, Thigh, Red cabbage", price: 430 },
        {
          name: "Grilled Autumn Veggies",
          description: "Apple kosho",
          price: 230,
        },
        {
          name: "Beef",
          description: "Tongue, Flat iron, Horseradish",
          price: 490,
        },
        {
          name: "Yellow Beetroot",
          description: "Mulled wine, Yogurt",
          price: 200,
        },
        { name: "Buns", description: "Walnut, Egg liqueur", price: 310 },
      ],
      tastingMenus: [
        { name: "Short tasting menu", price: 1920 },
        {
          name: "Tasting Menu",
          description:
            "(Wine pairing 1450, Alcohol pairing 1330, Non-alcoholic pairing 780)",
          price: 2390,
        },
      ],
    },
    drinks: {
      title: "Drinks",
      columns: [
        [
          {
            title: "Soft drinks",
            items: [
              { name: "Filtered Water / Soda", price: 55 },
              { name: "Kombucha JZT", price: 110, tight: true },
              { name: "Chestnut Cream Soda", price: 120, tight: true },
              { name: "Rosehip Ice Tea", price: 100 },
            ],
          },
          { title: "Draft Beer", price: 95 },
        ],
        [
          {
            title: "Alcohol-free Cocktails",
            items: [
              {
                name: "KSN #2",
                description: "Non-aperitivo, Seabuckthorn",
                price: 220,
              },
              {
                name: "Non - Negroni",
                description: "Our Non-alco Vermouth, Herbs",
                price: 230,
              },
              {
                name: "Sober Paloma",
                description: "Non-alco Agave spirit, Grapefruit, Salt, Pepper",
                price: 235,
              },
            ],
          },
        ],
      ],
      featured: {
        title: "Alcoholic Cocktails",
        columns: [
          [
            {
              name: "Forest Mezcal",
              description:
                "Mezcal, Vermouth bianco, Sherry fino, Celery, Spruce",
              price: 260,
            },
            {
              name: "Cosmopolitan ?",
              description: "Vodka, Lemon oil, Aronia",
              price: 270,
            },
            {
              name: "Vin Vin High",
              description:
                "Pisco, Vermouth, Champagne cordial, Mint, Grapes, Raisins",
              price: 275,
            },
            {
              name: "Goodbye Summer Negroni",
              description:
                "Vermouth blend, Gin blend, Rubby Pampelle, Grapefruit",
              price: 270,
            },
            {
              name: "Homemade Lemonade",
              description: "Aquavit, Gin, Grapefruit³, Caraway",
              price: 280,
            },
            {
              name: "London Fog a.k.a. Autumn Highball",
              description: "Cognac, Butter, Chestnut, Black tea with milk",
              price: 280,
            },
          ],
          [
            {
              name: "InCidre Martini",
              description: "Calvados, Pommeau, Cidre oxymel",
              price: 260,
            },
            {
              name: "Autumn Paper Plane",
              description: "Bourbon, Aperol, Amaro Nonino, Seabuckthorn",
              price: 270,
            },
            {
              name: "Something instead of Whiskey Sour",
              description:
                "Whiskey, Umeshu liqueur, Ume plum, Hojicha, Milky foam",
              price: 270,
            },
            {
              name: "Hazelnut Cappuccino",
              description:
                "Rum blend, Coffee, Spicy almond, Hazelnut orgeat, Miso",
              price: 265,
            },
            {
              name: "Amaro Tonic",
              description: "Amaro, Water kefir tonic",
              price: 260,
            },
            {
              name: "Charlie Chaplin Long Version",
              description: "Sloe Gin, Apricot brandy, Almonds, Rosehip",
              price: 270,
            },
          ],
        ],
      },
    },
    tasting: {
      title: "Degustation menu",
      courses: [
        [
          {
            name: "Pike Perch",
            description: "Garlic shoots, Fernet Citrus vinegar, Lovage",
          },
          { name: "Fish Pancake", description: "Arctic char, Roe, Milt" },
        ],
        [{ name: "Mushrooms & Barley", description: "Black garlic, Marjoram" }],
        [
          {
            name: "Wild Boar & Rosehip",
            description: "Tartare, Grilled belly",
          },
        ],
        [
          { name: "Duck", description: "Offal, Thigh, Red cabbage" },
          {
            name: "Misozuke",
            description: "Pumpkin, Becherovka vinegar, Pumpkin miso",
          },
        ],
        [{ name: "Onion Bread", description: "Tomato butter" }],
        [
          { name: "Beef", description: "Tongue, Flat iron, Horseradish" },
          { name: "Grilled Autumn Veggies", description: "Apple kosho" },
        ],
        [{ name: "Yellow Beetroot", description: "Mulled wine, Yogurt" }],
        [{ name: "Buns", description: "Walnut, Egg liqueur" }],
      ],
    },
  },
};
