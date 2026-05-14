export type Product = {
  id: number;
  name: string;
  price: number;
  desc: string;
  img: string;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
  items: Product[];
};

export type CartLine = {
  id: number;
  name: string;
  price: number;
  qty: number;
};
