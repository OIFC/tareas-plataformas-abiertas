const url = "http://127.0.0.1:5000/ventas";


fetch(url, {
    method: "GET",
    headers: {
        "Authorization": "Bearer tienda123"
    }
})
.then(response => response.json())
.then(ventas => {

    console.log(ventas);

    const tbody = document.querySelector("#tablaVentas tbody");


    ventas.forEach(venta => {

        const fila = document.createElement("tr");


        fila.innerHTML = `
            <td>${venta._id}</td>
            <td>${venta.cliente}</td>
            <td>${venta.prenda}</td>
            <td>${venta.cantidad}</td>
            <td>${venta.total}</td>
        `;


        tbody.appendChild(fila);

    });

})
.catch(error => {

    console.error("Error al consumir la API:", error);

});