// Mock данные для демонстрации функционала

export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  genre: string[];
  language: string;
  publishYear: number;
  publisher: string;
  pageCount: number;
  isbn: string;
  tags: string[];
  popularity: number;
  isNew?: boolean;
  isBestseller?: boolean;
  discount?: number;
}

export interface UserBook extends Book {
  purchaseDate: string;
  progress: number;
  lastReadDate: string;
  status: 'reading' | 'not-started' | 'completed' | 'postponed';
  bookmarks: Bookmark[];
  notes: Note[];
}

export interface Bookmark {
  id: string;
  position: number;
  chapter: string;
  date: string;
}

export interface Note {
  id: string;
  text: string;
  position: number;
  chapter: string;
  date: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  text: string;
  date: string;
  likes: number;
  isVerifiedPurchase: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  subscription?: 'basic' | 'premium' | 'vip';
  registrationDate: string;
  totalBooksRead: number;
  totalPagesRead: number;
  achievements: string[];
}

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    coverUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
    description: 'Роман, соединяющий три мира: древний ершалаимский, вечный потусторонний и современную Булгакову Москву. Библейские главы романа исследуют проблему выбора между добром и злом.',
    price: 450,
    rating: 4.8,
    reviewCount: 2847,
    genre: ['Классика', 'Фантастика', 'Философия'],
    language: 'Русский',
    publishYear: 1967,
    publisher: 'АСТ',
    pageCount: 480,
    isbn: '978-5-17-123456-0',
    tags: ['магический реализм', 'философия', 'любовь', 'мистика'],
    popularity: 98,
    isBestseller: true,
  },
  {
    id: '2',
    title: 'Преступление и наказание',
    author: 'Фёдор Достоевский',
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
    description: 'Психологический роман о студенте Родионе Раскольникове, совершившем убийство старухи-процентщицы. Произведение исследует моральные и философские вопросы преступления и наказания.',
    price: 380,
    rating: 4.7,
    reviewCount: 3241,
    genre: ['Классика', 'Психология', 'Драма'],
    language: 'Русский',
    publishYear: 1866,
    publisher: 'Эксмо',
    pageCount: 672,
    isbn: '978-5-04-123456-1',
    tags: ['психология', 'философия', 'драма', 'классика'],
    popularity: 95,
    isBestseller: true,
  },
  {
    id: '3',
    title: 'Война и мир',
    author: 'Лев Толстой',
    coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    description: 'Эпический роман-эпопея о жизни русского общества в период войн против Наполеона. Произведение описывает судьбы нескольких аристократических семей.',
    price: 650,
    rating: 4.9,
    reviewCount: 1876,
    genre: ['Классика', 'Истор��я', 'Эпос'],
    language: 'Русский',
    publishYear: 1869,
    publisher: 'Азбука',
    pageCount: 1408,
    isbn: '978-5-389-12345-2',
    tags: ['история', 'война', 'любовь', 'семья'],
    popularity: 92,
  },
  {
    id: '4',
    title: 'Маленький принц',
    author: 'Антуан де Сент-Экзюпери',
    coverUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop',
    description: 'Философская сказка-притча о маленьком принце, который посещает различные планеты и встречает их обитателей. История о дружбе, любви и поиске смысла жизни.',
    price: 290,
    rating: 4.9,
    reviewCount: 4512,
    genre: ['Сказка', 'Философия', 'Детская'],
    language: 'Русский',
    publishYear: 1943,
    publisher: 'Махаон',
    pageCount: 96,
    isbn: '978-5-389-23456-3',
    tags: ['философия', 'дружба', 'детская', 'сказка'],
    popularity: 99,
    isNew: false,
    isBestseller: true,
  },
  {
    id: '5',
    title: '1984',
    author: 'Джордж Оруэлл',
    coverUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop',
    description: 'Антиутопия о тоталитарном режиме, где государство контролирует каждый аспект жизни граждан. История Уинстона Смита, который пытается сохранить свободу мысли.',
    price: 420,
    rating: 4.7,
    reviewCount: 5234,
    genre: ['Антиутопия', 'Фантастика', 'Политика'],
    language: 'Русский',
    publishYear: 1949,
    publisher: 'АСТ',
    pageCount: 320,
    isbn: '978-5-17-234567-4',
    tags: ['антиутопия', 'политика', 'контроль', 'свобода'],
    popularity: 96,
    isBestseller: true,
  },
  {
    id: '6',
    title: 'Атомные привычки',
    author: 'Джеймс Клир',
    coverUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop',
    description: 'Практическое руководство по формированию хороших привычек и избавлению от плохих. Система небольших изменений, приводящих к значительным результатам.',
    price: 590,
    rating: 4.6,
    reviewCount: 8942,
    genre: ['Саморазвитие', 'Психология', 'Бизнес'],
    language: 'Русский',
    publishYear: 2018,
    publisher: 'МИФ',
    pageCount: 320,
    isbn: '978-5-00146-345-5',
    tags: ['привычки', 'саморазвитие', 'продуктивность'],
    popularity: 97,
    isNew: true,
    isBestseller: true,
  },
  {
    id: '7',
    title: 'Гарри Поттер и философский камень',
    author: 'Дж. К. Роулинг',
    coverUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
    description: 'Первая книга о мальчике-волшебнике Гарри Поттере, который узнаёт о своём магическом происхождении и поступает в школу чародейства и волшебства Хогвартс.',
    price: 520,
    rating: 4.8,
    reviewCount: 15234,
    genre: ['Фэнтези', 'Детская', 'Приключения'],
    language: 'Русский',
    publishYear: 1997,
    publisher: 'Росмэн',
    pageCount: 432,
    isbn: '978-5-353-45678-6',
    tags: ['магия', 'приключения', 'школа', 'дружба'],
    popularity: 99,
    isBestseller: true,
  },
  {
    id: '8',
    title: 'Sapiens. Кратка�� и��тория человечества',
    author: 'Юваль Ной Харари',
    coverUrl: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=600&fit=crop',
    description: 'Исследование истории человечества от появления Homo sapiens до наших дней. Книга рассказывает о когнитивной, аграрной и научной революциях.',
    price: 680,
    rating: 4.7,
    reviewCount: 6789,
    genre: ['История', 'Наука', 'Антропология'],
    language: 'Русский',
    publishYear: 2011,
    publisher: 'Синдбад',
    pageCount: 512,
    isbn: '978-5-905011-567-7',
    tags: ['история', 'наука', 'эволюция', 'общество'],
    popularity: 94,
    isNew: true,
  },
  {
    id: '9',
    title: 'Тонкое искусство пофигизма',
    author: 'Марк Мэнсон',
    coverUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=600&fit=crop',
    description: 'Парадоксальный способ жить счастливо. Автор предлагает перестать пытаться быть позитивным и принять негативный опыт как часть жизни.',
    price: 450,
    rating: 4.5,
    reviewCount: 7234,
    genre: ['Саморазвитие', 'Психология'],
    language: 'Русский',
    publishYear: 2016,
    publisher: 'Альпина',
    pageCount: 192,
    isbn: '978-5-9614-678-8',
    tags: ['психология', 'счастье', 'философия'],
    popularity: 93,
    isNew: true,
  },
  {
    id: '10',
    title: 'Три товарища',
    author: 'Эрих Мария Ремарк',
    coverUrl: 'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff?w=400&h=600&fit=crop',
    description: 'История о трёх фронтовых друзьях в послевоенной Германии. Роман о дружбе, любви и попытке найти своё место в изменившемся мире.',
    price: 420,
    rating: 4.8,
    reviewCount: 4567,
    genre: ['Классика', 'Драма', 'Романтика'],
    language: 'Русский',
    publishYear: 1936,
    publisher: 'АСТ',
    pageCount: 480,
    isbn: '978-5-17-789-9',
    tags: ['дружба', 'любовь', 'война', 'драма'],
    popularity: 91,
  },
];

