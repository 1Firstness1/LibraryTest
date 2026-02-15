import { Link } from 'react-router';
import { Book } from '../data/mockData';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';

interface BookCardProps {
  book: Book;
  showActions?: boolean;
}

export function BookCard({ book, showActions = true }: BookCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(book);
    toast.success(`"${book.title}" добавлена в корзину`);
  };

  const discountedPrice = book.discount
    ? book.price * (1 - book.discount / 100)
    : book.price;

  return (
    <Link to={`/book/${book.id}`}>
      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
        <CardContent className="p-4">
          <div className="relative mb-4">
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-full h-64 object-cover rounded-md"
            />
            {book.isNew && (
              <Badge className="absolute top-2 left-2 bg-green-600">Новинка</Badge>
            )}
            {book.isBestseller && (
              <Badge className="absolute top-2 right-2 bg-orange-600">Бестселлер</Badge>
            )}
            {book.discount && (
              <Badge className="absolute bottom-2 left-2 bg-red-600">-{book.discount}%</Badge>
            )}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
              <Eye className="h-8 w-8 text-white" />
            </div>
          </div>

          <h3 className="font-semibold text-lg mb-1 line-clamp-2">{book.title}</h3>
          <p className="text-sm text-gray-600 mb-2">{book.author}</p>

          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="ml-1 text-sm font-medium">{book.rating}</span>
            </div>
            <span className="text-sm text-gray-500">({book.reviewCount})</span>
          </div>

          <div className="flex flex-wrap gap-1 mb-3">
            {book.genre.slice(0, 2).map((g) => (
              <Badge key={g} variant="outline" className="text-xs">
                {g}
              </Badge>
            ))}
          </div>

          <div className="flex items-baseline gap-2">
            {book.discount ? (
              <>
                <span className="text-xl font-bold text-blue-600">
                  {discountedPrice.toFixed(0)} ₽
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {book.price} ₽
                </span>
              </>
            ) : (
              <span className="text-xl font-bold text-blue-600">{book.price} ₽</span>
            )}
          </div>
        </CardContent>

        {showActions && (
          <CardFooter className="p-4 pt-0">
            <Button
              className="w-full gap-2"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4" />
              В корзину
            </Button>
          </CardFooter>
        )}
      </Card>
    </Link>
  );
}
