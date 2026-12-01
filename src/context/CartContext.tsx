
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Hotel } from "../data/hotels";

export type CartItem = {
  hotel: Hotel;
  nights: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (hotel: Hotel) => void;
  removeFromCart: (hotelId: number) => void;
  updateNights: (hotelId: number, nights: number) => void;
  totalPrice: number;
  cartCount: number;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

type CartProviderProps = {
  children: ReactNode;
};

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem("lumora-cart");
      return savedCart ? (JSON.parse(savedCart) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("lumora-cart", JSON.stringify(cart));
  }, [cart]);

  // Add hotel to cart
  const addToCart = (hotel: Hotel) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.hotel.id === hotel.id
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.hotel.id === hotel.id
            ? { ...item, nights: item.nights + 1 }
            : item
        );
      }

      return [...currentCart, { hotel, nights: 1 }];
    });
  };

  // Remove hotel from cart
  const removeFromCart = (hotelId: number) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.hotel.id !== hotelId)
    );
  };

  // Update number of nights
  const updateNights = (hotelId: number, nights: number) => {
    if (nights < 1) return;

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.hotel.id === hotelId ? { ...item, nights } : item
      )
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCart([]);
  };

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, item) => total + item.hotel.price * item.nights,
    0
  );

  // Total number of hotel items
  const cartCount = cart.length;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateNights,
        totalPrice,
        cartCount,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook to access cart
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
