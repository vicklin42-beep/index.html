export enum Condition {
  S = 'S', // Virtually New
  A = 'A', // Like New
  B = 'B', // Good
  C = 'C', // Acceptable
}

export enum OrderStatus {
  RESERVED = '已預約',
  COMPLETED = '完成',
  CANCELLED = '取消',
}

export enum Department {
  CS = '資工系',
  EE = '電機系',
  BA = '企管系',
  IM = '資管系',
  ME = '機械系',
  DESIGN = '設計系',
  CE = '營建系',
  CHE = '化工系',
  MSE = '材料系',
  ARCH = '建築系',
  AFL = '應用外語系',
  GENERAL = '通識中心',
}

export interface Book {
  id: string;
  title: string;
  author: string;
  courseName: string;
  department: Department;
  price: number;
  originalPrice: number;
  condition: Condition;
  description: string;
  images: string[];
  stock: number;
  sellerId: string;
  isSold: boolean;
  createdAt: string;
}

export interface Order {
  id: string;
  bookId: string;
  bookTitle: string;
  buyerId: string;
  buyerName: string;
  price: number;
  pickupTime: string;
  pickupLocation: string;
  status: OrderStatus;
  paymentMethod: 'Cash' | 'Transfer';
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  lineId?: string;
  role: 'student' | 'admin';
  favorites: string[]; // book IDs
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  type: 'sale' | 'collection';
  imageUrl: string;
}