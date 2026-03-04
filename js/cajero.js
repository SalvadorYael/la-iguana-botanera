function mostrar(){
    let div=document.getElementById("cuentas");
    div.innerHTML="";

    let pedidos=JSON.parse(localStorage.getItem("pedidos"))||[];

    pedidos.forEach((p,index)=>{
        if(p.estado==="pendiente"){
            div.innerHTML+=`
            <div class="card">
                <h3>Mesa ${p.mesa}</h3>
                <p><strong>Cliente:</strong> ${p.cliente}</p>
                <p><strong>Mesero:</strong> ${p.mesero}</p>
                <p><strong>Total:</strong> $${p.total}</p>
                <button onclick="cobrar(${index})">Cobrar</button>
            </div>`;
        }
    });
}

function cobrar(i){
    let pedidos=JSON.parse(localStorage.getItem("pedidos"))||[];
    pedidos[i].estado="pagado";
    localStorage.setItem("pedidos",JSON.stringify(pedidos));
    alert("Cuenta pagada");
}

setInterval(mostrar,2000);