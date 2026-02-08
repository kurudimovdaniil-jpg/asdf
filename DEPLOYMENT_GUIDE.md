# 🚀 Инструкция по деплою MinimalAI Chat

## 📋 Что нужно сделать перед деплоем

### 1. Получить OpenAI API ключ

1. Зайди на [platform.openai.com](https://platform.openai.com)
2. Зарегистрируйся или войди
3. Перейди в раздел **API Keys**
4. Нажми **Create new secret key**
5. Скопируй ключ (он показывается только один раз!)

### 2. Добавить API ключ в код

1. Открой файл `script.js`
2. Найди строку 8:
   ```javascript
   const OPENAI_API_KEY = "YOUR_API_KEY_HERE";
   ```
3. Замени `YOUR_API_KEY_HERE` на свой API ключ:
   ```javascript
   const OPENAI_API_KEY = "sk-proj-...твой_ключ...";
   ```
4. Сохрани файл

⚠️ **ВАЖНО:** После вставки API ключа НЕ заливай код в публичный GitHub репозиторий! Для безопасности используй приватный репозиторий или переменные окружения Vercel (инструкция ниже).

---

## 🌐 Вариант 1: Деплой через GitHub + Vercel (рекомендуется)

### Шаг 1: Загрузка в GitHub

1. **Создай репозиторий на GitHub:**
   - Зайди на [github.com](https://github.com)
   - Нажми **New repository**
   - Название: `minimal-ai-chat` (или любое другое)
   - ⚠️ Выбери **Private** (приватный) для безопасности API ключа
   - Не добавляй README, .gitignore или лицензию
   - Нажми **Create repository**

2. **Загрузи файлы через веб-интерфейс GitHub:**
   - На странице нового репозитория нажми **uploading an existing file**
   - Перетащи все 3 файла: `index.html`, `style.css`, `script.js`
   - Нажми **Commit changes**

   **ИЛИ через командную строку (если знаком с Git):**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/твой-username/minimal-ai-chat.git
   git push -u origin main
   ```

### Шаг 2: Деплой на Vercel

1. **Зайди на Vercel:**
   - Открой [vercel.com](https://vercel.com)
   - Нажми **Sign Up** и войди через GitHub

2. **Импорт проекта:**
   - Нажми **Add New** → **Project**
   - Выбери свой репозиторий `minimal-ai-chat`
   - Нажми **Import**

3. **Настройка:**
   - **Framework Preset:** Other (оставь как есть)
   - Нажми **Deploy**

4. **Готово!** 🎉
   - Vercel даст тебе ссылку типа `https://minimal-ai-chat.vercel.app`
   - Сайт работает сразу!

---

## 🔒 Безопасный способ хранения API ключа (рекомендуется)

Чтобы не светить API ключ в коде:

### Вариант A: Переменные окружения Vercel

1. На странице проекта в Vercel → **Settings** → **Environment Variables**
2. Добавь переменную:
   - **Name:** `OPENAI_API_KEY`
   - **Value:** твой API ключ
   - **Environments:** Production, Preview, Development
3. Нажми **Save**

4. Измени `script.js`:
   ```javascript
   // Вместо прямого ключа используй переменную окружения
   const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "YOUR_API_KEY_HERE";
   ```

⚠️ **Проблема:** Для чисто клиентских приложений (без бэкенда) это не сработает напрямую. Нужен простой serverless function или держи ключ в коде, но сделай репозиторий приватным.

### Вариант B: Приватный репозиторий (проще для новичков)

Просто держи GitHub репозиторий **приватным** (Private), и никто не увидит твой API ключ.

---

## 🌐 Вариант 2: Прямой деплой на Vercel (без GitHub)

1. Установи Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. В папке с проектом запусти:
   ```bash
   vercel
   ```

3. Следуй инструкциям в терминале

4. Готово! Ссылка на сайт появится в терминале

---

## ✅ Проверка работы

После деплоя:

1. Открой свой сайт (ссылку даст Vercel)
2. Попробуй переключить тему (кнопка ☀️/🌙)
3. Напиши сообщение, например: "Привет!"
4. Проверь typing-анимацию в ответе AI

---

## 🛠️ Возможные проблемы

### "API ключ не настроен"
→ Проверь, что вставил ключ в `script.js` (строка 8)

### "Ошибка 401 Unauthorized"
→ Проверь правильность API ключа
→ Убедись, что в OpenAI есть деньги на балансе

### "Ошибка сети"
→ Проверь интернет-соединение
→ Убедись, что сайт работает по HTTPS (Vercel даёт HTTPS автоматически)

### Typing-анимация слишком быстрая/медленная
→ Измени `TYPING_SPEED` в `script.js` (строка 11)
→ Больше число = медленнее печать

---

## 🎨 Кастомизация

### Изменить цвета темы
Открой `style.css` и измени CSS переменные в разделе `:root` (светлая тема) и `body.dark-theme` (тёмная тема)

### Изменить модель AI
В `script.js` найди строку:
```javascript
model: 'gpt-3.5-turbo',
```
Можешь заменить на:
- `gpt-4` (если есть доступ)
- `gpt-4-turbo`
- `gpt-3.5-turbo-16k` (для длинных ответов)

### Изменить скорость печати
В `script.js` измени:
```javascript
const TYPING_SPEED = 30; // миллисекунды
```

---

## 📱 Готовые фичи

✅ Typing-анимация как в ChatGPT  
✅ Переключение Light/Dark темы  
✅ Сохранение темы в localStorage  
✅ Плавные анимации сообщений  
✅ Адаптивный дизайн для мобильных  
✅ Автоматическая прокрутка  
✅ Индикатор "думает..." (thinking)  
✅ Блокировка кнопки во время ответа  
✅ Enter для отправки, Shift+Enter для новой строки  
✅ Автоматическое изменение высоты textarea  

---

## 🔗 Полезные ссылки

- [OpenAI API Docs](https://platform.openai.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [GitHub Docs](https://docs.github.com)

---

Удачи! 🚀 Если что-то не работает — напиши, помогу разобраться!
