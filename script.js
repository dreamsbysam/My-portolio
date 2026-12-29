document.getElementById('year').textContent = new Date().getFullYear();

const progressBadge = document.querySelector('.scroll-progress');
const progressValue = document.querySelector('.progress-value');
const progressFill = document.querySelector('.progress-fill');

if (progressBadge && progressValue && progressFill) {
  let progressUpdateQueued = false;

  const updateScrollProgress = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0
      ? Math.round((window.scrollY / scrollableHeight) * 100)
      : 0;
    const percent = Math.max(0, Math.min(100, progress));

    progressValue.textContent = `${percent}%`;
    progressBadge.setAttribute('aria-valuenow', String(percent));
    progressFill.style.width = `${percent}%`;
    progressUpdateQueued = false;
  };

  const queueScrollProgressUpdate = () => {
    if (progressUpdateQueued) return;
    progressUpdateQueued = true;
    window.requestAnimationFrame(updateScrollProgress);
  };

  window.addEventListener('scroll', queueScrollProgressUpdate, { passive: true });
  window.addEventListener('resize', queueScrollProgressUpdate);
  window.addEventListener('load', queueScrollProgressUpdate, { once: true });
  updateScrollProgress();
}

const welcome = document.querySelector('.typed-welcome');
const welcomeText = welcome.textContent;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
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

const aboutSection = document.querySelector('.about-section');
const aboutLines = [...document.querySelectorAll('.typed-about')];
const aboutCursor = document.querySelector('.about-type-cursor');

if (!prefersReducedMotion && aboutSection && aboutLines.length) {
  const aboutText = aboutLines.map((line) => line.textContent);
  aboutLines.forEach((line) => {
    line.textContent = '';
  });

  const typeAbout = () => {
    aboutCursor.hidden = false;
    let lineIndex = 0;
    let letter = 0;

    const typeNextLetter = () => {
      const line = aboutLines[lineIndex];
      const text = aboutText[lineIndex];
      letter += 1;
      line.textContent = text.slice(0, letter);

      if (letter < text.length) {
        window.setTimeout(typeNextLetter, 17);
      } else if (lineIndex < aboutLines.length - 1) {
        lineIndex += 1;
        letter = 0;
        window.setTimeout(typeNextLetter, 260);
      }
    };

    typeNextLetter();
  };

  if ('IntersectionObserver' in window) {
    const aboutObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        aboutObserver.disconnect();
        typeAbout();
      }
    }, { threshold: 0.35 });
    aboutObserver.observe(aboutSection);
  } else {
    typeAbout();
  }
}
