const generateBtn = document.getElementById('generate-btn');
const countInput = document.getElementById('game-count');
const resultsContainer = document.getElementById('results-container');
const themeBtn = document.getElementById('theme-btn');

// 메뉴 데이터베이스 (이미지 검색을 위한 영어 이름 추가)
const menuList = [
    { name: '김치찌개', category: '한식 🥘', keyword: 'kimchijjigae' },
    { name: '삼겹살', category: '한식 🥩', keyword: 'samgyeopsal' },
    { name: '된장찌개', category: '한식 🍲', keyword: 'doenjangjjigae' },
    { name: '비빔밥', category: '한식 🥗', keyword: 'bibimbap' },
    { name: '제육볶음', category: '한식 🐷', keyword: 'bulgogi' },
    { name: '초밥', category: '일식 🍣', keyword: 'sushi' },
    { name: '라멘', category: '일식 🍜', keyword: 'ramen' },
    { name: '돈가스', category: '일식 🍱', keyword: 'tonkatsu' },
    { name: '짜장면', category: '중식 🥢', keyword: 'jjajangmyeon' },
    { name: '짬뽕', category: '중식 🌶️', keyword: 'jjamppong' },
    { name: '탕수육', category: '중식 🍖', keyword: 'tangsuyuk' },
    { name: '스테이크', category: '양식 🍽️', keyword: 'steak' },
    { name: '파스타', category: '양식 🍝', keyword: 'pasta' },
    { name: '피자', category: '양식 🍕', keyword: 'pizza' },
    { name: '치킨', category: '야식 🍗', keyword: 'fried-chicken' },
    { name: '떡볶이', category: '분식 🌶️', keyword: 'tteokbokki' },
    { name: '쌀국수', category: '아시안 🍜', keyword: 'pho' },
    { name: '햄버거', category: '패스트푸드 🍔', keyword: 'burger' },
    { name: '마라탕', category: '중식 🔥', keyword: 'malatang' },
    { name: '찜닭', category: '한식 🐔', keyword: 'jjimdak' }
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
    
    const shuffled = [...menuList].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);

    selected.forEach(menu => {
        displayMenu(menu);
    });
});

function displayMenu(menu) {
    const resultSet = document.createElement('div');
    resultSet.classList.add('result-set');

    // 이미지 추가 (Unsplash Source 사용)
    const img = document.createElement('img');
    img.classList.add('menu-image');
    // 무작위성을 위해 타임스탬프 추가 및 키워드로 검색
    img.src = `https://source.unsplash.com/featured/?food,${menu.keyword}`;
    img.alt = menu.name;
    
    // 이미지가 없는 경우 기본 음식 이미지로 대체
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