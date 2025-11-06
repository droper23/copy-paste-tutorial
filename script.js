// script.js

const heading = document.querySelector('h1');
const text = heading.textContent;
heading.textContent = '';

let i = 0;
function type() {
  if (i < text.length) {
    heading.textContent += text.charAt(i);
    i++;
    setTimeout(type, 100); 
  }
}
type();

const article = document.getElementById('text__code');
article.addEventListener('click', () => {
  article.style.color = '#00ff7f'; // brighter green
  setTimeout(() => (article.style.color = '#90ee90'), 500);
});
