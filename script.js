const input = document.getElementById("input");
const contenedorDeLista = document.getElementById("contenedorDeLista");

function agregarTarea() {
  if (input.value === "") {
    alert("La tarea esta vacia");
  } else {
    let li = document.createElement("li");
    li.innerHTML = input.value;
    contenedorDeLista.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  input.value = "";
  guardarDatos();
}

contenedorDeLista.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("check");
      guardarDatos();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      guardarDatos();
    }
  },
  false
);

function guardarDatos() {
  localStorage.setItem("datosTareas", contenedorDeLista.innerHTML);
}

function mostrarLista() {
  contenedorDeLista.innerHTML = localStorage.getItem("datosTareas");
}
mostrarLista();
