import { Link } from 'react-router';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { Trash2, Plus, Minus, ShoppingBag, Tag } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const handleApplyPromo = () => {
    if (promoCode === 'WELCOME20') {
      setDiscount(20);
      toast.success('Промокод применён! Скидка 20%');
    } else if (promoCode === 'SALE10') {
      setDiscount(10);
      toast.success('Промокод применён! Скидка 10%');
    } else {
      toast.error('Неверный промокод');
    }
  };

  const discountAmount = (totalPrice * discount) / 100;
  const finalPrice = totalPrice - discountAmount;

  const handleCheckout = () => {
    toast.success('Переход к оплате...');
    // В реальном приложении здесь будет интеграция с платёжной системой
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto text-center p-12">
          <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold mb-2">Корзина пуста</h2>
          <p className="text-gray-600 mb-6">
            Добавьте книги в корзину, чтобы продолжить покупку
          </p>
          <Link to="/catalog">
            <Button size="lg">Перейти в каталог</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Корзина</h1>
          <Button variant="outline" onClick={clearCart}>
            Очистить корзину
          </Button>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          {/* Cart Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <Card key={item.book.id}>
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <Link to={`/book/${item.book.id}`}>
                      <img
                        src={item.book.coverUrl}
                        alt={item.book.title}
                        className="w-24 h-36 object-cover rounded"
                      />
                    </Link>
                    <div className="flex-1">
                      <Link to={`/book/${item.book.id}`}>
                        <h3 className="text-xl font-semibold mb-1 hover:text-blue-600">
                          {item.book.title}
                        </h3>
                      </Link>
                      <p className="text-gray-600 mb-2">{item.book.author}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.book.genre.slice(0, 2).map((g) => (
                          <span
                            key={g}
                            className="text-xs px-2 py-1 bg-gray-100 rounded"
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() =>
                              updateQuantity(item.book.id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-12 text-center font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() =>
                              updateQuantity(item.book.id, item.quantity + 1)
                            }
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-2xl font-bold text-blue-600">
                            {(item.book.price * item.quantity).toFixed(0)} ₽
                          </span>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => removeFromCart(item.book.id)}
                          >
                            <Trash2 className="h-5 w-5 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-6">Итого</h2>

                {/* Promo Code */}
                <div className="mb-6">
                  <Label htmlFor="promo" className="mb-2 flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Промокод
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="promo"
                      placeholder="Введите промокод"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    />
                    <Button onClick={handleApplyPromo} variant="outline">
                      Применить
                    </Button>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">
                    Попробуйте: WELCOME20 или SALE10
                  </p>
                </div>

                <Separator className="my-6" />

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Товары ({items.length})</span>
                    <span className="font-medium">{totalPrice.toFixed(0)} ₽</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Скидка ({discount}%)</span>
                      <span>-{discountAmount.toFixed(0)} ₽</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-xl font-bold">
                    <span>Итого</span>
                    <span className="text-blue-600">{finalPrice.toFixed(0)} ₽</span>
                  </div>
                </div>

                <Button size="lg" className="w-full mb-4" onClick={handleCheckout}>
                  Оформить заказ
                </Button>

                <Link to="/catalog">
                  <Button variant="outline" size="lg" className="w-full">
                    Продолжить покупки
                  </Button>
                </Link>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold mb-2 text-sm">📚 О покупке</h3>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Мгновенный доступ после оплаты</li>
                    <li>• Защищённое чтение в браузере</li>
                    <li>• Синхронизация между устройствами</li>
                    <li>• Безопасная оплата</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
