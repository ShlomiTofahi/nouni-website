export type Product = {
  id: string;
  name: string;
  color: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
};

export const products: Product[] = [
  {
    id: "raglan-white-red",
    name: "The Raglan Romper",
    color: "White / Red",
    image: "/images/raglan-white-red-grey.jpg",
    imageWidth: 1050,
    imageHeight: 1400,
    alt: "Baby wearing the NOUNI Raglan Romper in white and red",
  },
  {
    id: "stripe-black-white",
    name: "The Stripe Romper",
    color: "Black / White",
    image: "/images/stripe-black-white-grey.jpg",
    imageWidth: 1199,
    imageHeight: 1599,
    alt: "Baby wearing the NOUNI Stripe Romper in black and white",
  },
  {
    id: "layered-grey-melange",
    name: "The Layered Romper",
    color: "Grey Melange",
    image: "/images/layered-grey-melange-grey.jpg",
    imageWidth: 1050,
    imageHeight: 1400,
    alt: "Baby wearing the NOUNI Layered Romper in grey melange",
  },
  {
    id: "raglan-blue-navy",
    name: "The Raglan Romper",
    color: "Blue / Navy",
    image: "/images/raglan-blue-navy-grey.jpg",
    imageWidth: 1050,
    imageHeight: 1400,
    alt: "Baby wearing the NOUNI Raglan Romper in blue and navy",
  },
];
