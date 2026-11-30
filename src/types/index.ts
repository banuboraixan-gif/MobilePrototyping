export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  time: string;
}

export interface Chat {
  id: string;
  name: string;
  message: string;
  time: string;
  unread: number;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
}
