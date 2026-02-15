import { Link } from 'react-router';
import { mockUserBooks } from '../data/mockData';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { BookOpen, Clock, CheckCircle, Pause } from 'lucide-react';

export function MyBooksPage() {
  const readingBooks = mockUserBooks.filter((book) => book.status === 'reading');
  const completedBooks = mockUserBooks.filter((book) => book.status === 'completed');
  const notStartedBooks = mockUserBooks.filter((book) => book.status === 'not-started');
  const postponedBooks = mockUserBooks.filter((book) => book.status === 'postponed');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'reading':
        return <Badge className="bg-blue-600">Читаю</Badge>;
      case 'completed':
        return <Badge className="bg-green-600">Завершено</Badge>;
      case 'not-started':
        return <Badge variant="outline">Не начато</Badge>;
      case 'postponed':
        return <Badge variant="secondary">Отложено</Badge>;
      default:
        return null;
    }
  };

  const BookCard = ({ book }: { book: typeof mockUserBooks[0] }) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex gap-6">
          <Link to={`/book/${book.id}`}>
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-32 h-48 object-cover rounded"
            />
          </Link>
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <Link to={`/book/${book.id}`}>
                  <h3 className="text-xl font-semibold mb-1 hover:text-blue-600">
                    {book.title}
                  </h3>
                </Link>
                <p className="text-gray-600">{book.author}</p>
              </div>
              {getStatusBadge(book.status)}
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Прогресс чтения</span>
                <span className="font-medium">{book.progress}%</span>
              </div>
              <Progress value={book.progress} />
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div>
                <span className="text-gray-600">Куплено:</span>
                <p className="font-medium">
                  {new Date(book.purchaseDate).toLocaleDateString('ru-RU')}
                </p>
              </div>
              <div>
                <span className="text-gray-600">Последнее чтение:</span>
                <p className="font-medium">
                  {new Date(book.lastReadDate).toLocaleDateString('ru-RU')}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <Link to={`/reader/${book.id}`} className="flex-1">
                <Button className="w-full gap-2">
                  <BookOpen className="h-4 w-4" />
                  {book.progress > 0 ? 'Продолжить чтение' : 'Начать читать'}
                </Button>
              </Link>
              <Link to={`/book/${book.id}`}>
                <Button variant="outline">Подробнее</Button>
              </Link>
            </div>

            {book.bookmarks.length > 0 && (
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-600">
                  📑 Закладок: {book.bookmarks.length} | 📝 Заметок: {book.notes.length}
                </p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Моя библиотека</h1>
          <p className="text-gray-600">Всего книг: {mockUserBooks.length}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <BookOpen className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <div className="text-3xl font-bold mb-1">{readingBooks.length}</div>
              <div className="text-sm text-gray-600">Читаю</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <div className="text-3xl font-bold mb-1">{completedBooks.length}</div>
              <div className="text-sm text-gray-600">Завершено</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 mx-auto mb-2 text-gray-600" />
              <div className="text-3xl font-bold mb-1">{notStartedBooks.length}</div>
              <div className="text-sm text-gray-600">Не начато</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Pause className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <div className="text-3xl font-bold mb-1">{postponedBooks.length}</div>
              <div className="text-sm text-gray-600">Отложено</div>
            </CardContent>
          </Card>
        </div>

        {/* Books Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">Все ({mockUserBooks.length})</TabsTrigger>
            <TabsTrigger value="reading">Читаю ({readingBooks.length})</TabsTrigger>
            <TabsTrigger value="completed">Завершено ({completedBooks.length})</TabsTrigger>
            <TabsTrigger value="not-started">Не начато ({notStartedBooks.length})</TabsTrigger>
            <TabsTrigger value="postponed">Отложено ({postponedBooks.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="space-y-4">
              {mockUserBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reading" className="mt-6">
            <div className="space-y-4">
              {readingBooks.length > 0 ? (
                readingBooks.map((book) => <BookCard key={book.id} book={book} />)
              ) : (
                <Card className="p-12 text-center">
                  <p className="text-gray-600">Нет книг в процессе чтения</p>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="mt-6">
            <div className="space-y-4">
              {completedBooks.length > 0 ? (
                completedBooks.map((book) => <BookCard key={book.id} book={book} />)
              ) : (
                <Card className="p-12 text-center">
                  <p className="text-gray-600">Нет завершённых книг</p>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="not-started" className="mt-6">
            <div className="space-y-4">
              {notStartedBooks.length > 0 ? (
                notStartedBooks.map((book) => <BookCard key={book.id} book={book} />)
              ) : (
                <Card className="p-12 text-center">
                  <p className="text-gray-600">Нет не начатых книг</p>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="postponed" className="mt-6">
            <div className="space-y-4">
              {postponedBooks.length > 0 ? (
                postponedBooks.map((book) => <BookCard key={book.id} book={book} />)
              ) : (
                <Card className="p-12 text-center">
                  <p className="text-gray-600">Нет отложенных книг</p>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
