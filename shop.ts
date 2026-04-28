export interface Product {
  id: string;
  name: string;
  category: 'game' | 'app';
  price: number;
  description: string;
  image?: string;
  packages: { name: string; price: number }[];
}

export interface UserRank {
  level: number;
  exp: number;
  buys: number;
}
