import { guardarReservas } from "./storage.js";

let reservas = [];

const contenedorReservas = document.getElementById("reservas");
const totalHTML = document.getElementById("total");

export const agregarReserva = (servicio) => {
  reservas.push(servicio);
  guardarReservas(reservas);
  renderReservas();
};

export const renderReservas = () => {
  contenedorReservas.innerHTML = "";

  reservas.forEach(servicio => {
    contenedorReservas.innerHTML += `
      <p>${servicio.nombre}</p>
    `;
  });

  totalHTML.textContent = "Total turnos: " + reservas.length;
};

export const cargarReservasDesdeStorage = () => {
  const data = localStorage.getItem("reservas");

  if (data) {
    reservas = JSON.parse(data);
    renderReservas();
  }
};
