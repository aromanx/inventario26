class Producto {
  constructor(nombre, cantidad, precio, imagen) {
    this.nombre = nombre;
    this.cantidad = cantidad;
    this.precio = precio;
    this.imagen = imagen;
  }

  get subtotal() {
    return this.cantidad * this.precio;
  }

  set cambiarCantidad(nuevaCantidad) {
    this.cantidad = nuevaCantidad;
  }

  set cambiarPrecio(nuevoPrecio) {
    this.precio = nuevoPrecio;
  }

  set cambiarImagen(nuevaImagen) {
    this.imagen = nuevaImagen;
  }
}

let productos = JSON.parse(localStorage.getItem("productos")) || [];

function guardar() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

function agregarProducto() {
  let p = new Producto(
    document.getElementById("nombre").value,
    parseInt(document.getElementById("cantidad").value),
    parseFloat(document.getElementById("precio").value),
    document.getElementById("imagen").value
  );

  productos.push(p);
  guardar();
  mostrar();
}

function mostrar() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  productos.forEach((p, i) => {
    lista.innerHTML += `
      <li>
        ${p.nombre} - Cantidad: ${p.cantidad} - Precio: $${p.precio} - Subtotal: $${p.subtotal}
        <br>
        <img src="${p.imagen}" width="50">
      </li>
    `;
  });
}

function imprimir() {
  window.print();
}

mostrar();