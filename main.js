const colorMap = {
    gold: '#daa520',      
    blue: '#a8d5ff',      
    'dark-gray': '#888',  
    white: '#f0f0f0',     
    red: '#cc0000'        
};

const h2 = document.querySelector('.text h2');
const iPhoneImages = document.querySelectorAll('.icons img');
const mainImage = document.querySelector('.image .img');
const body = document.body;

const imagePathMap = {
    gold: 'images/0.png',
    blue: 'images/1.png',
    'dark-gray': 'images/2.png',
    white: 'images/3.png',
    red: 'images/4.png'
};

const bgClassMap = {
    gold: 'bg-gold',
    blue: 'bg-blue',
    'dark-gray': 'bg-dark-gray',
    white: 'bg-white',
    red: 'bg-red'
};

let currentIPhoneColor = 'gold';

iPhoneImages.forEach(img => {
    img.addEventListener('click', () => {
        const color = img.getAttribute('data-color');
        currentIPhoneColor = color;
        
        mainImage.src = imagePathMap[color];
        mainImage.alt = `${color} iPhone 16 Pro Max`;
        
        body.classList.remove('bg-gold', 'bg-blue', 'bg-dark-gray', 'bg-white', 'bg-red');
        
        body.classList.add(bgClassMap[color]);
    });
});

h2.addEventListener('mouseenter', () => {
    const colorValue = colorMap[currentIPhoneColor];
    h2.style.color = colorValue;
});

h2.addEventListener('mouseleave', () => {
    h2.style.color = '#fff';
});

