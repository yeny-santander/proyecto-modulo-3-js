// 1. Datos organizados con Objetos y Métodos (Uso de 'this')
const productos = [
    { 
        id: 1, 
        nombre: "Laptop", 
        precio: 800,
        // Método para obtener descripción personalizada
        obtenerInfo: function() {
            return `${this.nombre} (Precio base: $${this.precio})`;
        }
    },
    { 
        id: 2, 
        nombre: "Mouse", 
        precio: 25,
        obtenerInfo: function() { return `${this.nombre} ($${this.precio})`; }
    },
    { 
        id: 3, 
        nombre: "Teclado", 
        precio: 45,
        obtenerInfo: function() { return `${this.nombre} ($${this.precio})`; }
    }
];

// 2. Operaciones matemáticas (Funciones)
const sumarIVA = (precio) => precio * 1.19;
const aplicarDescuento = (precio) => precio > 500 ? precio * 0.90 : precio;

// 3. Función principal de la aplicación
function ejecutarTienda() {
    console.clear();
    console.log("--- BIENVENIDO A LA TIENDA ---");
    
    // Uso de ciclo para mostrar productos usando su propio método
    productos.forEach(p => console.log(`${p.id}. ${p.obtenerInfo()}`));

    let seleccion = prompt("Ingrese el ID del producto o '0' para salir:");

    if (seleccion === "0" || seleccion === null) return alert("Gracias por su visita.");

    let encontrado = productos.find(p => p.id == seleccion);

    if (encontrado) {
        let conDescuento = aplicarDescuento(encontrado.precio);
        let total = sumarIVA(conDescuento);
        
        // Resultado final en consola y alerta
        let mensaje = `Resumen: ${encontrado.nombre}\nTotal con IVA: $${total.toFixed(2)}`;
        console.log(mensaje);
        alert(mensaje);
    } else {
        alert("ID no encontrado.");
        ejecutarTienda(); // Reinicia el proceso
    }
}

// Iniciar
ejecutarTienda();