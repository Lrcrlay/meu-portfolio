// ==========================================
// 1. MENU MOBILE - ABRIR/FECHAR
// ==========================================

// Pegamos os elementos do HTML
const menuToggle = document.getElementById('menu-toggle');
const menuLinks = document.getElementById('menu-links');

// Quando clicar no ícone do menu (hambúrguer)
menuToggle.addEventListener('click', function() {
    // Adiciona ou remove a classe 'active' no menu
    menuLinks.classList.toggle('active');
});

// ==========================================
// 2. FECHAR MENU AO CLICAR EM UM LINK
// ==========================================

// Pegamos todos os links que estão dentro do menu
const links = document.querySelectorAll('#menu-links a');

// Para cada link, adicionamos um evento de clique
links.forEach(function(link) {
    link.addEventListener('click', function() {
        // Remove a classe 'active' para fechar o menu
        menuLinks.classList.remove('active');
    });
});

// ==========================================
// 3. (OPCIONAL) ANIMAÇÃO SUAVE AO ROLAR
// ==========================================

// Isso faz a rolagem ser suave ao clicar nos links do menu
// (já está configurado no CSS com scroll-behavior: smooth)
// Mas esse JS garante que funcione em todos os navegadores

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

console.log('✅ Site da Layane carregado com sucesso!');