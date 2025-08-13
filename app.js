// El principal objetivo de este desafío es fortalecer tus 
// habilidades en lógica de programación. Aquí deberás desarrollar 
// la lógica para resolver el problema.

// Lista para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    amigos.push(nombre);
    input.value = ""; // Limpiar el campo
    mostrarLista();
}

// Función para mostrar la lista de amigos en el HTML
function mostrarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = ""; // Limpiar la lista antes de actualizar

    amigos.forEach((amigo) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo aleatoriamente y mostrarlo en la página
function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = ""; // Limpiar resultados anteriores

    if (amigos.length === 0) {
        alert("Agrega al menos un amigo antes de sortear.");
        return;
    }

    // Selecciona un índice aleatorio
    const indice = Math.floor(Math.random() * amigos.length);
    const nombreSorteado = amigos[indice];

    // Muestra el nombre sorteado en la lista de resultados
    const li = document.createElement('li');
    li.textContent = `El amigo secreto es: ${nombreSorteado}`;
    resultado.appendChild(li);
}