export const mockUserBooks: UserBook[] = [
  {
    ...mockBooks[0],
    purchaseDate: '2025-12-15',
    progress: 45,
    lastReadDate: '2026-02-14',
    status: 'reading',
    bookmarks: [
      { id: 'b1', position: 120, chapter: 'Глава 12', date: '2026-02-10' },
      { id: 'b2', position: 245, chapter: 'Глава 24', date: '2026-02-13' },
    ],
    notes: [
      { id: 'n1', text: 'Интересная мысль о природе зла', position: 135, chapter: 'Глава 13', date: '2026-02-11' },
    ],
  },
  {
    ...mockBooks[3],
    purchaseDate: '2025-11-20',
    progress: 100,
    lastReadDate: '2025-12-05',
    status: 'completed',
    bookmarks: [],
    notes: [],
  },
  {
    ...mockBooks[5],
    purchaseDate: '2026-01-10',
    progress: 20,
    lastReadDate: '2026-01-25',
    status: 'reading',
    bookmarks: [],
    notes: [],
  },
];

export const mockReviews: Record<string, Review[]> = {
  '1': [
    {
      id: 'r1',
      userId: 'u1',
      userName: 'Анна Петрова',
      rating: 5,
      text: 'Шедевр русской литературы! Перечитываю каждые несколько лет и каждый раз открываю что-то новое. Булгаков гениально соединил несколько временных пластов.',
      date: '2026-02-01',
      likes: 234,
      isVerifiedPurchase: true,
    },
    {
      id: 'r2',
      userId: 'u2',
      userName: 'Дмитрий Соколов',
      rating: 5,
      text: 'Удивительная книга о любви, предательстве и человеческой природе. Рекомендую всем!',
      date: '2026-01-28',
      likes: 156,
      isVerifiedPurchase: true,
    },
    {
      id: 'r3',
      userId: 'u3',
      userName: 'Елена Волкова',
      rating: 4,
      text: 'Сложная, но захватывающая книга. Требует внимательного чтения.',
      date: '2026-01-15',
      likes: 89,
      isVerifiedPurchase: true,
    },
  ],
};

export const mockUser: User = {
  id: 'current-user',
  name: 'Иван Иванов',
  email: 'ivan@example.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  subscription: 'premium',
  registrationDate: '2024-03-15',
  totalBooksRead: 47,
  totalPagesRead: 12450,
  achievements: ['Читатель года', 'Любитель классики', 'Марафонец чтения'],
};

export const genres = [
  'Классика',
  'Современная проза',
  'Фантастика',
  'Фэнтези',
  'Детектив',
  'Триллер',
  'Романтика',
  'Саморазвитие',
  'Биз��ес',
  'Психология',
  'История',
  'Наука',
  'Детская',
  'Поэзия',
  'Философия',
  'Биография',
];

export const languages = ['Русский', 'Английский', 'Немецкий', 'Французский', 'Испанский'];

export const publishers = ['АСТ', 'Эксмо', 'МИФ', 'Азбука', 'Росмэн', 'Альпина', 'Синдбад', 'Махаон'];
