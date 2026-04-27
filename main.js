const generateBtn = document.getElementById('generate-btn');
const gameCountInput = document.getElementById('game-count');
const resultsContainer = document.getElementById('results-container');
const themeBtn = document.getElementById('theme-btn');

// Theme Logic
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeButton(currentTheme);

themeBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
        theme = 'light';
    } else {
        theme = 'dark';
    }
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeButton(theme);
});

function updateThemeButton(theme) {
    themeBtn.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
}

// Lotto Logic
generateBtn.addEventListener('click', () => {
    const gameCount = parseInt(gameCountInput.value);
    if (gameCount < 1 || gameCount > 5) {
        alert('Please enter a number between 1 and 5.');
        return;
    }

    resultsContainer.innerHTML = '';

    for (let i = 0; i < gameCount; i++) {
        const numbers = generateLottoNumbers();
        displayNumbers(numbers);
    }
});

function generateLottoNumbers() {
    const numbers = new Set();
    while (numbers.size < 7) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNumber);
    }
    // Sort the first 6 numbers, then add the bonus
    const mainNumbers = Array.from(numbers).slice(0, 6).sort((a, b) => a - b);
    const bonusNumber = Array.from(numbers)[6];
    return [...mainNumbers, bonusNumber];
}

function displayNumbers(numbers) {
    const resultSet = document.createElement('div');
    resultSet.classList.add('result-set');

    const numbersDiv = document.createElement('div');
    numbersDiv.classList.add('numbers');

    for (let i = 0; i < 6; i++) {
        const numberDiv = document.createElement('div');
        numberDiv.classList.add('number');
        numberDiv.textContent = numbers[i];
        numbersDiv.style.backgroundColor = getNumberColor(numbers[i]);
        numbersDiv.style.color = '#fff'; // Always white for better contrast on colored balls
        numbersDiv.style.textShadow = '1px 1px 1px rgba(0,0,0,0.5)';
        numbersDiv.appendChild(numberDiv);
    }

    const bonusNumberDiv = document.createElement('div');
    bonusNumberDiv.classList.add('bonus-number');
    bonusNumberDiv.textContent = numbers[6];
    bonusNumberDiv.style.backgroundColor = getNumberColor(numbers[6]);
    bonusNumberDiv.style.color = '#fff';
    bonusNumberDiv.style.textShadow = '1px 1px 1px rgba(0,0,0,0.5)';
    numbersDiv.appendChild(bonusNumberDiv);

    resultSet.appendChild(numbersDiv);
    resultsContainer.appendChild(resultSet);
}

// Traditional Lotto ball colors based on number range
function getNumberColor(num) {
    if (num <= 10) return '#fbc400'; // Yellow
    if (num <= 20) return '#69c8f2'; // Blue
    if (num <= 30) return '#ff7272'; // Red
    if (num <= 40) return '#aaa';    // Grey
    return '#b0d840';                // Green
}