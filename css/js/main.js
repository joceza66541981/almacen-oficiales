import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db } from "./firebase-init.js";

// Tema claro/oscuro
const themeToggle = document.getElementById('theme-toggle');
themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('dark-mode', document.body.classList.contains('dark-mode'));
  themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

if (localStorage.getItem('dark-mode') === 'true') {
  document.body.classList.add('dark-mode');
  if (themeToggle) themeToggle.textContent = '☀️';
}

// Cargar estadísticas
async function cargarEstadisticas() {
  try {
    const entregasSnap = await getDocs(collection(db, "entregas"));
    const devolucionesSnap = await getDocs(collection(db, "devoluciones"));

    const kitsEntregados = entregasSnap.size * 10;
    const kitsDevueltos = devolucionesSnap.docs.reduce((sum, doc) => sum + doc.data().kits, 0);
    const kitsEnUso = kitsEntregados - kitsDevueltos;

    document.getElementById("en-almacen").textContent = 200 - kitsEnUso;
    document.getElementById("entregados").textContent = kitsEntregados;
    document.getElementById("devueltos").textContent = kitsDevueltos;
  } catch (e) {
    console.error("Error al cargar datos:", e);
  }
}

if (document.getElementById("en-almacen")) {
  cargarEstadisticas();
}