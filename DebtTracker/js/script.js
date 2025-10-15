// Общие функции для работы с приложением

// Форматирование валюты
function formatCurrency(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// Форматирование даты
function formatDate(date) {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
}

// Получение текущей даты и времени
function getCurrentDateTime() {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, '0');
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const year = now.getFullYear();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${day}.${month}.${year} ${hours}:${minutes}`;
}

// Проверка авторизации (для страниц, требующих авторизации)
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

// Проверка прав администратора
function checkAdminAuth() {
    const userRole = localStorage.getItem('userRole');
    if (userRole !== 'admin') {
        window.location.href = 'main.html';
        return false;
    }
    return true;
}

// Функция для показа уведомлений
function showNotification(message, type = 'info') {
    // Создание элемента уведомления
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Стили для уведомления
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '1rem 1.5rem';
    notification.style.borderRadius = '4px';
    notification.style.color = 'white';
    notification.style.zIndex = '10000';
    notification.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    notification.style.transition = 'all 0.3s';
    
    // Цвета в зависимости от типа
    switch(type) {
        case 'success':
            notification.style.backgroundColor = '#27ae60';
            break;
        case 'error':
            notification.style.backgroundColor = '#c0392b';
            break;
        case 'warning':
            notification.style.backgroundColor = '#f39c12';
            break;
        default:
            notification.style.backgroundColor = '#3498db';
    }
    
    // Добавление уведомления на страницу
    document.body.appendChild(notification);
    
    // Автоматическое удаление через 3 секунды
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Функция для проверки валидности номера телефона
function isValidPhone(phone) {
    const phoneRegex = /^\+998\d{9}$/;
    return phoneRegex.test(phone);
}

// Функция для форматирования номера телефона
function formatPhone(phone) {
    // Удаление всех нецифровых символов, кроме +
    const cleaned = phone.replace(/[^\d+]/g, '');
    
    // Если номер начинается с 998, добавляем +
    if (cleaned.startsWith('998') && cleaned.length === 12) {
        return '+' + cleaned;
    }
    
    // Если номер начинается с +998, оставляем как есть
    if (cleaned.startsWith('+998') && cleaned.length === 13) {
        return cleaned;
    }
    
    // Если номер начинается с 8 (российский формат), преобразуем
    if (cleaned.startsWith('8') && cleaned.length === 11) {
        return '+7' + cleaned.substring(1);
    }
    
    // В остальных случаях возвращаем исходный номер
    return phone;
}