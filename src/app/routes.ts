import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { BookPage } from './pages/BookPage';
import { CartPage } from './pages/CartPage';
import { MyBooksPage } from './pages/MyBooksPage';
import { ProfilePage } from './pages/ProfilePage';
import { ReaderPage } from './pages/ReaderPage';
import { AdminPage } from './pages/AdminPage';
import { LoginPage } from './pages/LoginPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: 'catalog',
        Component: CatalogPage,
      },
      {
        path: 'book/:id',
        Component: BookPage,
      },
      {
        path: 'cart',
        Component: CartPage,
      },
      {
        path: 'my-books',
        Component: MyBooksPage,
      },
      {
        path: 'profile',
        Component: ProfilePage,
      },
      {
        path: 'admin',
        Component: AdminPage,
      },
      {
        path: 'login',
        Component: LoginPage,
      },
    ],
  },
  {
    path: 'reader/:id',
    Component: ReaderPage,
  },
]);