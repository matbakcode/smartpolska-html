document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('scroll-container');

    if (el) {
        el.addEventListener('wheel', (e) => {
            // Sprawdzamy czy użytkownik kręci rolką (pionowo)
            if (e.deltaY === 0) return;

            // Blokujemy domyślne przewijanie strony w dół
            e.preventDefault();

            // Przesuwamy w poziomie
            el.scrollTo({
                left: el.scrollLeft + e.deltaY,
                behavior: 'auto' // 'auto' dla natychmiastowej reakcji, 'smooth' dla płynności
            });
        }, { passive: false });
    }
});