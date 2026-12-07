// Terminal typewriter sequence
(function () {
  const steps = [
    { cmd: 'cmd1', out: 'out1', text: 'whoami' },
    { cmd: 'cmd2', out: 'out2', lineId: 'line2', text: 'cat now.txt' },
    { cmd: 'cmd3', out: 'out3', lineId: 'line3', text: 'echo $LOOKING_FOR' },
  ];

  const cursor = document.getElementById('cursor');

  function type(el, text, speed, cb) {
    let i = 0;
    function tick() {
      if (i < text.length) {
        el.textContent += text[i++];
        setTimeout(tick, speed + Math.random() * 20);
      } else if (cb) {
        setTimeout(cb, 300);
      }
    }
    tick();
  }

  function runStep(index) {
    if (index >= steps.length) {
      // move cursor to end, keep blinking
      return;
    }
    const step = steps[index];

    // Show line wrapper for steps 2+
    if (step.lineId) {
      document.getElementById(step.lineId).style.display = 'flex';
    }

    const cmdEl = document.getElementById(step.cmd);
    // Move cursor inline (approximate)
    if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
    cmdEl.parentNode.appendChild(cursor);

    type(cmdEl, step.text, 55, function () {
      // Show output
      const outEl = document.getElementById(step.out);
      outEl.style.display = 'block';
      setTimeout(function () { runStep(index + 1); }, 500);
    });
  }

  // Start after a short delay
  setTimeout(function () { runStep(0); }, 600);
})();

// Smooth active nav highlighting
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function onScroll() {
    let current = '';
    sections.forEach(function (sec) {
      if (window.scrollY + 80 >= sec.offsetTop) current = sec.id;
    });
    navLinks.forEach(function (a) {
      a.style.color = a.getAttribute('href') === '#' + current ? 'var(--text)' : '';
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();
