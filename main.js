const generateBtn = document.getElementById('generate-btn');
const countInput = document.getElementById('game-count');
const resultsContainer = document.getElementById('results-container');
const themeBtn = document.getElementById('theme-btn');

// 메뉴 데이터베이스
const menuList = [
    { name: '김치찌개', category: '한식 🥘' },
    { name: '삼겹살', category: '한식 🥩' },
    { name: '된장찌개', category: '한식 🍲' },
    { name: '비빔밥', category: '한식 🥗' },
    { name: '제육볶음', category: '한식 🐷' },
    { name: '초밥', category: '일식 🍣' },
    { name: '라멘', category: '일식 🍜' },
    { name: '돈가스', category: '일식 🍱' },
    { name: '짜장면', category: '중식 🥢' },
    { name: '짬뽕', category: '중식 🌶️' },
    { name: '탕수육', category: '중식 🍖' },
    { name: '스테이크', category: '양식 🍽️' },
    { name: '파스타', category: '양식 🍝' },
    { name: '피자', category: '양식 🍕' },
    { name: '치킨', category: '야식 🍗' },
    { name: '떡볶이', category: '분식 🌶️' },
    { name: '쌀국수', category: '아시안 🍜' },
    { name: '햄버거', category: '패스트푸드 🍔' },
    { name: '마라탕', category: '중식 🔥' },
    { name: '찜닭', category: '한식 🐔' }
];

// 테마 로직
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeButton(currentTheme);

themeBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    theme = (theme === 'dark') ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeButton(theme);
});

function updateThemeButton(theme) {
    themeBtn.textContent = (theme === 'dark') ? '라이트 모드' : '다크 모드';
}

// 메뉴 추천 로직
generateBtn.addEventListener('click', () => {
    const count = parseInt(countInput.value);
    if (count < 1 || count > 5) {
        alert('1에서 5 사이의 숫자를 입력해주세요.');
        return;
    }

    resultsContainer.innerHTML = '';
    
    // 무작위로 메뉴 섞기
    const shuffled = [...menuList].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);

    selected.forEach(menu => {
        displayMenu(menu);
    });
});

function displayMenu(menu) {
    const resultSet = document.createElement('div');
    resultSet.classList.add('result-set');

    const nameSpan = document.createElement('span');
    nameSpan.classList.add('menu-name');
    nameSpan.textContent = menu.name;

    const categorySpan = document.createElement('span');
    categorySpan.classList.add('menu-category');
    categorySpan.textContent = menu.category;

    resultSet.appendChild(nameSpan);
    resultSet.appendChild(categorySpan);
    resultsContainer.appendChild(resultSet);
}