import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Order, CartItem } from "../types";

interface OrderContextType {
  orders: Order[];
  placeOrder: (items: CartItem[], total: number) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const placeOrder = (items: CartItem[], total: number) => {
    const newOrder: Order = {
      id: `ORD-${Date.now()}`, // simple unique id, timestamp se
      items,
      total,
      date: new Date().toLocaleString(),
    };
    setOrders((prevOrders) => [newOrder, ...prevOrders]); // naya order sabse upar
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = (): OrderContextType => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
};