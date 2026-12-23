import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

export type CartItem = {
  productId: number;
  colorId: number;
  quantity: number;
}

type CartContextType = {
  cart: CartItem[];
  setCart: Dispatch<SetStateAction<CartItem[]>>;
  addToCart: (productId: number, colorId: number) => void;
  removeFromCart: (productId: number, colorId: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  function addToCart(productId: number, colorId: number) {
    setCart((prevCart) => {
      const existInCart = prevCart.find(item => item.productId === productId && item.colorId === colorId);
      if (existInCart) {
        return prevCart.map((item) =>
          item.productId === productId && item.colorId === colorId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { productId, colorId, quantity: 1 }]
    })
  }

  function removeFromCart(productId: number, colorId: number) {
    setCart((prevCart) => {
      return prevCart.map(item => (
        item.productId === productId && item.colorId === colorId ? { ...item, quantity: item.quantity - 1 } : item
      ))
        .filter(item => (item.quantity > 0))

    })
  }

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart])

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom Hook
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}