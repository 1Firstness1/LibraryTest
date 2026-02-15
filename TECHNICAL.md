# Техническая документация БиблиоТека

## Архитектура защиты контента (DRM)

### Клиентская защита

#### 1. Базовая защита от копирования
```typescript
// Отключение выделения текста
userSelect: 'none'
WebkitUserSelect: 'none'

// Блокировка контекстного меню
element.addEventListener('contextmenu', (e) => e.preventDefault())

// Блокировка горячих клавиш
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && ['c', 'p', 's'].includes(e.key)) {
    e.preventDefault()
  }
})
```

#### 2. Защита от скриншотов
- Автоматическое размытие при потере фокуса окна
- Водяные знаки с уникальным ID пользователя (opacity: 0.05)
- Динамическая разметка текста для трассировки

#### 3. Водяные знаки
```typescript
// Генерация уникального ID для каждого пользователя
const watermarkId = `USER-ID-${userId}-${timestamp}`
// Размещение водяных знаков по всей странице
```

### Серверная защита (требует реализации backend)

#### 1. Потоковая подача контента
```python
# FastAPI endpoint для чтения
@app.get("/api/books/{book_id}/content")
async def stream_book_content(
    book_id: str,
    token: str,
    user: User = Depends(get_current_user)
):
    # Проверка токена доступа
    verify_access_token(token, book_id, user)
    
    # Декриптирование контента
    encrypted_content = get_encrypted_book(book_id)
    
    # Потоковая отдача по частям
    return StreamingResponse(
        decrypt_and_stream(encrypted_content),
        media_type="text/plain"
    )
```

#### 2. Временные токены
- Генерация токена на 24 часа
- Привязка к IP и User-Agent
- Обновление каждые 4 часа чтения

#### 3. Мониторинг подозрительной активности
- Множественные попытки копирования
- Необычные паттерны чтения
- Попытки обхода защиты

## База данных

### Основные таблицы

```sql
-- Пользователи
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    avatar_url TEXT,
    subscription_type VARCHAR(50),
    registration_date TIMESTAMP DEFAULT NOW(),
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Книги
CREATE TABLE books (
    id UUID PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    author VARCHAR(255) NOT NULL,
    description TEXT,
    cover_url TEXT,
    encrypted_content_path TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    publisher VARCHAR(255),
    publish_year INTEGER,
    page_count INTEGER,
    isbn VARCHAR(20),
    language VARCHAR(50),
    rating DECIMAL(3, 2) DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    popularity INTEGER DEFAULT 0,
    is_new BOOLEAN DEFAULT FALSE,
    is_bestseller BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Жанры
CREATE TABLE genres (
    id UUID PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

-- Связь книг и жанров
CREATE TABLE book_genres (
    book_id UUID REFERENCES books(id) ON DELETE CASCADE,
    genre_id UUID REFERENCES genres(id) ON DELETE CASCADE,
    PRIMARY KEY (book_id, genre_id)
);

-- Покупки
CREATE TABLE purchases (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    book_id UUID REFERENCES books(id) ON DELETE CASCADE,
    price DECIMAL(10, 2) NOT NULL,
    purchase_date TIMESTAMP DEFAULT NOW(),
    promo_code VARCHAR(50),
    discount_amount DECIMAL(10, 2) DEFAULT 0,
    UNIQUE(user_id, book_id)
);

-- Прогресс чтения
CREATE TABLE reading_progress (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    book_id UUID REFERENCES books(id) ON DELETE CASCADE,
    progress DECIMAL(5, 2) DEFAULT 0, -- Процент прочитанного
    current_position INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'not-started', -- reading, completed, postponed
    last_read_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, book_id)
);

-- Закладки
CREATE TABLE bookmarks (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    book_id UUID REFERENCES books(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    chapter VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Заметки
CREATE TABLE notes (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    book_id UUID REFERENCES books(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    position INTEGER NOT NULL,
    chapter VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Отзывы
CREATE TABLE reviews (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    book_id UUID REFERENCES books(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    text TEXT NOT NULL,
    is_verified_purchase BOOLEAN DEFAULT FALSE,
    is_approved BOOLEAN DEFAULT FALSE,
    likes INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, book_id)
);

-- Лайки отзывов
CREATE TABLE review_likes (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    review_id UUID REFERENCES reviews(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (user_id, review_id)
);

-- Промокоды
CREATE TABLE promo_codes (
    id UUID PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    discount_percent INTEGER NOT NULL CHECK (discount_percent > 0 AND discount_percent <= 100),
    max_uses INTEGER,
    current_uses INTEGER DEFAULT 0,
    valid_from TIMESTAMP DEFAULT NOW(),
    valid_until TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Использование промокодов
CREATE TABLE promo_code_uses (
    id UUID PRIMARY KEY,
    promo_code_id UUID REFERENCES promo_codes(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    purchase_id UUID REFERENCES purchases(id) ON DELETE CASCADE,
    used_at TIMESTAMP DEFAULT NOW()
);

-- Сессии чтения (для DRM)
CREATE TABLE reading_sessions (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    book_id UUID REFERENCES books(id) ON DELETE CASCADE,
    access_token VARCHAR(500) NOT NULL,
    ip_address INET,
    user_agent TEXT,
    started_at TIMESTAMP DEFAULT NOW(),
    expires_at TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT TRUE
);

-- Логи подозрительной активности
CREATE TABLE security_logs (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    book_id UUID REFERENCES books(id),
    action_type VARCHAR(100) NOT NULL,
    description TEXT,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Индексы для оптимизации
CREATE INDEX idx_books_title ON books(title);
CREATE INDEX idx_books_author ON books(author);
CREATE INDEX idx_books_rating ON books(rating DESC);
CREATE INDEX idx_purchases_user ON purchases(user_id);
CREATE INDEX idx_reviews_book ON reviews(book_id);
CREATE INDEX idx_reading_progress_user_book ON reading_progress(user_id, book_id);
```

