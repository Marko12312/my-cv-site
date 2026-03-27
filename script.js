// 1. Зберігання даних про ОС та браузер
const info = `ОС: ${navigator.platform}, Браузер: ${navigator.userAgent}`;
localStorage.setItem('os_browser_info', info);
document.querySelector('footer').innerHTML += `<p>Ваші дані: ${localStorage.getItem('os_browser_info')}</p>`;

// 2. Відображення коментарів із сервера (JSONPlaceholder)
const variant = 2; // Заміни на свій номер у списку групи
async function loadComments() {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${variant}/comments`);
        const comments = await response.json();
        const container = document.getElementById('comments-container');
        container.innerHTML = comments.map(c => `
            <div class="comment">
                <p><strong>${c.name}</strong> (${c.email})</p>
                <p>${c.body}</p>
            </div>
        `).join('');
    } catch (error) {
        console.error("Помилка завантаження:", error);
    }
}
loadComments();

// 3. Модальне вікно через 1 хвилину
const modal = document.getElementById('contact-modal');
setTimeout(() => {
    modal.style.display = 'block';
}, 60000); // 60000 мс = 1 хвилина

// Закриття модалки
document.querySelector('.close-button').onclick = () => modal.style.display = 'none';

// 4. Нічний/денний режим
const themeBtn = document.getElementById('theme-toggle');
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
}

themeBtn.addEventListener('click', toggleTheme);

// Автоматичне перемикання за часом
function autoTheme() {
    const hours = new Date().getHours();
    if (hours < 7 || hours >= 21) {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
}
autoTheme();