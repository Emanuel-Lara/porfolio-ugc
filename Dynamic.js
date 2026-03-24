document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.work-item');

    // Animación de entrada suave
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => {
            card.style.transition = '0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        }, index * 100);
    });
});

function openWork(projectId) {
    alert('Aquí se abriría el video o galería del proyecto: ' + projectId);
    // Aquí puedes integrar un modal o un enlace a TikTok/Reels
}