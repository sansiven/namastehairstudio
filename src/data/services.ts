// Services. The home page shows `featuredServices`; the Services page
// shows the full `serviceGroups` price list.

export type Service = {
  number: string;
  title: string;
  description: string;
  price: string;
};

export const featuredServices: Service[] = [
  {
    number: "01",
    title: "Cuts and styling",
    description:
      "Precision cuts, blowouts and finishing, tailored to your face shape, texture and lifestyle. Most visits take about 20 minutes.",
    price: "From $15",
  },
  {
    number: "02",
    title: "Facials",
    description:
      "Restorative facials that leave your skin fresh, hydrated and glowing.",
    price: "From $15",
  },
  {
    number: "03",
    title: "Brows and waxing",
    description:
      "Clean, shaped brows and gentle, precise waxing for a smooth finish.",
    price: "From $15",
  },
  {
    number: "04",
    title: "Kids and seniors",
    description:
      "Comfortable, unhurried cuts for the youngest and the wisest members of the family.",
    price: "From $15",
  },
];

export type PriceItem = {
  name: string;
  description: string;
  price: string;
};

export type ServiceGroup = {
  title: string;
  intro: string;
  items: PriceItem[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Hair",
    intro: "Cuts and finishing for every length and texture.",
    items: [
      {
        name: "Haircut and style",
        description: "Consultation, wash, cut and finish.",
        price: "[PRICE]",
      },
      {
        name: "Blow dry",
        description: "Wash and a smooth or voluminous finish.",
        price: "[PRICE]",
      },
      {
        name: "Kids cut",
        description: "Gentle, patient cuts for children.",
        price: "[PRICE]",
      },
      {
        name: "Senior cut",
        description: "Comfortable, unhurried service.",
        price: "[PRICE]",
      },
    ],
  },
  {
    title: "Colour",
    intro: "Soft, dimensional colour that grows out gracefully.",
    items: [
      {
        name: "Full highlights",
        description: "Brightness and depth through the whole head.",
        price: "From [PRICE]",
      },
      {
        name: "Balayage",
        description: "Hand-painted, sun-kissed colour.",
        price: "From [PRICE]",
      },
      {
        name: "All-over colour",
        description: "Rich, even colour from root to tip.",
        price: "From [PRICE]",
      },
      {
        name: "Touch-up",
        description: "Refresh roots and keep colour vibrant.",
        price: "From [PRICE]",
      },
    ],
  },
  {
    title: "Skin",
    intro: "Calm, restorative care for your face.",
    items: [
      {
        name: "Signature facial",
        description: "Cleanse, exfoliate, mask and massage.",
        price: "[PRICE]",
      },
      {
        name: "Hydrating facial",
        description: "Deep moisture for dry or tired skin.",
        price: "[PRICE]",
      },
    ],
  },
  {
    title: "Brows and waxing",
    intro: "Clean lines and a smooth finish.",
    items: [
      {
        name: "Brow shaping",
        description: "Tidy, flattering brows.",
        price: "[PRICE]",
      },
      {
        name: "Waxing",
        description: "Quick, precise and gentle.",
        price: "From [PRICE]",
      },
    ],
  },
];

// Choices in the appointment request form.
export const serviceOptions = [
  ...featuredServices.map((service) => service.title),
  "Something else",
];
