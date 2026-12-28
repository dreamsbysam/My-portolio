document.getElementById('year').textContent = new Date().getFullYear();

const welcome = document.querySelector('.typed-welcome');
const welcomeText = welcome.textContent;

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  welcome.textContent = welcomeText;
} else {
  welcome.textContent = '';
  let letter = 0;

  const typeNextLetter = () => {
    letter += 1;
    welcome.textContent = welcomeText.slice(0, letter);

    if (letter < welcomeText.length) {
      const pause = welcomeText[letter - 1] === '.' ? 380 : 38;
      window.setTimeout(typeNextLetter, pause);
    }
  };

  window.setTimeout(typeNextLetter, 300);
}
