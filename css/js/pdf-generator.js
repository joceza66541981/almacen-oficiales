import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db } from "./firebase-init.js";

window.generarPDFEntrega = async function() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const nombre = document.getElementById("nombre-guarda").value;
  const cedula = document.getElementById("cedula-guarda").value;
  const fechaEntrega = new Date().toLocaleDateString();
  const fechaDevolucion = document.getElementById("fecha-devolucion").value;
  const bolsas = [...document.querySelectorAll('input[type=checkbox]:checked')].map(cb => cb.value);
  const totalKits = bolsas.length * 10;

  doc.setFontSize(16);
  doc.setTextColor(30, 80, 150);
  doc.text("ALMACÉN OFICIALES", 105, 20, null, null, 'center');
  doc.setFontSize(12);
  doc.setTextColor(100, 100, 100);
  doc.text("Control de Inventario de Kits", 105, 30, null, null, 'center');

  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text(`Fecha: ${fechaEntrega}`, 20, 50);
  doc.text(`Bolsas: ${bolsas.join(", ")}`, 20, 60);
  doc.text(`Kits: ${totalKits}`, 20, 70);
  doc.text(`Oficial: ${nombre}`, 20, 80);
  doc.text(`Cédula: ${cedula}`, 20, 90);
  doc.text(`Devolución esperada: ${fechaDevolucion}`, 20, 100);

  doc.text("Firma Oficial: _______________", 20, 130);
  doc.text("Entregado por: _______________", 20, 140);

  doc.save(`ENTREGA_${nombre}.pdf`);

  await addDoc(collection(db, "entregas"), {
    nombre, cedula, bolsas, kits: totalKits, fechaEntrega, fechaDevolucion
  });

  alert("✅ Entrega registrada y PDF generado");
};