// Product ka shape — FakeStoreAPI se yahi data aata hai
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// Cart mein product + quantity dono chahiye
export interface CartItem extends Product {
  quantity: number;
}

// Ek complete order ka shape (Order history ke liye)
export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
}

// Logged-in user ka shape
export interface User {
  username: string;
  email: string;
}
