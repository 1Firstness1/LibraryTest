import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { BookCard } from '../components/BookCard';
import { mockBooks, genres, languages, publishers } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Slider } from '../components/ui/slider';
import { Checkbox } from '../components/ui/checkbox';
import { Filter, X, SlidersHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  // Filter state
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [selectedPublisher, setSelectedPublisher] = useState<string>('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('popularity');

  // Filter books
  const filteredBooks = useMemo(() => {
    let result = [...mockBooks];

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.description.toLowerCase().includes(query) ||
          book.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Genre filter
    if (selectedGenres.length > 0) {
      result = result.filter((book) =>
        selectedGenres.some((genre) => book.genre.includes(genre))
      );
    }

    // Language filter
    if (selectedLanguage !== 'all') {
      result = result.filter((book) => book.language === selectedLanguage);
    }

    // Publisher filter
    if (selectedPublisher !== 'all') {
      result = result.filter((book) => book.publisher === selectedPublisher);
    }

    // Price range
    result = result.filter(
      (book) => book.price >= priceRange[0] && book.price <= priceRange[1]
    );

    // Rating filter
    result = result.filter((book) => book.rating >= minRating);

    // Sort
    switch (sortBy) {
      case 'popularity':
        result.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'title':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'year':
        result.sort((a, b) => b.publishYear - a.publishYear);
        break;
    }

    return result;
  }, [searchQuery, selectedGenres, selectedLanguage, selectedPublisher, priceRange, minRating, sortBy]);

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedGenres([]);
    setSelectedLanguage('all');
    setSelectedPublisher('all');
    setPriceRange([0, 1000]);
    setMinRating(0);
  };

  const FiltersContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <Label htmlFor="search">Поиск</Label>
        <Input
          id="search"
          placeholder="Название, автор, тег..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Genres */}
      <div>
        <Label className="mb-3 block">Жанры</Label>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {genres.map((genre) => (
            <div key={genre} className="flex items-center space-x-2">
              <Checkbox
                id={genre}
                checked={selectedGenres.includes(genre)}
                onCheckedChange={() => toggleGenre(genre)}
              />
              <label
                htmlFor={genre}
                className="text-sm cursor-pointer"
              >
                {genre}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Language */}
      <div>
        <Label htmlFor="language">Язык</Label>
        <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
          <SelectTrigger id="language">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все языки</SelectItem>
            {languages.map((lang) => (
              <SelectItem key={lang} value={lang}>
                {lang}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Publisher */}
      <div>
        <Label htmlFor="publisher">Издательство</Label>
        <Select value={selectedPublisher} onValueChange={setSelectedPublisher}>
          <SelectTrigger id="publisher">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все издательства</SelectItem>
            {publishers.map((pub) => (
              <SelectItem key={pub} value={pub}>
                {pub}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div>
        <Label className="mb-3 block">
          Цена: {priceRange[0]} - {priceRange[1]} ₽
        </Label>
        <Slider
          min={0}
          max={1000}
          step={50}
          value={priceRange}
          onValueChange={setPriceRange}
          className="mb-2"
        />
      </div>

      {/* Rating */}
      <div>
        <Label htmlFor="rating">Минимальный рейтинг</Label>
        <Select value={minRating.toString()} onValueChange={(v) => setMinRating(Number(v))}>
          <SelectTrigger id="rating">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">Любой</SelectItem>
            <SelectItem value="3">3+ ⭐</SelectItem>
            <SelectItem value="4">4+ ⭐</SelectItem>
            <SelectItem value="4.5">4.5+ ⭐</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reset */}
      <Button variant="outline" className="w-full" onClick={resetFilters}>
        <X className="h-4 w-4 mr-2" />
        Сбросить фильтры
      </Button>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Каталог книг</h1>
          <p className="text-gray-600">
            Найдено книг: {filteredBooks.length}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="sort" className="whitespace-nowrap">Сортировка:</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger id="sort" className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">По популярности</SelectItem>
                <SelectItem value="rating">По рейтингу</SelectItem>
                <SelectItem value="price-asc">Цена: дешевле</SelectItem>
                <SelectItem value="price-desc">Цена: дороже</SelectItem>
                <SelectItem value="title">По названию</SelectItem>
                <SelectItem value="year">По году издания</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {/* Mobile Filter Button */}
          <Sheet open={showFilters} onOpenChange={setShowFilters}>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                Фильтры
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Фильтры</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FiltersContent />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop Filters */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24 p-6 border rounded-lg bg-white">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Фильтры</h2>
            </div>
            <FiltersContent />
          </div>
        </aside>

        {/* Books Grid */}
        <div className="flex-1">
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600 mb-4">Книги не найдены</p>
              <Button onClick={resetFilters}>Сбросить фильтры</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
