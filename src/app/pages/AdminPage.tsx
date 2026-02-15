import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  MessageSquare,
  Tag,
  TrendingUp,
  DollarSign,
  Eye,
  Edit,
  Trash2,
  Plus,
  Ban,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { mockBooks, mockReviews } from '../data/mockData';
import { toast } from 'sonner';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export function AdminPage() {
  const [selectedBook, setSelectedBook] = useState<string | null>(null);

  // Mock analytics data
  const salesData = [
    { month: 'Янв', sales: 4200, revenue: 185000 },
    { month: 'Фев', sales: 3800, revenue: 165000 },
    { month: 'Мар', sales: 5100, revenue: 225000 },
    { month: 'Апр', sales: 4600, revenue: 195000 },
    { month: 'Май', sales: 5800, revenue: 245000 },
    { month: 'Июн', sales: 6200, revenue: 275000 },
  ];

  const genreData = [
    { name: 'Классика', value: 35 },
    { name: 'Фантастика', value: 25 },
    { name: 'Детектив', value: 15 },
    { name: 'Саморазвитие', value: 15 },
    { name: 'Другое', value: 10 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  const mockUsers = [
    { id: '1', name: 'Иван Иванов', email: 'ivan@example.com', books: 12, status: 'active' },
    { id: '2', name: 'Анна Петрова', email: 'anna@example.com', books: 8, status: 'active' },
    { id: '3', name: 'Петр Сидоров', email: 'petr@example.com', books: 5, status: 'blocked' },
  ];

  const allReviews = Object.values(mockReviews).flat();

  const handleDeleteBook = (id: string) => {
    toast.success('Книга удалена');
  };

  const handleBlockUser = (id: string) => {
    toast.success('Пользователь заблокирован');
  };

  const handleApproveReview = (id: string) => {
    toast.success('Отзыв одобрен');
  };

  const handleRejectReview = (id: string) => {
    toast.success('Отзыв отклонён');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Админ-панель</h1>
            <p className="text-gray-600">Управление платформой БиблиоТека</p>
          </div>
        </div>

        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              Дашборд
            </TabsTrigger>
            <TabsTrigger value="books">
              <BookOpen className="h-4 w-4 mr-2" />
              Книги
            </TabsTrigger>
            <TabsTrigger value="users">
              <Users className="h-4 w-4 mr-2" />
              Пользователи
            </TabsTrigger>
            <TabsTrigger value="reviews">
              <MessageSquare className="h-4 w-4 mr-2" />
              Отзывы
            </TabsTrigger>
            <TabsTrigger value="promos">
              <Tag className="h-4 w-4 mr-2" />
              Промокоды
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <TrendingUp className="h-4 w-4 mr-2" />
              Аналитика
            </TabsTrigger>
          </TabsList>

          {/* Dashboard */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Всего книг</p>
                      <p className="text-3xl font-bold">{mockBooks.length}</p>
                    </div>
                    <BookOpen className="h-10 w-10 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Пользователей</p>
                      <p className="text-3xl font-bold">1,234</p>
                    </div>
                    <Users className="h-10 w-10 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Продаж (месяц)</p>
                      <p className="text-3xl font-bold">6,200</p>
                    </div>
                    <TrendingUp className="h-10 w-10 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Доход (месяц)</p>
                      <p className="text-3xl font-bold">275K ₽</p>
                    </div>
                    <DollarSign className="h-10 w-10 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Продажи по месяцам</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="sales" stroke="#8884d8" name="Продажи" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Распределение по жанрам</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={genreData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {genreData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Последняя активность</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 border rounded">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <div className="flex-1">
                      <p className="font-medium">Новая покупка</p>
                      <p className="text-sm text-gray-600">
                        Пользователь Иван купил "Мастер и Маргарита"
                      </p>
                    </div>
                    <span className="text-sm text-gray-600">5 мин назад</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 border rounded">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <div className="flex-1">
                      <p className="font-medium">Новый отзыв</p>
                      <p className="text-sm text-gray-600">
                        Анна оставила отзыв на "Атомные привычки"
                      </p>
                    </div>
                    <span className="text-sm text-gray-600">15 мин назад</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 border rounded">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <div className="flex-1">
                      <p className="font-medium">Новая регистрация</p>
                      <p className="text-sm text-gray-600">
                        Новый пользователь зарегистрировался
                      </p>
                    </div>
                    <span className="text-sm text-gray-600">1 час назад</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Books Management */}
          <TabsContent value="books" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Управление книгами</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Добавить книгу
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Добавление новой книги</DialogTitle>
                    <DialogDescription>
                      Заполните информацию о книге для добавления в каталог
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="title">Название</Label>
                        <Input id="title" placeholder="Название книги" />
                      </div>
                      <div>
                        <Label htmlFor="author">Автор</Label>
                        <Input id="author" placeholder="Автор" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="description">Описание</Label>
                      <Textarea
                        id="description"
                        placeholder="Описание книги"
                        rows={4}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="price">Цена</Label>
                        <Input id="price" type="number" placeholder="0" />
                      </div>
                      <div>
                        <Label htmlFor="pages">Страниц</Label>
                        <Input id="pages" type="number" placeholder="0" />
                      </div>
                      <div>
                        <Label htmlFor="year">Год</Label>
                        <Input id="year" type="number" placeholder="2024" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="cover">URL обложки</Label>
                      <Input id="cover" placeholder="https://..." />
                    </div>
                    <div>
                      <Label htmlFor="file">Файл книги (защищённый)</Label>
                      <Input id="file" type="file" accept=".pdf,.epub" />
                    </div>
                    <Button className="w-full">Добавить книгу</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Обложка</TableHead>
                      <TableHead>Название</TableHead>
                      <TableHead>Автор</TableHead>
                      <TableHead>Цена</TableHead>
                      <TableHead>Рейтинг</TableHead>
                      <TableHead>Продаж</TableHead>
                      <TableHead>Действия</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockBooks.slice(0, 10).map((book) => (
                      <TableRow key={book.id}>
                        <TableCell>
                          <img
                            src={book.coverUrl}
                            alt={book.title}
                            className="w-12 h-16 object-cover rounded"
                          />
                        </TableCell>
                        <TableCell className="font-medium">{book.title}</TableCell>
                        <TableCell>{book.author}</TableCell>
                        <TableCell>{book.price} ₽</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <span>{book.rating}</span>
                            <span className="text-yellow-500">★</span>
                          </div>
                        </TableCell>
                        <TableCell>{book.popularity * 10}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteBook(book.id)}
                            >
                              <Trash2 className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Management */}
          <TabsContent value="users" className="space-y-6">
            <h2 className="text-2xl font-bold">Управление пользователями</h2>
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Имя</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Книг куплено</TableHead>
                      <TableHead>Статус</TableHead>
                      <TableHead>Действия</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.books}</TableCell>
                        <TableCell>
                          {user.status === 'active' ? (
                            <Badge className="bg-green-600">Активен</Badge>
                          ) : (
                            <Badge variant="destructive">Заблокирован</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleBlockUser(user.id)}
                            >
                              <Ban className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Moderation */}
          <TabsContent value="reviews" className="space-y-6">
            <h2 className="text-2xl font-bold">Модерация отзывов</h2>
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {allReviews.slice(0, 5).map((review) => (
                    <div key={review.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">{review.userName}</p>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <span
                                key={i}
                                className={i < review.rating ? 'text-yellow-500' : 'text-gray-300'}
                              >
                                ★
                              </span>
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-600">
                          {new Date(review.date).toLocaleDateString('ru-RU')}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-4">{review.text}</p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-2"
                          onClick={() => handleApproveReview(review.id)}
                        >
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          Одобрить
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-2"
                          onClick={() => handleRejectReview(review.id)}
                        >
                          <XCircle className="h-4 w-4 text-red-600" />
                          Отклонить
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Promo Codes */}
          <TabsContent value="promos" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Промокоды</h2>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Создать промокод
              </Button>
            </div>
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Код</TableHead>
                      <TableHead>Скидка</TableHead>
                      <TableHead>Использований</TableHead>
                      <TableHead>Срок действия</TableHead>
                      <TableHead>Статус</TableHead>
                      <TableHead>Действия</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-mono font-bold">WELCOME20</TableCell>
                      <TableCell>20%</TableCell>
                      <TableCell>234 / ∞</TableCell>
                      <TableCell>31.12.2026</TableCell>
                      <TableCell>
                        <Badge className="bg-green-600">Активен</Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-mono font-bold">SALE10</TableCell>
                      <TableCell>10%</TableCell>
                      <TableCell>89 / 100</TableCell>
                      <TableCell>15.03.2026</TableCell>
                      <TableCell>
                        <Badge className="bg-green-600">Активен</Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold">Аналитика и отчёты</h2>
            
            <Card>
              <CardHeader>
                <CardTitle>Доходы по месяцам</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="revenue" fill="#8884d8" name="Доход (₽)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Средний чек</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold">443 ₽</p>
                  <p className="text-sm text-gray-600 mt-2">+12% к прошлому месяцу</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Конверсия</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold">3.2%</p>
                  <p className="text-sm text-gray-600 mt-2">+0.5% к прошлому месяцу</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Повторные покупки</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold">42%</p>
                  <p className="text-sm text-gray-600 mt-2">+8% к прошлому месяцу</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