## API Endpoints (FastAPI)

### Аутентификация
```python
POST /api/auth/register - Регистрация
POST /api/auth/login - Вход
POST /api/auth/logout - Выход
POST /api/auth/refresh - Обновление токена
POST /api/auth/2fa/enable - Включение 2FA
POST /api/auth/2fa/verify - Верификация 2FA
```

### Книги
```python
GET /api/books - Список книг (с фильтрами и пагинацией)
GET /api/books/{id} - Детали книги
GET /api/books/{id}/preview - Предпросмотр фрагмента
GET /api/books/search - Поиск книг
GET /api/books/recommendations - Рекомендации
```

### Покупки
```python
POST /api/purchases - Создание покупки
GET /api/purchases/my - Мои покупки
POST /api/purchases/verify-promo - Проверка промокода
```

### Чтение
```python
GET /api/reader/{book_id}/content - Получение контента (защищённое)
POST /api/reader/{book_id}/token - Генерация токена доступа
GET /api/reader/{book_id}/progress - Текущий прогресс
PUT /api/reader/{book_id}/progress - Обновление прогресса
```

### Закладки и заметки
```python
GET /api/bookmarks/{book_id} - Список закладок
POST /api/bookmarks - Добавить закладку
DELETE /api/bookmarks/{id} - Удалить закладку

GET /api/notes/{book_id} - Список заметок
POST /api/notes - Добавить заметку
PUT /api/notes/{id} - Редактировать заметку
DELETE /api/notes/{id} - Удалить заметку
```

### Отзывы
```python
GET /api/reviews/{book_id} - Отзывы книги
POST /api/reviews - Создать отзыв
PUT /api/reviews/{id} - Редактировать отзыв
DELETE /api/reviews/{id} - Удалить отзыв
POST /api/reviews/{id}/like - Лайкнуть отзыв
```

