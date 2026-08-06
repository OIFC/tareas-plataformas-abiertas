// URL del endpoint de prendas
const url = "http://127.0.0.1:5000/prendas";

// Consumir la API utilizando fetch()
fetch(url, {
    method: "GET",
    headers: {
        "Authorization": "Bearer tienda123"
    }
})
    .then(response => response.json())
    .then(prendas => {

        console.log(prendas); // Para verificar qué devuelve la API

        // Obtener el cuerpo de la tabla
        const tbody = document.querySelector("#tablaPrendas tbody");

        // Recorrer el arreglo recibido desde la API
        prendas.forEach(prenda => {

            // Crear una fila
            const fila = document.createElement("tr");

            // Agregar los datos de la prenda
            fila.innerHTML = `
                <td>${prenda._id}</td>
                <td>${prenda.nombre}</td>
                <td>${prenda.marca}</td>
                <td>${prenda.precio}</td>
                <td>${prenda.cantidad}</td>
            `;

            // Agregar la fila a la tabla
            tbody.appendChild(fila);

        });

    })
    .catch(error => {

        console.error("Error al consumir la API:", error);

    });