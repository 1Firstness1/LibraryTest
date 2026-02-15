import { Link } from 'react-router';
import { BookOpen, Mail, Phone, Facebook, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 text-white mb-4">
              <BookOpen className="h-6 w-6" />
              <span className="text-xl font-bold">БиблиоТека</span>
            </div>
            <p className="text-sm text-gray-400">
              Современная платформа для безопасного чтения цифровых книг с защитой контента.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Быстрые ссылки</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/catalog" className="hover:text-white transition-colors">
                  Каталог книг
                </Link>
              </li>
              <li>
                <Link to="/my-books" className="hover:text-white transition-colors">
                  Мои книги
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  О нас
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-white transition-colors">
                  Помощь
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Правовая информация</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Условия использования
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Политика конфиденциальности
                </Link>
              </li>
              <li>
                <Link to="/drm" className="hover:text-white transition-colors">
                  Защита контента (DRM)
                </Link>
              </li>
              <li>
                <Link to="/copyright" className="hover:text-white transition-colors">
                  Авторские права
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@biblioteca.ru" className="hover:text-white transition-colors">
                  info@biblioteca.ru
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+78001234567" className="hover:text-white transition-colors">
                  +7 (800) 123-45-67
                </a>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="#" className="hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center text-gray-400">
          <p>© 2026 БиблиоТека. Все права защищены. Контент защищён технологией DRM.</p>
        </div>
      </div>
    </footer>
  );
}
