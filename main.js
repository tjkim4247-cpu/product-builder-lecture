const generateBtn = document.getElementById('generate-btn');
const gameCountInput = document.getElementById('game-count');
const resultsContainer = document.getElementById('results-container');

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
    return Array.from(numbers);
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
        numbersDiv.appendChild(numberDiv);
    }

    const bonusNumberDiv = document.createElement('div');
    bonusNumberDiv.classList.add('bonus-number');
    bonusNumberDiv.textContent = numbers[6];
    numbersDiv.appendChild(bonusNumberDiv);

    resultSet.appendChild(numbersDiv);
    resultsContainer.appendChild(resultSet);
}