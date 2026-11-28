var carrito = [];

function comprar(nombre, precio) {

    precio = Number(precio);

    if (isNaN(precio)) {
        alert("El precio no es válido");
        return;
    }

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    mostrarCompras();
}

function mostrarCompras() {

    var lista = document.getElementById("lista");
    var total = document.getElementById("total");

    lista.innerHTML = "";

    var suma = 0;

    if (carrito.length === 0) {
        lista.textContent = "Todavía no has comprado nada.";
    }

    for (var i = 0; i < carrito.length; i++) {

        var producto = document.createElement("p");

        producto.textContent = carrito[i].nombre + " - $" + carrito[i].precio.toLocaleString("es-CO");

        lista.appendChild(producto);

        suma = suma + carrito[i].precio;
    }

    total.textContent = suma.toLocaleString("es-CO");
}

function vaciarCarrito() {

    carrito = [];
	

    mostrarCompras();
}
