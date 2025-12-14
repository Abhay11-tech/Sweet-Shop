import React, { createContext, useContext, useEffect, useState } from 'react';
import { Sweet } from '@/types/database';

export interface CartItem extends Sweet {
    quantityInCart: number;
}

interface CartContextType {
    items: CartItem[];
    addToCart: (sweet: Sweet) => void;
    removeFromCart: (sweetId: string) => void;
    updateQuantity: (sweetId: string, quantity: number) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>(() => {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    });
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(items));
    }, [items]);

    const addToCart = (sweet: Sweet) => {
        setItems(current => {
            const existing = current.find(item => item.id === sweet.id);
            if (existing) {
                return current.map(item =>
                    item.id === sweet.id
                        ? { ...item, quantityInCart: item.quantityInCart + 1 }
                        : item
                );
            }
            return [...current, { ...sweet, quantityInCart: 1 }];
        });
        setIsOpen(true);
    };

    const removeFromCart = (sweetId: string) => {
        setItems(current => current.filter(item => item.id !== sweetId));
    };

    const updateQuantity = (sweetId: string, quantity: number) => {
        if (quantity < 1) {
            removeFromCart(sweetId);
            return;
        }
        setItems(current =>
            current.map(item =>
                item.id === sweetId
                    ? { ...item, quantityInCart: quantity }
                    : item
            )
        );
    };

    const clearCart = () => {
        setItems([]);
    };

    const totalItems = items.reduce((sum, item) => sum + item.quantityInCart, 0);
    const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantityInCart), 0);

    return (
        <CartContext.Provider value={{
            items,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            totalItems,
            totalPrice,
            isOpen,
            setIsOpen
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
