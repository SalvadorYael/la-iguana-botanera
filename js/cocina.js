function mostrar(){
    let div = document.getElementById("pedidos");
    div.innerHTML = "";

    let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

    pedidos.filter(p=>p.estado==="pendiente")
    .forEach(p=>{
        div.innerHTML += `
        <div class="card">
            <h3>Mesa ${p.mesa}</h3>
            <p><strong>Cliente:</strong> ${p.cliente}</p>
            <p><strong>Mesero:</strong> ${p.mesero}</p>
            ${p.productos.map(prod=>`<p>${prod.nombre}</p>`).join("")}
        </div>`;
    });
}

setInterval(mostrar,2000);