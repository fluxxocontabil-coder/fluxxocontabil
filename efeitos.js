// Brilho que acompanha o mouse nos cards
document.querySelectorAll('.service-card, .highlight-card, .segment-card, .card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
});

// Cabeçalho: sombra + barra de progresso ao rolar
(function () {
    var header = document.querySelector('.header');
    if (!header) return;
    var barra = header.querySelector('.scroll-progress');
    var agendado = false;
    function atualiza() {
        agendado = false;
        var y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 10);
        if (barra) {
            var total = document.documentElement.scrollHeight - window.innerHeight;
            barra.style.transform = 'scaleX(' + (total > 0 ? Math.min(y / total, 1) : 0) + ')';
        }
    }
    window.addEventListener('scroll', function () {
        if (!agendado) { agendado = true; requestAnimationFrame(atualiza); }
    }, { passive: true });
    atualiza();
})();

// Menu mobile (hambúrguer)
(function () {
    var botao = document.querySelector('.nav-toggle');
    var menu = document.getElementById('menu-principal');
    if (!botao || !menu) return;
    function define(aberto) {
        botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
        botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
        document.body.classList.toggle('menu-aberto', aberto);
    }
    botao.addEventListener('click', function () {
        define(botao.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) define(false);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && document.body.classList.contains('menu-aberto')) {
            define(false);
            botao.focus();
        }
    });
    document.addEventListener('click', function (e) {
        if (document.body.classList.contains('menu-aberto') && !e.target.closest('.header')) define(false);
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (m) {
        if (m.matches) define(false);
    });
})();
