
  const emojis = ['🎄', '🦌', '✨', '❄️', '❤️', '🎁', '⭐'];

  function createFallingEmoji() {
    const item = document.createElement('div');
    item.classList.add('falling-emoji');
    item.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    // Random horizontal position, size, and fall speed
    item.style.left = Math.random() * 100 + 'vw';
    item.style.fontSize = (Math.random() * 18 + 18) + 'px';
    const duration = Math.random() * 4 + 2; // 4 to 6 seconds
    item.style.animationDuration = duration + 's';

    document.body.appendChild(item);

    // Clean up emoji after it falls off screen
    setTimeout(() => {
      item.remove();
    }, duration * 1000);
  }

  // Continuously drop an emoji every 300 milliseconds
  setInterval(createFallingEmoji, 300);

  // Bonus: Burst of love & festive cheer when clicking the button
  const btn = document.querySelector('button');
  btn.addEventListener('click', () => {
    btn.innerText = 'Warm Wishes Sent! ❤️🎄';
    for (let i = 0; i < 25; i++) {
      setTimeout(createFallingEmoji, i * 60);
    }
  });



