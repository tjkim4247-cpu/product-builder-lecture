const generateBtn = document.getElementById('generate-btn');
const countInput = document.getElementById('game-count');
const resultsContainer = document.getElementById('results-container');
const themeBtn = document.getElementById('theme-btn');

// 메뉴 데이터베이스 복원 및 보강
const menuList = [
    { name: '김치찌개', category: '한식 🥘', keyword: 'kimchijjigae' },
    { name: '삼겹살', category: '한식 🥩', keyword: 'bbq' },
    { name: '된장찌개', category: '한식 🍲', keyword: 'stew' },
    { name: '비빔밥', category: '한식 🥗', keyword: 'bibimbap' },
    { name: '초밥', category: '일식 🍣', keyword: 'sushi' },
    { name: '라멘', category: '일식 🍜', keyword: 'ramen' },
    { name: '돈가스', category: '일식 🍱', keyword: 'cutlet' },
    { name: '짜장면', category: '중식 🥢', keyword: 'noodle' },
    { name: '짬뽕', category: '중식 🌶️', keyword: 'spicy-noodle' },
    { name: '스테이크', category: '양식 🍽️', keyword: 'steak' },
    { name: '파스타', category: '양식 🍝', keyword: 'pasta' },
    { name: '피자', category: '양식 🍕', keyword: 'pizza' },
    { name: '치킨', category: '야식 🍗', keyword: 'chicken' },
    { name: '떡볶이', category: '분식 🌶️', keyword: 'spicy' },
    { name: '쌀국수', category: '아시안 🍜', keyword: 'pho' },
    { name: '햄버거', category: '패스트푸드 🍔', keyword: 'burger' },
    { name: '마라탕', category: '중식 🔥', keyword: 'hotpot' },
    { name: '샌드위치', category: '양식 🥪', keyword: 'sandwich' },
    { name: '타코', category: '멕시칸 🌮', keyword: 'taco' },
    { name: '회', category: '일식 🐟', keyword: 'raw-fish' }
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
    
    // 랜덤 추천
    const shuffled = [...menuList].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);

    selected.forEach(menu => {
        displayMenu(menu);
    });
});

function displayMenu(menu) {
    const resultSet = document.createElement('div');
    resultSet.classList.add('result-set');

    const img = document.createElement('img');
    img.classList.add('menu-image');
    // 무작위성과 키워드를 조합한 이미지 경로
    img.src = `https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=500&sig=${Math.random()}`;
    img.alt = menu.name;
    
    // 에러 시 기본 이미지
    img.onerror = () => {
        img.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=500';
    };

    const infoDiv = document.createElement('div');
    infoDiv.classList.add('menu-info');

    const nameSpan = document.createElement('span');
    nameSpan.classList.add('menu-name');
    nameSpan.textContent = menu.name;

    const categorySpan = document.createElement('span');
    categorySpan.classList.add('menu-category');
    categorySpan.textContent = menu.category;

    infoDiv.appendChild(nameSpan);
    infoDiv.appendChild(categorySpan);
    resultSet.appendChild(img);
    resultSet.appendChild(infoDiv);
    resultsContainer.appendChild(resultSet);
}