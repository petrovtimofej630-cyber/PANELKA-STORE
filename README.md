# PANELKA STORE — ТВОЯ ИГРОВАЯ ПЛАТФОРМА
React + Vite + lucide-react. Данные демо, хранятся в localStorage (избранное, библиотека, игры админки).

## Запуск
    npm install
    npm run dev
## Сборка
    npm run build      # результат в dist/
## Android (Capacitor)
    npm i @capacitor/core @capacitor/cli @capacitor/android
    npx cap init "PANELKA STORE" com.panelka.store --web-dir=dist
    npm run build && npx cap add android && npx cap sync && npx cap open android
Далее в Android Studio: Build → Generate Signed Bundle (AAB/APK).
## Windows (Tauri; нужны Rust и WebView2)
    npm i -D @tauri-apps/cli && npx tauri init   # frontendDist=../dist, devUrl=http://localhost:5173
    npx tauri build   # установщик .msi/.exe
## Подключение бэкенда
Структура игры в src/data.js. Заменить seedGames и useLocal() на запросы Supabase; download_url — ссылка из облачного хранилища. Реальные ссылки на установщики не добавлены намеренно.

## Готовые сборки (APK / EXE / HTML)
- HTML одним файлом: `npm run build:html` → `dist-html/index.html` (открывается двойным щелчком).
- APK и EXE собираются в облаке: загрузите проект в репозиторий GitHub → вкладка Actions → Build → Artifacts (panelka-store-apk, panelka-store-windows). APK — отладочный (debug), для публикации нужна подпись релизного ключа.
