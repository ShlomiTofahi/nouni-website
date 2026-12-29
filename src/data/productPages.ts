import {
  raglanDustyBlueNavy,
  raglanOffWhiteCherryRed,
} from "./raglanImages";

export type ProductColor = {
  name: string;
  he: string;
  src: string;
  width: number;
  height: number;
};

export type ProductShot = {
  label: string;
  color?: number;
  crop: "full" | "neck" | "snaps";
};

export type ProductPageConfig = {
  name: string;
  price: number;
  colors: ProductColor[];
  shots: ProductShot[];
  /* "raglan" = tall flat-lay crop from Shlomi's design file;
     "flat" = full garment photo shown contain, close-ups scaled. */
  cropStyle: "raglan" | "flat";
  details: string;
  searchTerms: string;
  note: string;
};

export const raglanProduct: ProductPageConfig = {
  name: "THE RAGLAN ROMPER",
  price: 129,
  colors: [
    {
      name: "Off White / Cherry Red",
      he: "לבן / אדום",
      src: raglanOffWhiteCherryRed,
      width: 707,
      height: 1536,
    },
    {
      name: "Dusty Blue / Navy",
      he: "תכלת / נייבי",
      src: raglanDustyBlueNavy,
      width: 707,
      height: 1536,
    },
  ],
  shots: [
    { label: "אוברול לבן ואדום", color: 0, crop: "full" },
    { label: "אוברול תכלת ונייבי", color: 1, crop: "full" },
    { label: "תקריב הצווארון", crop: "neck" },
    { label: "תקריב התיקתקים", crop: "snaps" },
  ],
  cropStyle: "raglan",
  details:
    "אוברול ריב ללא רגליות, בגזרה מעט משוחררת עם שרוולי רגלן בגוון מנוגד, צווארון עגול וסגירת תיקתקים בין הרגליים. הרכב מתוכנן: 93% כותנה, 7% לייקרה.",
  searchTerms: "the raglan romper אוברול רגלן אדום תכלת",
  note: "הדמיה עיצובית — מחיר, מלאי ופרטי המוצר להמחשה בלבד.",
};

/* Mock pages created 2026-12-29 at Shlomi's request ("צור לי mock
   עבור כל השאר"), reusing the Raglan design as a template. Price and
   details are placeholders; images are the existing collection photos
   already in the repo. */
export const stripeProduct: ProductPageConfig = {
  name: "THE STRIPE ROMPER",
  price: 129,
  colors: [
    {
      name: "Black / White",
      he: "שחור / לבן",
      src: "/images/stripe-black-white-grey.jpg",
      width: 1199,
      height: 1599,
    },
  ],
  shots: [
    { label: "אוברול פסים שחור ולבן", color: 0, crop: "full" },
    { label: "תקריב הצווארון", color: 0, crop: "neck" },
    { label: "תקריב התיקתקים", color: 0, crop: "snaps" },
  ],
  cropStyle: "flat",
  details:
    "אוברול פסים ללא רגליות, צווארון עגול בגוון מנוגד וסגירת תיקתקים בין הרגליים. הרכב בד מתוכנן יעודכן עם אישור הדגם.",
  searchTerms: "the stripe romper אוברול פסים שחור לבן",
  note: "דף mock — הדמיה עיצובית בלבד. מחיר, מלאי ופרטי המוצר להמחשה.",
};

export const layeredProduct: ProductPageConfig = {
  name: "THE LAYERED ROMPER",
  price: 129,
  colors: [
    {
      name: "Grey Melange",
      he: "אפור מלאנז׳",
      src: "/images/layered-grey-melange-grey.jpg",
      width: 1050,
      height: 1400,
    },
  ],
  shots: [
    { label: "אוברול שכבות אפור", color: 0, crop: "full" },
    { label: "תקריב הצווארון", color: 0, crop: "neck" },
    { label: "תקריב התיקתקים", color: 0, crop: "snaps" },
  ],
  cropStyle: "flat",
  details:
    "אוברול במראה שכבות ללא רגליות, צווארון עגול וסגירת תיקתקים בין הרגליים. הרכב בד מתוכנן יעודכן עם אישור הדגם.",
  searchTerms: "the layered romper אוברול שכבות אפור",
  note: "דף mock — הדמיה עיצובית בלבד. מחיר, מלאי ופרטי המוצר להמחשה.",
};
