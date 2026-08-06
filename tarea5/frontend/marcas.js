const url = "http://127.0.0.1:5000/marcas";


fetch(url, {
    method: "GET",
    headers: {
        "Authorization": "Bearer tienda123"
    }
})
.then(response => response.json())
.then(marcas => {

    console.log(marcas);

    const tbody = document.querySelector("#tablaMarcas tbody");


    marcas.forEach(marca => {

        const fila = document.createElement("tr");


        fila.innerHTML = `
            <td>${marca._id}</td>
            <td>${marca.nombre}</td>
            <td>${marca.pais}</td>
        `;


        tbody.appendChild(fila);

    });

})
.catch(error => {

    console.error("Error al consumir la API:", error);

});