let amigos = [];

/**
 * Agrega un nuevo amigo validando duplicados y entradas vacías.
 */
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombreAmigo = input.value.trim();

  if (nombreAmigo === "") {
    alert("⚠️ Por favor, inserte un nombre válido.");
    return;
  }

  if (amigos.includes(nombreAmigo)) {
    alert("⚠️ Ese nombre ya fue agregado.");
    input.value = "";
    return;
  }

  amigos.push(nombreAmigo);
  input.value = "";
  mostrarListaAmigos();
}

/**
 * Muestra la lista actualizada de amigos en el DOM.
 */
function mostrarListaAmigos() {
  const listaAmigos = document.getElementById("listaAmigos");
  listaAmigos.innerHTML = "";

  amigos.forEach((amigo, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${amigo}`;
    listaAmigos.appendChild(li);
  });
}

/**
 * Sortea un amigo de la lista y muestra el resultado.
 */
function sortearAmigo() {
  const cantidadAmigos = amigos.length;
  const resultadoHTML = document.getElementById("resultado");

  if (cantidadAmigos === 0) {
    alert("⚠️ Primero debes añadir al menos un nombre.");
    return;
  }

  const indice = Math.floor(Math.random() * cantidadAmigos);
  const amigoSecreto = amigos[indice];

  resultadoHTML.innerHTML = `🎉 El amigo secreto es: <strong>${amigoSecreto}</strong>`;
}

/**
 * Reinicia todo el juego: lista y resultado.
 */
function reiniciarJuego() {
  amigos = [];
  document.getElementById("listaAmigos").innerHTML = "";
  document.getElementById("resultado").innerHTML = "";
  document.getElementById("amigo").value = "";
}

/**
 * Permitir añadir con Enter en el input.
 */
document.getElementById("amigo").addEventListener("keyup", function(event) {
  if (event.key === "Enter") {
    agregarAmigo();
  }
});
