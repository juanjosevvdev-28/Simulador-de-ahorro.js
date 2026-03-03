// ==========================
// SIMULADOR FUNCIONAL
// ==========================

const STORAGE_KEY = "ahorros_simulador";
let todosLosAhorros = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Esperar que cargue el DOM
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("formAhorro");
    const resultado = document.getElementById("resultado");
    const listaHistorial = document.getElementById("listaHistorial");

    // ---- Calcular ----
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const monto = parseFloat(document.getElementById("monto").value);
        const meses = parseInt(document.getElementById("meses").value);

        if (!nombre || isNaN(monto) || isNaN(meses)) {
            resultado.innerHTML = "<div class='alert alert-danger'>Datos inválidos</div>";
            return;
        }

        const total = monto * meses;

        resultado.innerHTML = `
            <div class="alert alert-success">
                <strong>${nombre}</strong>, ahorrarás 
                <strong>$${total.toLocaleString()}</strong>
            </div>
        `;

        const nuevo = {
            nombre,
            monto,
            meses,
            total,
            fecha: new Date().toLocaleDateString()
        };

        todosLosAhorros.push(nuevo);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todosLosAhorros));

        form.reset();
    });

    // ---- Ver historial ----
    document.getElementById("btnHistorial").addEventListener("click", function () {

        if (todosLosAhorros.length === 0) {
            listaHistorial.innerHTML = "<p>No hay datos guardados.</p>";
            return;
        }

        let html = "<h4>Historial</h4>";

        todosLosAhorros.forEach((a, i) => {
            html += `
                <div>
                    ${i + 1}. ${a.nombre} - $${a.total.toLocaleString()} (${a.fecha})
                </div>
            `;
        });

        listaHistorial.innerHTML = html;
    });

    // ---- Limpiar ----
    document.getElementById("btnLimpiar").addEventListener("click", function () {

        todosLosAhorros = [];
        localStorage.removeItem(STORAGE_KEY);
        listaHistorial.innerHTML = "";
        resultado.innerHTML = "";

        alert("Historial eliminado");
    });

});