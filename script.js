document.getElementById('celebrate-btn').addEventListener('click', () => {
    // Left-side confetti blast
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.1, y: 0.8 },
        colors: ['#ff3366', '#ff9933', '#9933ff', '#ff007f', '#7f00ff']
    });

    // Right-side confetti blast
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.9, y: 0.8 },
        colors: ['#ff3366', '#ff9933', '#9933ff', '#ff007f', '#7f00ff']
    });

    // Middle fireworks style blast
    setTimeout(() => {
        confetti({
            particleCount: 150,
            angle: 90,
            spread: 100,
            origin: { x: 0.5, y: 0.6 },
            colors: ['#ffffff', '#ff3366', '#7f00ff', '#ff9933']
        });
    }, 250);
});
