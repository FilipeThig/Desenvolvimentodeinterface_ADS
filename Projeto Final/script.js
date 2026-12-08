// Mostrar e esconder a foto de cada cantor ao clicar no nome
const itens = document.querySelectorAll("ol li");

itens.forEach((item) => {
  const foto = item.querySelector("img");
  if (!foto) return;

  // Começa com a foto escondida
  foto.hidden = true;

  // Acessibilidade: o item funciona como um botão (mouse e teclado)
  item.tabIndex = 0;
  item.setAttribute("role", "button");
  item.setAttribute("aria-expanded", "false");

  function alternarFoto() {
    foto.hidden = !foto.hidden;
    item.setAttribute("aria-expanded", String(!foto.hidden));
  }

  item.addEventListener("click", alternarFoto);

  item.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      alternarFoto();
    }
  });
});
