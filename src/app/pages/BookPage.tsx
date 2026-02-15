import { useParams, Link } from 'react-router';
import { mockBooks, mockReviews, Review } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import {
  Star,
  ShoppingCart,
  Eye,
  BookOpen,
  Calendar,
  Globe,
  Building2,
  FileText,
  ThumbsUp,
  Share2,
  Heart,
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';
import { BookCard } from '../components/BookCard';
import { useState } from 'react';

export function BookPage() {
  const { id } = useParams();
  const book = mockBooks.find((b) => b.id === id);
  const reviews = mockReviews[id || ''] || [];
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);

  if (!book) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Книга не найдена</h1>
        <Link to="/catalog">
          <Button>Вернуться в каталог</Button>
        </Link>
      </div>
    );
  }

  const relatedBooks = mockBooks
    .filter((b) => b.id !== book.id && b.genre.some((g) => book.genre.includes(g)))
    .slice(0, 4);

  const ratingDistribution = [
    { stars: 5, count: 1234, percentage: 65 },
    { stars: 4, count: 456, percentage: 24 },
    { stars: 3, count: 123, percentage: 7 },
    { stars: 2, count: 34, percentage: 2 },
    { stars: 1, count: 20, percentage: 2 },
  ];

  const handleAddToCart = () => {
    addToCart(book);
    toast.success(`"${book.title}" добавлена в корзину`);
  };

  const handleBuyNow = () => {
    addToCart(book);
    window.location.href = '/cart';
  };

  const handlePreview = () => {
    if (isAuthenticated) {
      window.location.href = `/reader/${book.id}?preview=true`;
    } else {
      toast.error('Войдите в систему для просмотра фрагмента');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Book Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-[300px_1fr] gap-8">
            {/* Cover */}
            <div>
              <div className="relative">
                <img
                  src={book.coverUrl}
                  alt={book.title}
                  className="w-full rounded-lg shadow-lg"
                />
                {book.isNew && (
                  <Badge className="absolute top-4 left-4 bg-green-600">Новинка</Badge>
                )}
                {book.isBestseller && (
                  <Badge className="absolute top-4 right-4 bg-orange-600">Бестселлер</Badge>
                )}
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
                  <p className="text-xl text-gray-600">{book.author}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={isFavorite ? 'text-red-500' : ''}
                >
                  <Heart className={`h-6 w-6 ${isFavorite ? 'fill-current' : ''}`} />
                </Button>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(book.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-2xl font-bold">{book.rating}</span>
                <span className="text-gray-600">({book.reviewCount} отзывов)</span>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-6">
                {book.genre.map((g) => (
                  <Badge key={g} variant="secondary">
                    {g}
                  </Badge>
                ))}
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-4xl font-bold text-blue-600">{book.price} ₽</span>
                {book.discount && (
                  <Badge className="bg-red-600">Скидка {book.discount}%</Badge>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 mb-8">
                <Button size="lg" onClick={handleBuyNow} className="gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Купить сейчас
                </Button>
                <Button size="lg" variant="outline" onClick={handleAddToCart} className="gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  В корзину
                </Button>
                <Button size="lg" variant="outline" onClick={handlePreview} className="gap-2">
                  <Eye className="h-5 w-5" />
                  Предпросмотр
                </Button>
                <Button size="lg" variant="ghost" className="gap-2">
                  <Share2 className="h-5 w-5" />
                  Поделиться
                </Button>
              </div>

              {/* Book Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-gray-600" />
                  <span className="text-gray-600">Страниц:</span>
                  <span className="font-medium">{book.pageCount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-600" />
                  <span className="text-gray-600">Год:</span>
                  <span className="font-medium">{book.publishYear}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-gray-600" />
                  <span className="text-gray-600">Язык:</span>
                  <span className="font-medium">{book.language}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-gray-600" />
                  <span className="text-gray-600">Издательство:</span>
                  <span className="font-medium">{book.publisher}</span>
                </div>
                <div className="flex items-center gap-2 col-span-2">
                  <FileText className="h-4 w-4 text-gray-600" />
                  <span className="text-gray-600">ISBN:</span>
                  <span className="font-medium">{book.isbn}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="description">Описание</TabsTrigger>
            <TabsTrigger value="reviews">Отзывы ({book.reviewCount})</TabsTrigger>
            <TabsTrigger value="details">Детали</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <p className="text-lg leading-relaxed">{book.description}</p>
                <Separator className="my-6" />
                <div>
                  <h3 className="text-xl font-semibold mb-3">Теги</h3>
                  <div className="flex flex-wrap gap-2">
                    {book.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            {/* Rating Summary */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-[200px_1fr] gap-6">
                  <div className="text-center">
                    <div className="text-5xl font-bold mb-2">{book.rating}</div>
                    <div className="flex justify-center mb-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(book.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-gray-600">{book.reviewCount} отзывов</p>
                  </div>
                  <div className="space-y-2">
                    {ratingDistribution.map((dist) => (
                      <div key={dist.stars} className="flex items-center gap-2">
                        <span className="text-sm w-8">{dist.stars} ⭐</span>
                        <Progress value={dist.percentage} className="flex-1" />
                        <span className="text-sm text-gray-600 w-12 text-right">
                          {dist.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews List */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="details" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm text-gray-600 mb-1">Название</dt>
                    <dd className="font-medium">{book.title}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-600 mb-1">Автор</dt>
                    <dd className="font-medium">{book.author}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-600 mb-1">Издательство</dt>
                    <dd className="font-medium">{book.publisher}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-600 mb-1">Год издания</dt>
                    <dd className="font-medium">{book.publishYear}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-600 mb-1">Количество страниц</dt>
                    <dd className="font-medium">{book.pageCount}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-600 mb-1">Язык</dt>
                    <dd className="font-medium">{book.language}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-600 mb-1">ISBN</dt>
                    <dd className="font-medium">{book.isbn}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-600 mb-1">Популярность</dt>
                    <dd className="font-medium">{book.popularity}/100</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-sm text-gray-600 mb-1">Жанры</dt>
                    <dd className="flex flex-wrap gap-2">
                      {book.genre.map((g) => (
                        <Badge key={g} variant="secondary">
                          {g}
                        </Badge>
                      ))}
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold mb-6">Похожие книги</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const [liked, setLiked] = useState(false);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold">{review.userName}</span>
              {review.isVerifiedPurchase && (
                <Badge variant="outline" className="text-xs">
                  Проверенная покупка
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {new Date(review.date).toLocaleDateString('ru-RU')}
              </span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="gap-2"
            onClick={() => setLiked(!liked)}
          >
            <ThumbsUp className={`h-4 w-4 ${liked ? 'fill-current text-blue-600' : ''}`} />
            <span>{review.likes + (liked ? 1 : 0)}</span>
          </Button>
        </div>
        <p className="text-gray-700 leading-relaxed">{review.text}</p>
      </CardContent>
    </Card>
  );
}
