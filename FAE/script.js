
document.querySelectorAll('.toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.target;
        const box = document.getElementById(target);

        if (box.classList.contains('hidden')) {
            box.classList.remove('hidden');
            btn.textContent = "Masquer";
        } else {
            box.classList.add('hidden');
            btn.textContent = "Afficher";
        }
    });
});

if (window.matchMedia('(max-width: 900px)').matches) {
    document.body.style.width = '100vw';
    document.body.style.height = '100vh';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = '0';
    document.body.style.left = '0';
}


