import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db } from "./firebase-init.js";

window.registrarDevolucion = async function() {
  const nombre = document.getElementById("nombre-devolucion").value;
  const bolsa = document.getElementById("bolsa-devuelta").value;
  const kits = document.getElementById("kits-devueltos").value;

  await addDoc(collection(db, "devoluciones"), {
    nombre, bolsa, kits, fecha: new Date().toISOString()
  });

  alert("✅ Devolución registrada");
};

window.exportarDevoluciones = async function() {
  const devolucionesSnap = await getDocs(collection(db, "devoluciones"));
  const data = [];

  devolucionesSnap.forEach(doc => {
    const d = doc.data();
    data.push({
      "Oficial": d.nombre,
      "Bolsa": d.bolsa,
      "Kits Devueltos": d.kits,
      "Fecha": new Date(d.fecha).toLocaleDateString()
    });
  });

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Devoluciones");
  XLSX.writeFile(wb, "Devoluciones_AlmacenOficiales.xlsx");
};