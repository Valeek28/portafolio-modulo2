console.log("Fronted cargado correctamente")

const productos = [
    {
        id: 1,
        nombre: "Calendario Gatitos 2026",
        precio: 5000,
        imagen: "assets/img/productos/Calendario-2026.jpg",
        descripcion: "Calendario hecho a mano con ilustraciones de gatitos."
    },
    {
        id: 2,
        nombre: "Timbre escritorio + tinta de recarga",
        precio: 12600,
        imagen: "assets/img/productos/Timbre-tinta.jpg",
        descripcion: "Pack timbre + tinta de alta duración."
    },
    {
        id: 3,
        nombre: "Set 4 stickers",
        precio: 800,
        imagen: "assets/img/productos/Stickers.jpg",
        descripcion: "Stickers ilustrados a todo color."
    }
];



        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


        const tbody = document.getElementById("carrito-body");
        const msgVacio = document.getElementById("carrito-vacio");
        const tabla = document.querySelector(".tabla-carrito");

        function renderCarrito() {
    
        tbody.innerHTML = "";

        if (!carrito || carrito.length === 0) {        
        tabla.style.display = "none";
        msgVacio.style.display = "block";
        return;
     }


        tabla.style.display = "table";
        msgVacio.style.display = "none";

        carrito.forEach((item, index) => {
        const tr = document.createElement("tr");

        const tdProducto = document.createElement("td");
        tdProducto.textContent = item.nombre;

        const tdPrecio = document.createElement("td");
        tdPrecio.textContent = "$" + item.precio;

        const tdCantidad = document.createElement("td");
        tdCantidad.textContent = item.cantidad;

        const tdSubtotal = document.createElement("td");
        tdSubtotal.textContent = "$" + (item.precio * item.cantidad);

        const tdAcciones = document.createElement("td");
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.classList.add("btn-eliminar");
        btnEliminar.addEventListener("click", () => {
            carrito.splice(index, 1);                 
            localStorage.setItem("carrito", JSON.stringify(carrito));
            renderCarrito();                         
        });

        tdAcciones.appendChild(btnEliminar);

        tr.appendChild(tdProducto);
        tr.appendChild(tdPrecio);
        tr.appendChild(tdCantidad);
        tr.appendChild(tdSubtotal);
        tr.appendChild(tdAcciones);

        tbody.appendChild(tr);
        });
    }


        renderCarrito();
