const url = "http://127.0.0.1:5000/prendas";


fetch(url, {
    method: "GET",
    headers: {
        "Authorization": "Bearer tienda123"
    }
})
.then(response => response.json())
.then(prendas => {

    const tbody = document.querySelector("#tablaPrendas tbody");


    prendas.forEach(prenda => {

        const fila = document.createElement("tr");


        fila.innerHTML = `
            <td>${prenda._id}</td>
            <td>${prenda.nombre}</td>
            <td>${prenda.marca}</td>
            <td>${prenda.precio}</td>
            <td>${prenda.cantidad}</td>
        `;


        tbody.appendChild(fila);

    });

})
.catch(error => {

    console.error("Error al consumir la API:", error);

});