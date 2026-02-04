
const colorBox = document.getElementById('colorBox');
const redBtn = document.getElementById('red');
const greenBtn = document.getElementById('green');
const blueBtn = document.getElementById('blue');


redBtn.addEventListener('click', () => {
    colorBox.style.backgroundColor = 'red';
});

greenBtn.addEventListener('click', () => {
    colorBox.style.backgroundColor = 'green';
});

blueBtn.addEventListener('click', () => {
    colorBox.style.backgroundColor = 'blue';
});
