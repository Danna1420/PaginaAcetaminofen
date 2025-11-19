function openTab(tabName) {
    // Quitar la clase "active" de los contenidos
    const contents = document.querySelectorAll(".tab-content");
    contents.forEach(c => c.classList.remove("active"));

    // Quitar "active" de los botones
    const buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(b => b.classList.remove("active"));

    // Mostrar el contenido seleccionado
    document.getElementById(tabName).classList.add("active");

    // Activar el botón clicado
    event.target.classList.add("active");
}