import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Book, User, Order, Condition, Department, OrderStatus } from '../types';
import { MOCK_BOOKS, MOCK_ORDERS } from '../constants';

interface StoreContextType {
  user: User | null;
  books: Book[];
  orders: Order[];
  cart: Book[];
  isAdmin: boolean;
  toggleAdmin: () => void;
  addToCart: (book: Book) => void;
  removeFromCart: (bookId: string) => void;
  clearCart: () => void;
  placeOrder: () => void;
  searchBooks: (query: string) => Book[];
  getBooksByDepartment: (dept: Department | string) => Book[];
  addBook: (book: Omit<Book, 'id' | 'createdAt' | 'sellerId' | 'isSold'>) => void;
  deleteBook: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Mock User
  const [user, setUser] = useState<User>({
    id: 'user_curr',
    name: '台科學生',
    email: 'student@ntust.edu.tw',
    role: 'student',
    favorites: []
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [books, setBooks] = useState<Book[]>(MOCK_BOOKS);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [cart, setCart] = useState<Book[]>([]);

  const toggleAdmin = () => {
    setIsAdmin(prev => !prev);
    setUser(prev => ({
      ...prev!,
      role: !isAdmin ? 'admin' : 'student' // Toggle based on new admin state
    }));
  };

  const addToCart = (book: Book) => {
    if (!cart.find(b => b.id === book.id)) {
      setCart([...cart, book]);
    }
  };

  const removeFromCart = (bookId: string) => {
    setCart(cart.filter(b => b.id !== bookId));
  };

  const clearCart = () => setCart([]);

  const placeOrder = () => {
    // Generate mock orders
    const newOrders: Order[] = cart.map(book => ({
      id: `o_${Date.now()}_${book.id}`,
      bookId: book.id,
      bookTitle: book.title,
      buyerId: user!.id,
      buyerName: user!.name,
      price: book.price,
      pickupTime: '2023-10-01 12:00', // Default
      pickupLocation: '郵局前',
      status: OrderStatus.RESERVED,
      paymentMethod: 'Cash',
      date: new Date().toISOString().split('T')[0]
    }));

    setOrders([...newOrders, ...orders]);
    clearCart();
    alert(`訂單建立成功！訂單編號: #${newOrders[0].id.slice(-6)}`);
  };

  const searchBooks = (query: string) => {
    const q = query.toLowerCase();
    return books.filter(b => 
      b.title.toLowerCase().includes(q) || 
      b.courseName.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q)
    );
  };

  const getBooksByDepartment = (dept: string) => {
    if (dept === 'All') return books;
    return books.filter(b => b.department === dept);
  };

  const addBook = (newBookData: Omit<Book, 'id' | 'createdAt' | 'sellerId' | 'isSold'>) => {
    const newBook: Book = {
      ...newBookData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      sellerId: user?.id || 'admin',
      isSold: false
    };
    setBooks([newBook, ...books]);
  };

  const deleteBook = (id: string) => {
    setBooks(books.filter(b => b.id !== id));
  };

  return (
    <StoreContext.Provider value={{
      user, books, orders, cart, isAdmin, toggleAdmin,
      addToCart, removeFromCart, clearCart, placeOrder,
      searchBooks, getBooksByDepartment, addBook, deleteBook
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};