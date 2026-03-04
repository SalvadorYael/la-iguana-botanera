let pedidoActual = [];
let total = 0;

window.addEventListener("DOMContentLoaded", generarMenu);

function generarMenu() {
    const contenedor = document.getElementById("menuCompleto");
    contenedor.innerHTML = "";

    const categorias = [...new Set(productos.map(p => p.categoria))];

    categorias.forEach(cat => {
        const seccion = document.createElement("div");
        seccion.classList.add("seccion");

        const titulo = document.createElement("h3");
        titulo.textContent = cat.toUpperCase();
        seccion.appendChild(titulo);

        productos.filter(p => p.categoria === cat)
        .forEach(p => {

            const item = document.createElement("div");
            item.classList.add("item");

            const texto = document.createElement("span");
            texto.textContent = `${p.nombre} - $${p.precio}`;

            const boton = document.createElement("button");
            boton.textContent = "Agregar";
            boton.addEventListener("click", () => agregarProducto(p));

            item.appendChild(texto);
            item.appendChild(boton);
            seccion.appendChild(item);
        });

        contenedor.appendChild(seccion);
    });
}

function agregarProducto(producto){
    pedidoActual.push(producto);
    mostrarPedido();
    calcularTotal();
}

function mostrarPedido(){
    const div = document.getElementById("pedidoActual");
    div.innerHTML = "";

    pedidoActual.forEach((p,index)=>{
        const item = document.createElement("div");
        item.classList.add("item");

        item.innerHTML = `
            <span>${p.nombre}</span>
            <button onclick="eliminarProducto(${index})">X</button>
        `;

        div.appendChild(item);
    });
}

function eliminarProducto(index){
    pedidoActual.splice(index,1);
    mostrarPedido();
    calcularTotal();
}

function calcularTotal(){

    let bebidas = pedidoActual.filter(p => p.categoria === "bebida").length;

    let botanasNormales = pedidoActual.filter(p =>
        ["caldo","tostada","antojo"].includes(p.categoria)
    ).length;

    let botanasEspeciales = pedidoActual.filter(p =>
        p.categoria === "especial"
    ).length;

    let totalCalculado = 0;

    // 🔹 PAQUETE 60
    let paquetes60 = Math.min(bebidas, botanasNormales);
    totalCalculado += paquetes60 * 60;

    // 🔹 PAQUETE 100
    let paquetes100 = Math.min(bebidas - paquetes60, botanasEspeciales);
    totalCalculado += paquetes100 * 100;

    // Contadores de lo usado en paquetes
    let usadasBebidas = paquetes60 + paquetes100;
    let usadasNormales = paquetes60;
    let usadasEspeciales = paquetes100;

    pedidoActual.forEach(p => {

        // BEBIDAS
        if(p.categoria === "bebida"){
            if(usadasBebidas > 0){
                usadasBebidas--;
            }else{
                totalCalculado += p.precio;
            }
        }

        // BOTANAS NORMALES
        else if(["caldo","tostada","antojo"].includes(p.categoria)){
            if(usadasNormales > 0){
                usadasNormales--;
            }else{
                totalCalculado += p.precio;
            }
        }

        // BOTANAS ESPECIALES
        else if(p.categoria === "especial"){
            if(usadasEspeciales > 0){
                usadasEspeciales--;
            }else{
                totalCalculado += p.precio;
            }
        }

        // PROMOS (SIEMPRE SE SUMAN COMPLETAS)
        else if(p.categoria === "promo"){
            totalCalculado += p.precio;
        }

        // EXTRAS
        else if(p.categoria === "extra"){
            totalCalculado += p.precio;
        }

        // CUALQUIER OTRA COSA
        else{
            totalCalculado += p.precio;
        }

    });

    total = totalCalculado;
    document.getElementById("total").textContent = total;
}

function enviarPedido(){

    let meseroNombre = document.getElementById("meseroNombre").value.trim();
    let clienteNombre = document.getElementById("clienteNombre").value.trim();
    let mesa = document.getElementById("mesa").value;

    if(!meseroNombre || !clienteNombre || !mesa){
        alert("Completa todos los datos");
        return;
    }

    if(pedidoActual.length === 0){
        alert("Agrega al menos un producto");
        return;
    }

    let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

    pedidos.push({
        mesero: meseroNombre,
        cliente: clienteNombre,
        mesa: mesa,
        productos: pedidoActual,
        total: total,
        estado: "pendiente"
    });

    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    alert("Pedido enviado correctamente");

    pedidoActual = [];
    total = 0;

    mostrarPedido();
    document.getElementById("total").textContent = 0;
}