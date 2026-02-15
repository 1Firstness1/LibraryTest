import { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams } from 'react-router';
import { mockBooks, mockUserBooks } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Slider } from '../components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';
import {
  BookOpen,
  Bookmark,
  Settings,
  ChevronLeft,
  ChevronRight,
  Maximize,
  StickyNote,
  List,
  Search,
  X,
} from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../components/ui/sheet';
import { Textarea } from '../components/ui/textarea';

export function ReaderPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const isPreview = searchParams.get('preview') === 'true';
  const book = mockBooks.find((b) => b.id === id);
  const userBook = mockUserBooks.find((b) => b.id === id);

  // Reader settings
  const [fontSize, setFontSize] = useState(18);
  const [lineHeight, setLineHeight] = useState(1.6);
  const [fontFamily, setFontFamily] = useState('serif');
  const [theme, setTheme] = useState<'light' | 'dark' | 'sepia'>('light');
  const [width, setWidth] = useState(800);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // DRM Protection
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Защита от копирования и выделения
    const preventCopy = (e: Event) => {
      e.preventDefault();
      toast.error('Копирование текста запрещено');
    };

    const preventContextMenu = (e: Event) => {
      e.preventDefault();
      toast.error('Контекстное меню отключено');
    };

    const preventKeyboard = (e: KeyboardEvent) => {
      // Блокировка Ctrl+C, Ctrl+P, PrintScreen и т.д.
      if (
        (e.ctrlKey && (e.key === 'c' || e.key === 'p' || e.key === 's')) ||
        e.key === 'PrintScreen'
      ) {
        e.preventDefault();
        toast.error('Это действие запрещено');
      }
    };

    const element = contentRef.current;
    if (element) {
      element.addEventListener('copy', preventCopy);
      element.addEventListener('contextmenu', preventContextMenu);
      document.addEventListener('keydown', preventKeyboard);
    }

    // Размытие при потере фокуса (защита от скриншотов)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (element) {
          element.style.filter = 'blur(10px)';
        }
      } else {
        if (element) {
          element.style.filter = 'none';
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (element) {
        element.removeEventListener('copy', preventCopy);
        element.removeEventListener('contextmenu', preventContextMenu);
      }
      document.removeEventListener('keydown', preventKeyboard);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Автосохранение прогресса
  useEffect(() => {
    const interval = setInterval(() => {
      // В реальном приложении здесь будет отправка на сервер
      console.log('Автосохранение прогресса:', currentPage);
    }, 30000); // Каждые 30 секунд

    return () => clearInterval(interval);
  }, [currentPage]);

  if (!book) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Книга не найдена</h2>
          <Button onClick={() => window.history.back()}>Назад</Button>
        </div>
      </div>
    );
  }

  const themeStyles = {
    light: { bg: 'bg-white', text: 'text-gray-900' },
    dark: { bg: 'bg-gray-900', text: 'text-gray-100' },
    sepia: { bg: 'bg-[#f4ecd8]', text: 'text-gray-900' },
  };

  const currentTheme = themeStyles[theme];

  // Mock содержимое книги
  const mockContent = `
    ${book.title}
    
    Автор: ${book.author}
    
    ${isPreview ? '[ПРЕДПРОСМОТР - Первые страницы]' : ''}
    
    Глава 1
    
    ${book.description}
    
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    
    Глава 2
    
    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
    
    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
    
    ${isPreview ? '\n\n[КОНЕЦ ПРЕДПРОСМОТРА]\nДля продолжения чтения необходимо приобрести книгу.' : ''}
  `;

  const handleAddBookmark = () => {
    toast.success('Закладка добавлена');
  };

  const handleAddNote = () => {
    toast.success('Заметка сохранена');
  };

  return (
    <div className={`min-h-screen ${currentTheme.bg} ${currentTheme.text}`}>
      {/* Reader Header */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => window.history.back()}>
                <X className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="font-semibold">{book.title}</h1>
                <p className="text-sm text-gray-600">{book.author}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Progress */}
              <span className="text-sm text-gray-600 hidden md:inline">
                Страница {currentPage} из {book.pageCount}
              </span>

              {/* Bookmarks */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Bookmark className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Закладки</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-4">
                    {userBook?.bookmarks.map((bookmark) => (
                      <Button
                        key={bookmark.id}
                        variant="outline"
                        className="w-full justify-start"
                        onClick={() => setCurrentPage(bookmark.position)}
                      >
                        <div className="text-left">
                          <div className="font-medium">{bookmark.chapter}</div>
                          <div className="text-xs text-gray-600">
                            {new Date(bookmark.date).toLocaleDateString('ru-RU')}
                          </div>
                        </div>
                      </Button>
                    ))}
                    <Button onClick={handleAddBookmark} className="w-full">
                      Добавить закладку
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>

              {/* Notes */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <StickyNote className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Заметки</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-4">
                    {userBook?.notes.map((note) => (
                      <div key={note.id} className="p-3 border rounded">
                        <p className="text-sm mb-2">{note.text}</p>
                        <p className="text-xs text-gray-600">{note.chapter}</p>
                      </div>
                    ))}
                    <Textarea placeholder="Новая заметка..." />
                    <Button onClick={handleAddNote} className="w-full">
                      Сохранить заметку
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>

              {/* Settings */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Settings className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Настройки чтения</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-6">
                    {/* Font Size */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Размер шрифта: {fontSize}px
                      </label>
                      <Slider
                        value={[fontSize]}
                        onValueChange={(v) => setFontSize(v[0])}
                        min={12}
                        max={32}
                        step={1}
                      />
                    </div>

                    {/* Line Height */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Межстрочный интервал: {lineHeight}
                      </label>
                      <Slider
                        value={[lineHeight]}
                        onValueChange={(v) => setLineHeight(v[0])}
                        min={1.2}
                        max={2.5}
                        step={0.1}
                      />
                    </div>

                    {/* Font Family */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Шрифт</label>
                      <Select value={fontFamily} onValueChange={setFontFamily}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="serif">Serif</SelectItem>
                          <SelectItem value="sans-serif">Sans-serif</SelectItem>
                          <SelectItem value="monospace">Monospace</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Theme */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Тема</label>
                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          variant={theme === 'light' ? 'default' : 'outline'}
                          onClick={() => setTheme('light')}
                        >
                          Светлая
                        </Button>
                        <Button
                          variant={theme === 'dark' ? 'default' : 'outline'}
                          onClick={() => setTheme('dark')}
                        >
                          Тёмная
                        </Button>
                        <Button
                          variant={theme === 'sepia' ? 'default' : 'outline'}
                          onClick={() => setTheme('sepia')}
                        >
                          Сепия
                        </Button>
                      </div>
                    </div>

                    {/* Width */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Ширина текста: {width}px
                      </label>
                      <Slider
                        value={[width]}
                        onValueChange={(v) => setWidth(v[0])}
                        min={600}
                        max={1200}
                        step={50}
                      />
                    </div>
                  </div>
                </SheetContent>
              </Sheet>

              {/* Fullscreen */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsFullscreen(!isFullscreen)}
              >
                <Maximize className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div
          ref={contentRef}
          className="mx-auto transition-all duration-300"
          style={{
            maxWidth: `${width}px`,
            fontSize: `${fontSize}px`,
            lineHeight: lineHeight,
            fontFamily: fontFamily,
            userSelect: 'none',
            WebkitUserSelect: 'none',
            MozUserSelect: 'none',
            msUserSelect: 'none',
          }}
        >
          {/* Водяной знак с ID пользователя */}
          <div className="fixed inset-0 pointer-events-none opacity-5 text-xs">
            <div className="grid grid-cols-3 gap-32 p-8 transform rotate-[-30deg]">
              {Array.from({ length: 50 }).map((_, i) => (
                <div key={i}>USER-ID-{Math.random().toString(36).substring(7)}</div>
              ))}
            </div>
          </div>

          {/* Защищённый контент */}
          <div className="prose prose-lg max-w-none whitespace-pre-line">
            {mockContent}
          </div>

          {isPreview && (
            <div className="mt-8 p-6 bg-blue-50 rounded-lg text-center">
              <h3 className="text-xl font-semibold mb-2">Конец предпросмотра</h3>
              <p className="text-gray-600 mb-4">
                Чтобы продолжить чтение, приобретите полную версию книги
              </p>
              <Button size="lg" onClick={() => (window.location.href = `/book/${id}`)}>
                Купить книгу ({book.price} ₽)
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/95 backdrop-blur rounded-full px-6 py-3 shadow-lg">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <span className="text-sm font-medium">
          {currentPage} / {book.pageCount}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentPage(Math.min(book.pageCount, currentPage + 1))}
          disabled={currentPage === book.pageCount}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
