const url = "http://127.0.0.1:5000/usuarios";


fetch(url, {
    method: "GET",
    headers: {
        "Authorization": "Bearer tienda123"
    }
})
.then(response => response.json())
.then(usuarios => {

    console.log(usuarios);

    const tbody = document.querySelector("#tablaUsuarios tbody");


    usuarios.forEach(usuario => {

        const fila = document.createElement("tr");


        fila.innerHTML = `
            <td>${usuario._id}</td>
            <td>${usuario.nombre}</td>
            <td>${usuario.correo}</td>
            <td>${usuario.telefono}</td>
        `;


        tbody.appendChild(fila);

    });

})
.catch(error => {

    console.error("Error al consumir la API:", error);

});