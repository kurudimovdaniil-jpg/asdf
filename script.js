// ========================================
// КОНФИГУРАЦИЯ
// ========================================

// ВАЖНО: Вставь сюда свой API ключ от OpenAI
const OPENAI_API_KEY = "YOUR_API_KEY_HERE";

// Настройки typing-анимации
const TYPING_SPEED = 30; // миллисекунды между символами (меньше = быстрее)

// ========================================
// ЭЛЕМЕНТЫ DOM
// ========================================

const messagesContainer = document.getElementById('messages');
const messagesWrapper = document.getElementById('messagesWrapper');
const messageInput = document.getElementById('messageInput');
const inputForm = document.getElementById('inputForm');
const sendButton = document.getElementById('sendButton');
const themeToggle = document.getElementById('themeToggle');

// ========================================
// ПЕРЕКЛЮЧЕНИЕ ТЕМЫ
// ========================================

// Загрузка сохранённой темы из localStorage
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    // По умолчанию тёмная тема
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-theme');
    } else {
        document.body.classList.add('dark-theme');
    }
}

// Переключение темы
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    
    // Сохранение в localStorage
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Обработчик клика на кнопку темы
themeToggle.addEventListener('click', toggleTheme);

// Загружаем тему при старте
loadTheme();

// ========================================
// ФУНКЦИИ ДЛЯ РАБОТЫ С ЧАТОМ
// ========================================

// Создание элемента сообщения
function createMessageElement(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}-message`;
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.textContent = role === 'user' ? 'YOU' : 'AI';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const p = document.createElement('p');
    p.textContent = content;
    
    contentDiv.appendChild(p);
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    
    return messageDiv;
}

// Создание индикатора печати (thinking...)
function createTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message';
    messageDiv.id = 'typing-indicator';
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.textContent = 'AI';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    
    contentDiv.appendChild(typingDiv);
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    
    return messageDiv;
}

// Показать индикатор печати
function showTypingIndicator() {
    const indicator = createTypingIndicator();
    messagesContainer.appendChild(indicator);
    scrollToBottom();
}

// Удалить индикатор печати
function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

// Прокрутка вниз
function scrollToBottom() {
    messagesWrapper.scrollTop = messagesWrapper.scrollHeight;
}

// ========================================
// TYPING-АНИМАЦИЯ (КАК В CHATGPT)
// ========================================

// Функция для печати текста по символам
async function typeMessage(text, messageElement) {
    const p = messageElement.querySelector('p');
    p.textContent = ''; // Очищаем контент
    
    // Разбиваем текст на символы
    const characters = text.split('');
    
    // Печатаем по одному символу
    for (let i = 0; i < characters.length; i++) {
        p.textContent += characters[i];
        
        // Прокручиваем вниз во время печати
        scrollToBottom();
        
        // Задержка между символами
        await new Promise(resolve => setTimeout(resolve, TYPING_SPEED));
    }
}

// Добавить сообщение AI с typing-эффектом
async function addAIMessageWithTyping(content) {
    // Создаём элемент сообщения
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message';
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.textContent = 'AI';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const p = document.createElement('p');
    
    contentDiv.appendChild(p);
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    
    // Добавляем в DOM
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
    
    // Запускаем typing-анимацию
    await typeMessage(content, messageDiv);
}

// ========================================
// OPENAI API
// ========================================

// Отправка запроса к OpenAI API
async function sendMessageToAI(userMessage) {
    // Проверка наличия API ключа
    if (OPENAI_API_KEY === "YOUR_API_KEY_HERE") {
        return "⚠️ Ошибка: API ключ не настроен. Пожалуйста, добавь свой OpenAI API ключ в файл script.js (строка 8).";
    }
    
    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo', // Можно поменять на gpt-4 если есть доступ
                messages: [
                    {
                        role: 'system',
                        content: 'Ты полезный AI-ассистент. Отвечай кратко и по делу.'
                    },
                    {
                        role: 'user',
                        content: userMessage
                    }
                ],
                temperature: 0.7,
                max_tokens: 500
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Ошибка API');
        }
        
        const data = await response.json();
        return data.choices[0].message.content;
        
    } catch (error) {
        console.error('Ошибка:', error);
        return `⚠️ Ошибка: ${error.message}. Проверь API ключ и подключение к интернету.`;
    }
}

// ========================================
// ОБРАБОТКА ОТПРАВКИ СООБЩЕНИЯ
// ========================================

async function handleSubmit(e) {
    e.preventDefault();
    
    const userMessage = messageInput.value.trim();
    
    // Проверка на пустое сообщение
    if (!userMessage) return;
    
    // Блокируем ввод
    messageInput.disabled = true;
    sendButton.disabled = true;
    
    // Добавляем сообщение пользователя
    const userMessageElement = createMessageElement('user', userMessage);
    messagesContainer.appendChild(userMessageElement);
    
    // Очищаем input
    messageInput.value = '';
    messageInput.style.height = 'auto';
    
    // Прокрутка вниз
    scrollToBottom();
    
    // Показываем индикатор печати
    showTypingIndicator();
    
    // Отправляем запрос к API
    const aiResponse = await sendMessageToAI(userMessage);
    
    // Убираем индикатор
    removeTypingIndicator();
    
    // Добавляем ответ AI с typing-эффектом
    await addAIMessageWithTyping(aiResponse);
    
    // Разблокируем ввод
    messageInput.disabled = false;
    sendButton.disabled = false;
    messageInput.focus();
}

// Обработчик формы
inputForm.addEventListener('submit', handleSubmit);

// ========================================
// АВТОМАТИЧЕСКОЕ ИЗМЕНЕНИЕ ВЫСОТЫ TEXTAREA
// ========================================

messageInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 120) + 'px';
});

// ========================================
// ОТПРАВКА ПО ENTER (БЕЗ SHIFT)
// ========================================

messageInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (!sendButton.disabled) {
            inputForm.dispatchEvent(new Event('submit'));
        }
    }
});
