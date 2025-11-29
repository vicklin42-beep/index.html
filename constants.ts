import { Book, Condition, Department, Event, Order, OrderStatus } from './types';

export const APP_NAME = "True core";

export const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'Introduction to Algorithms, 4th Edition',
    author: 'Thomas H. Cormen',
    courseName: '演算法',
    department: Department.CS,
    price: 600,
    originalPrice: 1200,
    condition: Condition.B,
    description: '有些許筆記，但不影響閱讀。資工系大三必修。',
    images: ['https://picsum.photos/400/600?random=1', 'https://picsum.photos/400/600?random=2'],
    stock: 1,
    sellerId: 'user_1',
    isSold: false,
    createdAt: '2023-09-01'
  },
  {
    id: '2',
    title: 'Engineering Circuit Analysis',
    author: 'William Hayt',
    courseName: '電路學',
    department: Department.EE,
    price: 500,
    originalPrice: 1100,
    condition: Condition.S,
    description: '幾乎全新，買了沒在看。',
    images: ['https://picsum.photos/400/600?random=3'],
    stock: 2,
    sellerId: 'user_2',
    isSold: false,
    createdAt: '2023-09-02'
  },
  {
    id: '3',
    title: 'Marketing Management',
    author: 'Philip Kotler',
    courseName: '行銷管理',
    department: Department.BA,
    price: 450,
    originalPrice: 900,
    condition: Condition.C,
    description: '封面有折痕，內頁乾淨。',
    images: ['https://picsum.photos/400/600?random=4'],
    stock: 1,
    sellerId: 'user_3',
    isSold: false,
    createdAt: '2023-09-05'
  },
  {
    id: '4',
    title: 'Calculus: Early Transcendentals',
    author: 'James Stewart',
    courseName: '微積分 (一)',
    department: Department.GENERAL,
    price: 300,
    originalPrice: 1000,
    condition: Condition.B,
    description: '大一必修，筆記很多，考前很好用。',
    images: ['https://picsum.photos/400/600?random=5'],
    stock: 5,
    sellerId: 'user_1',
    isSold: false,
    createdAt: '2023-08-20'
  },
  {
    id: '5',
    title: 'Python Crash Course',
    author: 'Eric Matthes',
    courseName: '程式設計入門',
    department: Department.IM,
    price: 350,
    originalPrice: 800,
    condition: Condition.S,
    description: '全新未拆封。',
    images: ['https://picsum.photos/400/600?random=6'],
    stock: 1,
    sellerId: 'user_4',
    isSold: false,
    createdAt: '2023-09-10'
  },
  {
    id: '6',
    title: 'Product Design and Development',
    author: 'Karl Ulrich',
    courseName: '產品設計',
    department: Department.DESIGN,
    price: 700,
    originalPrice: 1400,
    condition: Condition.B,
    description: '設計系大二課本。',
    images: ['https://picsum.photos/400/600?random=7'],
    stock: 1,
    sellerId: 'user_5',
    isSold: false,
    createdAt: '2023-09-11'
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: '期初舊書大拍賣',
    date: '2023-09-15 12:00',
    location: '台科大 郵局前廣場',
    description: '開學第一週限定！所有書籍 9 折起。',
    type: 'sale',
    imageUrl: 'https://picsum.photos/800/400?random=10'
  },
  {
    id: 'e2',
    title: '期末二手書回收',
    date: '2024-01-10 10:00',
    location: 'S 棟一樓大廳',
    description: '考完試書不要丟，拿來換現金！',
    type: 'collection',
    imageUrl: 'https://picsum.photos/800/400?random=11'
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'o1',
    bookId: '1',
    bookTitle: 'Introduction to Algorithms',
    buyerId: 'user_curr',
    buyerName: '王小明',
    price: 600,
    pickupTime: '2023-09-15 12:30',
    pickupLocation: '郵局前',
    status: OrderStatus.RESERVED,
    paymentMethod: 'Cash',
    date: '2023-09-12'
  },
  {
    id: 'o2',
    bookId: '3',
    bookTitle: 'Marketing Management',
    buyerId: 'user_curr',
    buyerName: '王小明',
    price: 450,
    pickupTime: '2023-06-20 10:00',
    pickupLocation: 'S棟',
    status: OrderStatus.COMPLETED,
    paymentMethod: 'Cash',
    date: '2023-06-18'
  }
];