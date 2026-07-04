'use client';

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Product, CartItem } from './products';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; product: Product; variantIndex: number; size: string; quantity: number }
  | { type: 'REMOVE_ITEM'; productId: string; size: string; variantIndex: number }
  | { type: 'UPDATE_QUANTITY'; productId: string; size: string; variantIndex: number; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'LOAD_CART'; items: CartItem[] };

interface CartContextType {
  state: CartState;
  addItem: (product: Product, variantIndex: number, size: string, quantity?: number) => void;
  removeItem: (productId: string, size: string, variantIndex: number) => void;
  updateQuantity: (productId: string, size: string, variantIndex: number, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(
        item =>
          item.product.id === action.product.id &&
          item.size === action.size &&
          item.variantIndex === action.variantIndex
      );

      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + action.quantity,
        };
        return { ...state, items: newItems };
      }

      return {
        ...state,
        items: [...state.items, { product: action.product, variantIndex: action.variantIndex, size: action.size, quantity: action.quantity }],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          item => !(item.product.id === action.productId && item.size === action.size && item.variantIndex === action.variantIndex)
        ),
      };
    case 'UPDATE_QUANTITY': {
      const newItems = state.items.map(item =>
        item.product.id === action.productId && item.size === action.size && item.variantIndex === action.variantIndex
          ? { ...item, quantity: action.quantity }
          : item
      );
      return { ...state, items: newItems };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };
    case 'OPEN_CART':
      return { ...state, isOpen: true };
    case 'CLOSE_CART':
      return { ...state, isOpen: false };
    case 'LOAD_CART':
      return { ...state, items: action.items };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('lakha-cart');
      if (savedCart) {
        dispatch({ type: 'LOAD_CART', items: JSON.parse(savedCart) });
      }
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem('lakha-cart', JSON.stringify(state.items));
  }, [state.items]);

  const addItem = (product: Product, variantIndex: number, size: string, quantity = 1) => {
    dispatch({ type: 'ADD_ITEM', product, variantIndex, size, quantity });
    dispatch({ type: 'OPEN_CART' });
  };

  const removeItem = (productId: string, size: string, variantIndex: number) => {
    dispatch({ type: 'REMOVE_ITEM', productId, size, variantIndex });
  };

  const updateQuantity = (productId: string, size: string, variantIndex: number, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', productId, size, variantIndex, quantity });
  };

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const toggleCart = () => dispatch({ type: 'TOGGLE_CART' });
  const openCart = () => dispatch({ type: 'OPEN_CART' });
  const closeCart = () => dispatch({ type: 'CLOSE_CART' });

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ state, addItem, removeItem, updateQuantity, clearCart, toggleCart, openCart, closeCart, itemCount, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
