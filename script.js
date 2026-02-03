// SIMULADOR DE AHORRO CON VENTANAS EMERGENTES
// Todo se maneja con prompt y alert

// Array para guardar todas las simulaciones
let todosLosAhorros = [];

// Funcion principal que inicia todo
function empezarSimulador() {
    alert("Bienvenido al Simulador de Ahorro");

    let quiereCalcular = confirm("¿Quieres calcular cuánto puedes ahorrar?");

    // Ver si el usuario quiere continuar
    if (!quiereCalcular) {
        alert("Hasta luego! Vuelve cuando quieras calcular tu ahorro.");
        return;
    }

    // Llamar a la funcion que hace el cálculo
    calcularAhorro();
}

// Funcion que calcula el ahorro
function calcularAhorro() {
    // Pedir el nombre
    let nombre = prompt("Primero, dime tu nombre:");

    // Validar que haya ingresado nombre
    if (!nombre || nombre.trim() === "") {
        alert("Debes ingresar tu nombre para continuar");
        calcularAhorro();
        return;
    }

    alert("Hola " + nombre + ", vamos a calcular tu ahorro.");

    // Pedir el monto mensual
    let montoTexto = prompt(nombre + ", ¿cuánto dinero puedes ahorrar cada mes? (Ejemplo: 500, 1000, 1500)");
    let monto = Number(montoTexto);

    // Validar que sea un número válido
    if (isNaN(monto) || monto <= 0) {
        alert("Por favor, ingresa un número mayor a 0");
        calcularAhorro();
        return;
    }

    // Pedir la cantidad de meses
    let mesesTexto = prompt("¿Por cuántos meses quieres ahorrar " + monto + " cada mes? (Recomendado: entre 3 y 24 meses)");
    let meses = Number(mesesTexto);

    // Validar los meses
    if (isNaN(meses) || meses < 1 || meses > 60) {
        alert("Por favor, ingresa un número de meses entre 1 y 60");
        calcularAhorro();
        return;
    }

    // Llamar a funcion que hace el cálculo total
    let resultado = calcularTotal(monto, meses);

    // Mostrar el resultado
    mostrarResultado(nombre, monto, meses, resultado);

    // Preguntar si quiere ver más opciones
    preguntarOpciones(nombre);
}

// Funcion que calcula el total (con ciclo)
function calcularTotal(montoMensual, cantidadMeses) {
    let total = 0;

    // Sumar mes por mes
    for (let i = 1; i <= cantidadMeses; i++) {
        total = total + montoMensual;
        console.log("Mes " + i + ": $" + montoMensual + " - Total acumulado: $" + total);
    }

    return total;
}

// Funcion que muestra el resultado
function mostrarResultado(nombre, monto, meses, total) {
    let mensaje = "FELICIDADES " + nombre.toUpperCase() + "!\n\n";
    mensaje += "RESULTADO DE TU AHORRO:\n\n";
    mensaje += "Ahorro mensual: $" + monto + "\n";
    mensaje += "Periodo: " + meses + " meses\n";
    mensaje += "Total ahorrado: $" + total + "\n\n";
    mensaje += "Si invirtieras ese dinero con un 5% anual,\n";
    mensaje += "en un año tendrías: $" + (total * 1.05).toFixed(2);

    alert(mensaje);

    // Guardar en el array
    let nuevoAhorro = {
        nombre: nombre,
        monto: monto,
        meses: meses,
        total: total,
        fecha: new Date().toLocaleDateString()
    };

    todosLosAhorros.push(nuevoAhorro);
    console.log("Ahorro guardado en el array:", nuevoAhorro);
}

// Funcion que pregunta por más opciones
function preguntarOpciones(nombre) {
    let opcion = prompt(nombre + ", ¿qué te gustaría hacer ahora?\n\n" +
        "1. Hacer otra simulación\n" +
        "2. Ver mi historial de ahorros\n" +
        "3. Ver estadísticas\n" +
        "4. Salir\n\n" +
        "Escribe el número de la opción (1, 2, 3 o 4):");

    // Condicional con switch
    switch (opcion) {
        case "1":
            calcularAhorro();
            break;

        case "2":
            mostrarHistorial();
            break;

        case "3":
            mostrarEstadisticas();
            break;

        case "4":
            alert("Gracias por usar el simulador, " + nombre + "! Vuelve pronto!");
            break;

        default:
            alert("Opción no válida. Vamos a intentarlo de nuevo.");
            preguntarOpciones(nombre);
    }
}

