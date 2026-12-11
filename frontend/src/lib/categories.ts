// Shop categories. "api" is the product_type in the database and in the URL.
export const categories = [
  {
    category: "Face",
    products: [
      { ui: "Blush", api: "blush" },
      { ui: "Bronzer", api: "bronzer" },
      { ui: "Foundation", api: "foundation" },
    ],
  },
  {
    category: "Eyes",
    products: [
      { ui: "Eyebrow", api: "eyebrow" },
      { ui: "Eyeliner", api: "eyeliner" },
      { ui: "Eyeshadow", api: "eyeshadow" },
      { ui: "Mascara", api: "mascara" },
    ],
  },
  {
    category: "Lips",
    products: [
      { ui: "Lip Liner", api: "lip_liner" },
      { ui: "Lipstick", api: "lipstick" },
    ],
  },
  {
    category: "Nails",
    products: [{ ui: "Nail Polish", api: "nail_polish" }],
  },
];
