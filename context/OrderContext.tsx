import React, { createContext, useContext, useState, ReactNode } from 'react';
import { OrderDetails } from '../types';

interface OrderContextType {
  currentOrder: OrderDetails | null;
  setOrder: (order: OrderDetails) => void;
  clearOrder: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentOrder, setCurrentOrder] = useState<OrderDetails | null>(null);

  const setOrder = (order: OrderDetails) => {
    setCurrentOrder(order);
  };

  const clearOrder = () => {
    setCurrentOrder(null);
  };

  return (
    <OrderContext.Provider value={{ currentOrder, setOrder, clearOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};