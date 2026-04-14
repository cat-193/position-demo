// Интерактивная площадка
const positionSelect = document.getElementById('positionSelect');
const topRange = document.getElementById('topRange');
const rightRange = document.getElementById('rightRange');
const bottomRange = document.getElementById('bottomRange');
const leftRange = document.getElementById('leftRange');
const zIndexRange = document.getElementById('zIndexRange');

const topValue = document.getElementById('topValue');
const rightValue = document.getElementById('rightValue');
const bottomValue = document.getElementById('bottomValue');
const leftValue = document.getElementById('leftValue');
const zIndexValue = document.getElementById('zIndexValue');

const playgroundBox = document.getElementById('playgroundBox');
const codeOutput = document.getElementById('codeOutput');
const resetBtn = document.getElementById('resetBtn');

function updatePlayground() {
    const position = positionSelect.value;
    const top = topRange.value;
    const right = rightRange.value;
    const bottom = bottomRange.value;
    const left = leftRange.value;
    const zIndex = zIndexRange.value;

    topValue.textContent = top;
    rightValue.textContent = right;
    bottomValue.textContent = bottom;
    leftValue.textContent = left;
    zIndexValue.textContent = zIndex;

    playgroundBox.style.position = position;
    playgroundBox.style.top = top + 'px';
    playgroundBox.style.right = right + 'px';
    playgroundBox.style.bottom = bottom + 'px';
    playgroundBox.style.left = left + 'px';
    playgroundBox.style.zIndex = zIndex;

    let code = `position: ${position};`;

    if (position !== 'static') {
        if (top !== '0') code += `\ntop: ${top}px;`;
        if (right !== '0') code += `\nright: ${right}px;`;
        if (bottom !== '0') code += `\nbottom: ${bottom}px;`;
        if (left !== '0') code += `\nleft: ${left}px;`;
        if (zIndex !== '0') code += `\nz-index: ${zIndex};`;
    }

    codeOutput.textContent = code;
}

function resetPlayground() {
    positionSelect.value = 'static';
    topRange.value = 0;
    rightRange.value = 0;
    bottomRange.value = 0;
    leftRange.value = 0;
    zIndexRange.value = 0;
    updatePlayground();
}

positionSelect.addEventListener('change', updatePlayground);
topRange.addEventListener('input', updatePlayground);
rightRange.addEventListener('input', updatePlayground);
bottomRange.addEventListener('input', updatePlayground);
leftRange.addEventListener('input', updatePlayground);
zIndexRange.addEventListener('input', updatePlayground);
resetBtn.addEventListener('click', resetPlayground);

// Модальное окно
function openModal() {
    document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
}

// Кнопка "Наверх"
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Плавная прокрутка для навигации
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const navHeight = document.querySelector('nav').offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight - 20;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Инициализация
updatePlayground();
