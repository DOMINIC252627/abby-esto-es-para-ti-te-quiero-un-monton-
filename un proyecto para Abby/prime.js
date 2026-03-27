// --- BASE DE DATOS LOCAL ---
const frases = [
    "¡Eres capaz de lograr cosas increíbles!",
    "El éxito es la suma de pequeños esfuerzos diarios.",
    "No cuentes los días, haz que los días cuenten.",
    "Tu único límite eres tú mismo."
];

// --- ACTUALIZAR AGENDA AL CARGAR ---
function actualizarAgenda() {
    const indice = new Date().getDate() % frases.length;
    document.getElementById('frase-hoy').innerText = `"${frases[indice]}"`;
    
    // Aquí podrías poner una lista de tus canciones favoritas
    const miMusica = [
        {nombre: "Perfect - Ed Sheeran", link: "https://open.spotify.com/track/0VjIj97vR3Ymc6mC95YGbA"},
        {nombre: "Blinding Lights - The Weeknd", link: "https://open.spotify.com/track/0VjIj97vR3Ymc6mC95YGbA"}
    ];
    const cancionHoy = miMusica[new Date().getDay() % miMusica.length];
    document.getElementById('musica-hoy').innerText = cancionHoy.nombre;
    document.getElementById('link-musica').href = cancionHoy.link;
}

// --- GESTIÓN DE ALARMAS ---
let alarmas = [];

function agregarAlarma() {
    const texto = document.getElementById('recordatorio-texto').value;
    const hora = document.getElementById('recordatorio-hora').value;

    if (!texto || !hora) return alert("Completa los campos");

    const nuevaAlarma = { texto, hora, id: Date.now() };
    alarmas.push(nuevaAlarma);
    renderAlarmas();
}

function renderAlarmas() {
    const div = document.getElementById('lista-alarmas');
    div.innerHTML = alarmas.map(a => `
        <div class="archive-item">
            <strong style="color: var(--primary)">${a.hora}</strong>
            <p>${a.texto}</p>
            <button onclick="eliminarAlarma(${a.id})" class="delete-btn">✕</button>
        </div>
    `).join('');
}

function eliminarAlarma(id) {
    alarmas = alarmas.filter(a => a.id !== id);
    renderAlarmas();
}

// Ejecutar al iniciar
actualizarAgenda();
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(err => console.log('Error:', err));
  });
}