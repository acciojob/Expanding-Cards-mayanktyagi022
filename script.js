const panels = document.querySelectorAll('.panel');

// Make first panel active by default
panels[0].classList.add('active');

// Add click event to each panel
panels.forEach(panel => {
  panel.addEventListener('click', () => {
    removeActiveClasses();
    panel.classList.add('active');
  });
});

// Remove active class from all panels
function removeActiveClasses() {
  panels.forEach(panel => {
    panel.classList.remove('active');
  });
}
