# SakhPost

Экран главной страницы мобильного приложения доставки еды, реализованный на React Native CLI.

## Запуск проекта

### Требования

- Node.js >= 20
- Ruby (для CocoaPods)
- Xcode (iOS) / Android Studio (Android)
- [Настроенное окружение React Native](https://reactnative.dev/docs/set-up-your-environment)

### Установка

```sh
# Установить зависимости
npm install

# Установить поды (iOS)
npm run pods
```

### Запуск

```sh
# Запустить Metro
npm start

# В отдельном терминале:
npm run ios      # iOS
npm run android  # Android
```

## Используемые библиотеки

| Библиотека | Назначение |
|---|---|
| `react-native` 0.81 | Фреймворк |
| `@tanstack/react-query` | Управление серверным состоянием, кэширование, refetch |
| `zustand` | Локальное состояние (избранное) с персистенцией |
| `@gorhom/bottom-sheet` | Bottom Sheet с жестами и snap points |
| `react-native-reanimated` | Плавные анимации (carousel, skeleton, bottom sheet) |
| `react-native-gesture-handler` | Обработка жестов для bottom sheet |
| `@react-native-async-storage/async-storage` | Персистентное хранилище для кэша и избранного |
| `@react-navigation/native` + `native-stack` | Навигация (масштабируемая архитектура) |
| `react-native-svg` | SVG-иконки как React-компоненты |
| `react-native-linear-gradient` | Градиент на баннерах |
| `react-native-safe-area-context` | Отступы под notch/dynamic island |

## Архитектурные решения

### Структура проекта

```
src/
├── api/              # API слой (client + services)
├── assets/svg/       # SVG-иконки как компоненты
├── components/
│   ├── ui/           # Переиспользуемые UI-компоненты
│   ├── HeroBanner/   # Hero Banner carousel
│   ├── RestaurantCard/ # Карточки ресторанов + список
│   └── BottomSheet/  # Обёртка над bottom sheet
├── hooks/            # React Query хуки
├── navigation/       # Stack Navigator
├── screens/          # Экраны приложения
├── store/            # Zustand stores
├── types/            # TypeScript типы
└── utils/            # Константы, утилиты кэширования
```

### Компоненты

UI разделён на переиспользуемые компоненты:
- **SPText** — типографика с поддержкой категорий (h1–h3, body, caption, price) и шрифта Golos Text
- **Skeleton** — анимированные плейсхолдеры на Reanimated
- **FavoriteButton** — кнопка избранного, связанная с Zustand store
- **Rating** — отображение рейтинга со звездой

Бизнес-компоненты:
- **HeroBannerCarousel** — автопрокрутка (10 сек), анимированные точки-индикаторы, анимация масштаба при свайпе bottom sheet
- **BannerItem** — элемент карусели с градиентом
- **RestaurantCard** — карточка ресторана (изображение, лого, рейтинг, избранное)
- **RestaurantList** — виртуализированный список (BottomSheetFlatList)
- **BottomSheetContainer** — обёртка с анимированным paddingTop через Reanimated

### API слой

- Выделенный HTTP-клиент (`api/client.ts`) с generic `apiRequest<T>()` и классом `ApiError`
- Сервисы (`api/services.ts`) — эндпоинты изолированы от UI
- Base URL вынесен в одно место

### Управление состоянием

- **Серверные данные** — TanStack React Query (автоматический refetch, staleTime, gcTime)
- **Локальное состояние** — Zustand с persist middleware (избранное сохраняется в AsyncStorage)

### Кэширование

Двухуровневое кэширование:
1. **React Query** — in-memory кэш с `staleTime` и автоматическим обновлением при протухании
2. **AsyncStorage** — персистентный кэш с TTL, используется для мгновенного показа данных при холодном старте

При обновлении данных на сервере React Query автоматически делает refetch после истечения `staleTime` — кэш обновляется.

### Анимации

Все анимации реализованы через `react-native-reanimated`:
- Carousel точки-индикаторы с progress-анимацией
- Масштабирование баннера при свайпе bottom sheet
- Анимированный paddingTop в bottom sheet
- Пульсирующие skeleton-плейсхолдеры

### Шрифт

Используется Variable Font **Golos Text VF** (веса 400–900), подключённый через `react-native-asset`.