### Админ-панель
```python
# Управление книгами
POST /api/admin/books - Добавить книгу
PUT /api/admin/books/{id} - Редактировать книгу
DELETE /api/admin/books/{id} - Удалить книгу
POST /api/admin/books/{id}/upload - Загрузить контент

# Управление пользователями
GET /api/admin/users - Список пользователей
PUT /api/admin/users/{id}/block - Заблокировать пользователя
PUT /api/admin/users/{id}/unblock - Разблокировать пользователя

# Модерация
GET /api/admin/reviews/pending - Отзывы на модерацию
PUT /api/admin/reviews/{id}/approve - Одобрить отзыв
PUT /api/admin/reviews/{id}/reject - Отклонить отзыв

# Промокоды
POST /api/admin/promo-codes - Создать промокод
PUT /api/admin/promo-codes/{id} - Редактировать промокод
DELETE /api/admin/promo-codes/{id} - Удалить промокод

# Аналитика
GET /api/admin/analytics/sales - Статистика продаж
GET /api/admin/analytics/users - Статистика пользователей
GET /api/admin/analytics/books - Статистика книг
```

## Шифрование контента

### Алгоритм шифрования
```python
from cryptography.fernet import Fernet
import base64

class BookEncryption:
    def __init__(self, master_key: bytes):
        self.master_key = master_key
        self.fernet = Fernet(master_key)
    
    def encrypt_book(self, content: bytes, book_id: str) -> bytes:
        """Шифрование содержимого книги"""
        # Генерация уникального ключа для книги
        book_key = self._generate_book_key(book_id)
        
        # Шифрование
        encrypted = self.fernet.encrypt(content)
        
        return encrypted
    
    def decrypt_chunk(self, encrypted_chunk: bytes, book_id: str) -> bytes:
        """Расшифровка части книги"""
        decrypted = self.fernet.decrypt(encrypted_chunk)
        return decrypted
    
    def _generate_book_key(self, book_id: str) -> bytes:
        """Генерация уникального ключа на основе ID книги"""
        return base64.urlsafe_b64encode(
            hashlib.sha256(f"{self.master_key}{book_id}".encode()).digest()
        )
```

## Мониторинг и логирование

### Логирование действий пользователя
```python
from enum import Enum

class SecurityEventType(Enum):
    COPY_ATTEMPT = "copy_attempt"
    SCREENSHOT_ATTEMPT = "screenshot_attempt"
    DEVTOOLS_OPENED = "devtools_opened"
    SUSPICIOUS_READING_PATTERN = "suspicious_reading_pattern"
    TOKEN_REUSE = "token_reuse"
    CONCURRENT_SESSIONS = "concurrent_sessions"

async def log_security_event(
    db: Session,
    user_id: str,
    book_id: str,
    event_type: SecurityEventType,
    details: dict
):
    """Логирование события безопасности"""
    log = SecurityLog(
        user_id=user_id,
        book_id=book_id,
        action_type=event_type.value,
        description=json.dumps(details),
        ip_address=request.client.host,
        user_agent=request.headers.get("user-agent")
    )
    db.add(log)
    await db.commit()
    
    # Проверка на превышение порога подозрительной активности
    if await check_suspicious_threshold(db, user_id):
        await send_alert_to_admin(user_id, event_type)
```

## Масштабирование

### Кэширование
```python
from redis import Redis
import json

class BookCache:
    def __init__(self):
        self.redis = Redis(host='localhost', port=6379)
    
    def cache_book_info(self, book_id: str, data: dict, ttl: int = 3600):
        """Кэширование информации о книге"""
        key = f"book:{book_id}"
        self.redis.setex(key, ttl, json.dumps(data))
    
    def get_cached_book(self, book_id: str) -> dict:
        """Получение закэшированной информации"""
        key = f"book:{book_id}"
        data = self.redis.get(key)
        return json.loads(data) if data else None
```

### CDN для статики
- Обложки книг через CDN
- Оптимизация изображений (WebP)
- Lazy loading

### Балансировка нагрузки
- Nginx как reverse proxy
- Горизонтальное масштабирование FastAPI
- PostgreSQL репликация для чтения

---

**Для полной реализации требуется:**
1. Backend на FastAPI
2. PostgreSQL база данных
3. Redis для кэширования
4. S3 для хранения книг
5. CDN для статики
6. Мониторинг (Prometheus + Grafana)
7. Платёжный шлюз (Stripe/Робокасса)
