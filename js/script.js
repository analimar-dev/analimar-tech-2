
document.addEventListener("DOMContentLoaded", () => {
    const botaoMenu = document.getElementById("menu-hamburguer");
    const menuNavegacao = document.getElementById("menu-navegacao");

    if (!botaoMenu || !menuNavegacao) {
        return;
    }

    // ABRIR E FECHAR O MENU
    function alternarMenu() {
        const menuAberto = menuNavegacao.classList.toggle("ativo");

        botaoMenu.setAttribute("aria-expanded", menuAberto);

        botaoMenu.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );
    }

    // CLIQUE NO BOTÃO HAMBÚRGUER
    botaoMenu.addEventListener("click", alternarMenu);

    // FECHAR AO CLICAR EM UM LINK
    const linksMenu = menuNavegacao.querySelectorAll("a");

    linksMenu.forEach((link) => {
        link.addEventListener("click", () => {
            menuNavegacao.classList.remove("ativo");
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.setAttribute("aria-label", "Abrir menu");
        });
    });

    // FECHAR AO CLICAR FORA DO MENU
    document.addEventListener("click", (evento) => {
        const clicouNoMenu = menuNavegacao.contains(evento.target);
        const clicouNoBotao = botaoMenu.contains(evento.target);

        if (!clicouNoMenu && !clicouNoBotao) {
            menuNavegacao.classList.remove("ativo");
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.setAttribute("aria-label", "Abrir menu");
        }
    });

    // FECHAR COM A TECLA ESC
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            menuNavegacao.classList.remove("ativo");
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.setAttribute("aria-label", "Abrir menu");
            botaoMenu.focus();
        }
    });

    // FECHAR O MENU AO VOLTAR PARA A TELA GRANDE
    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) {
            menuNavegacao.classList.remove("ativo");
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.setAttribute("aria-label", "Abrir menu");
        }
    });
});
