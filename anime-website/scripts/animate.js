document.addEventListener('DOMContentLoaded', () => {
    const animateSections = document.querySelectorAll('.animate-sequential');

    animateSections.forEach(section => {
        const elements = section.children;
        Array.from(elements).forEach((el, i) => {
            el.style.setProperty('--delay', i);
            el.classList.add('animate-item');
        });
    });
});