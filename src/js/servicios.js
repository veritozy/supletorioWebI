import servicios from "../data/servicios.json";
import { agregarReserva } from "./reservas.js";

const contenedor = document.getElementById("servicios");

export const mostrarServicios = () => {
  contenedor.innerHTML = "";

  servicios.forEach(servicio => {
    const card = document.createElement("div");
    card.className = "bg-white p-4 rounded shadow";

    card.innerHTML = `
      <h3 class="font-bold">${servicio.nombre}</h3>
      <p>Categoría: ${servicio.categoria}</p>
      <p>Duración: ${servicio.duracion} min</p>
      <p>Cupos disponibles: ${servicio.cupos}</p>
      <button
        class="mt-2 px-3 py-1 bg-indigo-500 text-white rounded disabled:bg-gray-400"
        ${servicio.cupos === 0 ? "disabled" : ""}
      >
        Reservar turno
      </button>
    `;

    const boton = card.querySelector("button");

    boton.addEventListener("click", () => {
      agregarReserva(servicio);
    });

    contenedor.appendChild(card);
  });
};
