import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { BookCard } from '../components/BookCard';
import { mockBooks } from '../data/mockData';
import { ChevronRight, TrendingUp, Sparkles, Award, Clock } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../components/ui/carousel';

export function HomePage() {
  const newBooks = mockBooks.filter((book) => book.isNew);
  const bestsellers = mockBooks.filter((book) => book.isBestseller);
  const popularBooks = mockBooks.sort((a, b) => b.popularity - a.popularity).slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[500px] bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Откройте мир цифровых книг
            </h1>
            <p className="text-xl mb-8 text-gray-100">
              Тысячи книг в защищённом онлайн-ридере. Читайте где угодно и когда угодно.
            </p>
            <div className="flex gap-4">
              <Link to="/catalog">
                <Button size="lg" variant="secondary" className="gap-2">
                  Перейти в каталог
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Узнать больше
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Большой выбор</h3>
              <p className="text-gray-600">
                Тысячи книг различных жанров от классики до современной литературы
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Защита контента</h3>
              <p className="text-gray-600">
                Технология DRM для безопасного чтения без возможности копирования
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 text-purple-600 mb-4">
                <Sparkles className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Удобный ридер</h3>
              <p className="text-gray-600">
                Настраиваемый интерфейс чтения с закладками и синхронизацией прогресса
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <TrendingUp className="h-8 w-8 text-orange-600" />
                Бестселлеры
              </h2>
              <p className="text-gray-600">Самые популярные книги месяца</p>
            </div>
            <Link to="/catalog?filter=bestsellers">
              <Button variant="outline" className="gap-2">
                Все бестселлеры
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {bestsellers.slice(0, 4).map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* New Releases */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Sparkles className="h-8 w-8 text-green-600" />
                Новинки
              </h2>
              <p className="text-gray-600">Только что добавленные книги</p>
            </div>
            <Link to="/catalog?filter=new">
              <Button variant="outline" className="gap-2">
                Все новинки
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <Carousel className="w-full">
            <CarouselContent>
              {newBooks.map((book) => (
                <CarouselItem key={book.id} className="md:basis-1/2 lg:basis-1/4">
                  <BookCard book={book} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Popular Books */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Clock className="h-8 w-8 text-blue-600" />
                Популярное сейчас
              </h2>
              <p className="text-gray-600">Книги, которые читают прямо сейчас</p>
            </div>
            <Link to="/catalog?sort=popularity">
              <Button variant="outline" className="gap-2">
                Смотреть всё
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Genre Collections */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Жанры и коллекции</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Классика', 'Фантастика', 'Детектив', 'Саморазвитие', 'Психология', 'Бизнес', 'История', 'Романтика'].map((genre) => (
              <Link key={genre} to={`/catalog?genre=${encodeURIComponent(genre)}`}>
                <div className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-center cursor-pointer">
                  <h3 className="font-semibold text-lg">{genre}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Специальное предложение!</h2>
          <p className="text-xl mb-8">
            Первая покупка со скидкой 20% по промокоду <strong>WELCOME20</strong>
          </p>
          <Link to="/catalog">
            <Button size="lg" variant="secondary">
              Выбрать книгу
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
