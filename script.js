// Alternar exibição do histórico (futuras melhorias)
document.querySelector(".history-toggle").addEventListener("click", () => {
    document.querySelector(".sidebar-scroll").classList.toggle("open");
});

// Minimizar sidebar (futuramente vamos aprimorar)
document.querySelector(".minimize-btn").addEventListener("click", () => {
    document.querySelector(".sidebar").classList.toggle("minimized");
});
