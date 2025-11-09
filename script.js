// script.js
document.addEventListener('DOMContentLoaded', () => {
  const panels = Array.from(document.querySelectorAll('.panel'));
  if (!panels.length) return; // safe guard

  // Ensure exactly one panel is active: prefer existing active, else set first.
  let activeFound = panels.some(p => p.classList.contains('active'));
  if (!activeFound) {
    panels[0].classList.add('active');
  } else {
    // If multiple had active accidentally, keep only the first active.
    let found = false;
    panels.forEach(p => {
      if (p.classList.contains('active')) {
        if (!found) {
          found = true;
        } else {
          p.classList.remove('active');
        }
      }
    });
  }

  // Click handler: activate clicked panel, deactivate others
  panels.forEach(panel => {
    panel.addEventListener('click', () => {
      panels.forEach(p => p.classList.remove('active'));
      panel.classList.add('active');
    });
  });

  // Optional: keyboard navigation (left/right) for accessibility
  let currentIndex = panels.findIndex(p => p.classList.contains('active'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % panels.length;
      panels.forEach(p => p.classList.remove('active'));
      panels[currentIndex].classList.add('active');
    } else if (e.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + panels.length) % panels.length;
      panels.forEach(p => p.classList.remove('active'));
      panels[currentIndex].classList.add('active');
    }
  });
});
