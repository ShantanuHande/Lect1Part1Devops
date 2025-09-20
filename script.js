(function(){
  // Nav toggle for small screens
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', () => {
    if (nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });

  // Copy buttons
  document.querySelectorAll('[data-copy-target]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-copy-target');
      let text = '';
      if (id === 'yaml') {
        text = document.querySelector('.yaml code').innerText;
      } else {
        const el = document.getElementById(id);
        text = el ? el.innerText : '';
      }
      try {
        await navigator.clipboard.writeText(text);
        btn.innerText = 'Copied';
        setTimeout(() => btn.innerText = 'Copy', 1200);
      } catch (e) {
        btn.innerText = 'Failed';
        setTimeout(() => btn.innerText = 'Copy', 1200);
      }
    });
  });

  // Dark / light theme toggle
  const darkToggle = document.getElementById('dark-toggle');
  darkToggle && darkToggle.addEventListener('click', () => {
    const root = document.documentElement;
    if (root.style.filter === 'invert(1)') root.style.filter = '';
    else root.style.filter = 'invert(1) hue-rotate(180deg)';
  });
})();
