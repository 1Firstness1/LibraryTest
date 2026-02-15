import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Separator } from '../components/ui/separator';
import { Progress } from '../components/ui/progress';
import { useAuth } from '../contexts/AuthContext';
import {
  User,
  Mail,
  Lock,
  Bell,
  CreditCard,
  Award,
  BookOpen,
  TrendingUp,
  Calendar,
  Settings,
} from 'lucide-react';
import { toast } from 'sonner';
import { mockUser } from '../data/mockData';

export function ProfilePage() {
  const { user } = useAuth();
  const [name, setName] = useState(mockUser.name);
  const [email, setEmail] = useState(mockUser.email);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const handleSaveProfile = () => {
    toast.success('Профиль обновлён');
  };

  const handleChangePassword = () => {
    toast.success('Пароль изменён');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Личный кабинет</h1>

        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          {/* Profile Card */}
          <div>
            <Card>
              <CardContent className="p-6 text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src={mockUser.avatar} />
                  <AvatarFallback>{mockUser.name[0]}</AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold mb-1">{mockUser.name}</h2>
                <p className="text-gray-600 mb-4">{mockUser.email}</p>
                {mockUser.subscription && (
                  <Badge className="mb-4">
                    {mockUser.subscription === 'premium' && '👑 Premium'}
                    {mockUser.subscription === 'vip' && '💎 VIP'}
                    {mockUser.subscription === 'basic' && 'Basic'}
                  </Badge>
                )}
                <Separator className="my-4" />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Дата регистрации:</span>
                    <span className="font-medium">
                      {new Date(mockUser.registrationDate).toLocaleDateString('ru-RU')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Книг прочитано:</span>
                    <span className="font-medium">{mockUser.totalBooksRead}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Страниц прочитано:</span>
                    <span className="font-medium">{mockUser.totalPagesRead}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Достижения
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockUser.achievements.map((achievement) => (
                    <div key={achievement} className="flex items-center gap-2">
                      <span className="text-xl">🏆</span>
                      <span className="text-sm">{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <div>
            <Tabs defaultValue="profile" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="profile">Профиль</TabsTrigger>
                <TabsTrigger value="security">Безопасность</TabsTrigger>
                <TabsTrigger value="subscription">Подписка</TabsTrigger>
                <TabsTrigger value="notifications">Уведомления</TabsTrigger>
                <TabsTrigger value="stats">Статистика</TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Личные данные
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="name">Имя</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio">О себе</Label>
                      <Textarea
                        id="bio"
                        placeholder="Расскажите о себе..."
                        rows={4}
                      />
                    </div>
                    <Button onClick={handleSaveProfile}>Сохранить изменения</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="h-5 w-5" />
                      Безопасность
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-4">Смена пароля</h3>
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor="current-password">Текущий пароль</Label>
                          <Input id="current-password" type="password" />
                        </div>
                        <div>
                          <Label htmlFor="new-password">Новый пароль</Label>
                          <Input id="new-password" type="password" />
                        </div>
                        <div>
                          <Label htmlFor="confirm-password">Подтвердите пароль</Label>
                          <Input id="confirm-password" type="password" />
                        </div>
                        <Button onClick={handleChangePassword}>Изменить пароль</Button>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-semibold mb-4">Двухфакторная аутентификация</h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">
                            Защитите свой аккаунт дополнительным уровнем безопасности
                          </p>
                        </div>
                        <Switch
                          checked={twoFactorEnabled}
                          onCheckedChange={setTwoFactorEnabled}
                        />
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-semibold mb-4">Активные сессии</h3>
                      <div className="space-y-3">
                        <div className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">Текущая сессия</p>
                              <p className="text-sm text-gray-600">
                                Chrome на Windows • Москва, Россия
                              </p>
                            </div>
                            <Badge>Активна</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Subscription Tab */}
              <TabsContent value="subscription">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Подписка и платежи
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-4">Текущий план</h3>
                      <div className="p-6 border-2 border-blue-600 rounded-lg bg-blue-50">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="text-xl font-bold">Premium</h4>
                            <p className="text-gray-600">Активна до 15.03.2026</p>
                          </div>
                          <span className="text-2xl">👑</span>
                        </div>
                        <ul className="space-y-2 text-sm mb-4">
                          <li>✓ Неограниченный доступ к книгам</li>
                          <li>✓ Синхронизация между устройствами</li>
                          <li>✓ Персональные рекомендации</li>
                          <li>✓ Приоритетная поддержка</li>
                        </ul>
                        <Button variant="outline" className="w-full">
                          Управление подпиской
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-semibold mb-4">История покупок</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-3 border rounded">
                          <div>
                            <p className="font-medium">Мастер и Маргарита</p>
                            <p className="text-sm text-gray-600">15.12.2025</p>
                          </div>
                          <span className="font-medium">450 ₽</span>
                        </div>
                        <div className="flex justify-between items-center p-3 border rounded">
                          <div>
                            <p className="font-medium">Маленький принц</p>
                            <p className="text-sm text-gray-600">20.11.2025</p>
                          </div>
                          <span className="font-medium">290 ₽</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notifications Tab */}
              <TabsContent value="notifications">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Уведомления
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Email уведомления</p>
                        <p className="text-sm text-gray-600">
                          Получать уведомления на почту
                        </p>
                      </div>
                      <Switch
                        checked={notificationsEnabled}
                        onCheckedChange={setNotificationsEnabled}
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Новинки</p>
                        <p className="text-sm text-gray-600">
                          Уведомления о новых книгах
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Акции и скидки</p>
                        <p className="text-sm text-gray-600">
                          Специальные предложения
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Рекомендации</p>
                        <p className="text-sm text-gray-600">
                          Персональные рекомендации книг
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Stats Tab */}
              <TabsContent value="stats">
                <div className="space-y-6">
                  {/* Reading Stats */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Статистика чтения
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center p-4 bg-blue-50 rounded-lg">
                          <BookOpen className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                          <div className="text-2xl font-bold">{mockUser.totalBooksRead}</div>
                          <div className="text-sm text-gray-600">Книг прочитано</div>
                        </div>
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <Calendar className="h-8 w-8 mx-auto mb-2 text-green-600" />
                          <div className="text-2xl font-bold">156</div>
                          <div className="text-sm text-gray-600">Дней подряд</div>
                        </div>
                        <div className="text-center p-4 bg-purple-50 rounded-lg">
                          <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                          <div className="text-2xl font-bold">{mockUser.totalPagesRead}</div>
                          <div className="text-sm text-gray-600">Страниц</div>
                        </div>
                        <div className="text-center p-4 bg-orange-50 rounded-lg">
                          <Award className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                          <div className="text-2xl font-bold">
                            {mockUser.achievements.length}
                          </div>
                          <div className="text-sm text-gray-600">Достижений</div>
                        </div>
                      </div>

                      <Separator className="my-6" />

                      <div>
                        <h3 className="font-semibold mb-4">Любимые жанры</h3>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Классика</span>
                              <span>45%</span>
                            </div>
                            <Progress value={45} />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Фантастика</span>
                              <span>30%</span>
                            </div>
                            <Progress value={30} />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Саморазвитие</span>
                              <span>25%</span>
                            </div>
                            <Progress value={25} />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Monthly Goal */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Цель на месяц</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Прочитано книг: 3 из 5</span>
                          <span>60%</span>
                        </div>
                        <Progress value={60} />
                      </div>
                      <p className="text-sm text-gray-600">
                        Осталось 2 книги до достижения цели!
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
