export type Service = {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  brands?: string[];
};

export type Advantage = {
  title: string;
  desc: string;
  icon: string;
};

export type Step = {
  num: number;
  title: string;
  desc: string;
};

export type CaseItem = {
  title: string;
  desc: string;
  image: string;
  tag: string;
};

export type FormData = {
  name: string;
  phone: string;
  email: string;
  service: string;
  comment: string;
};

export type FormStatus = "idle" | "loading" | "success" | "error";

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};