// Funcion que muestra el historial
function mostrarHistorial() {
    // Verificar si hay historial
    if (todosLosAhorros.length === 0) {
        alert("Aún no tienes simulaciones en tu historial.");
        let quiereCalcular = confirm("¿Te gustaría hacer tu primera simulación?");
        if (quiereCalcular) {
            calcularAhorro();
        }
        return;
    }

    let mensajeHistorial = "TU HISTORIAL DE AHORROS:\n\n";

    // Recorrer todo el array
    for (let i = 0; i < todosLosAhorros.length; i++) {
        let ahorro = todosLosAhorros[i];
        mensajeHistorial += "Simulación " + (i + 1) + ":\n";
        mensajeHistorial += "Nombre: " + ahorro.nombre + "\n";
        mensajeHistorial += "Mensual: $" + ahorro.monto + "\n";
        mensajeHistorial += "Meses: " + ahorro.meses + "\n";
        mensajeHistorial += "Total: $" + ahorro.total + "\n";
        mensajeHistorial += "Fecha: " + ahorro.fecha + "\n\n";
    }

    mensajeHistorial += "Total de simulaciones: " + todosLosAhorros.length;

    alert(mensajeHistorial);

    // Mostrar también en consola
    console.log("HISTORIAL COMPLETO");
    for (let ahorro of todosLosAhorros) {
        console.log(ahorro);
    }

    preguntarOpciones(todosLosAhorros[0].nombre);
}

// Funcion que muestra estadísticas
function mostrarEstadisticas() {
    if (todosLosAhorros.length === 0) {
        alert("No hay datos para mostrar estadísticas.");
        return;
    }

    let totalGeneral = 0;
    let sumaMensual = 0;
    let maximoAhorro = 0;

    // Calcular estadísticas
    for (let i = 0; i < todosLosAhorros.length; i++) {
        totalGeneral += todosLosAhorros[i].total;
        sumaMensual += todosLosAhorros[i].monto;

        // Encontrar el máximo ahorro
        if (todosLosAhorros[i].total > maximoAhorro) {
            maximoAhorro = todosLosAhorros[i].total;
        }
    }

    let promedioMensual = sumaMensual / todosLosAhorros.length;

    let mensajeEstadisticas = "ESTADISTICAS DE TUS AHORROS:\n\n";
    mensajeEstadisticas += "Total de simulaciones: " + todosLosAhorros.length + "\n";
    mensajeEstadisticas += "Ahorro mensual promedio: $" + promedioMensual.toFixed(2) + "\n";
    mensajeEstadisticas += "Total general ahorrado: $" + totalGeneral + "\n";
    mensajeEstadisticas += "Mayor ahorro calculado: $" + maximoAhorro;

    alert(mensajeEstadisticas);
    preguntarOpciones(todosLosAhorros[0].nombre);
}

// Funcion que simula un ejemplo
function mostrarEjemplo() {
    let verEjemplo = confirm("¿Te gustaría ver un ejemplo de cómo funciona?");

    if (verEjemplo) {
        alert("EJEMPLO RAPIDO:\n\n" +
            "1. Nombre: Juan\n" +
            "2. Ahorro mensual: $1000\n" +
            "3. Meses: 12\n\n" +
            "RESULTADO:\n" +
            "Total ahorrado: $12,000\n\n" +
            "Así de fácil funciona. Ahora te toca a ti!");
    }
}

// Iniciar automáticamente cuando se carga la página
document.addEventListener("DOMContentLoaded", function () {
    console.log("Página cargada. Iniciando simulador...");

    // Pequeña pausa para que cargue todo
    setTimeout(function () {
        mostrarEjemplo();
        empezarSimulador();
    }, 1000);
});
