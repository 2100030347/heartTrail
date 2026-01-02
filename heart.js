const bodyEl = document.querySelector('body');

bodyEl.addEventListener('mousemove', (e) => {
    const heartEl = document.createElement('span');
    heartEl.classList.add('heart');

    const x = e.pageX;
    const y = e.pageY;
    
    heartEl.style.left = x + 'px';
    heartEl.style.top = y + 'px';

    const size = Math.random() * 60 + 20; 
    heartEl.style.width = size + 'px';
    heartEl.style.height = size + 'px';

    bodyEl.appendChild(heartEl);

    setTimeout(() => {
        heartEl.remove();
    }, 1500);
});