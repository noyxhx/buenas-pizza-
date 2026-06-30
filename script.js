let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

window.onload = () => {
atualizar();
};

function moeda(valor){
return valor.toLocaleString("pt-BR",{
style:"currency",
currency:"BRL"
});
}

function adicionar(nome, preco){
carrinho.push({
nome,
preco
});

```
atualizar();
```

}

function remover(i){
carrinho.splice(i,1);
atualizar();
}

function limparCarrinho(){

```
if(carrinho.length === 0){
    return;
}

if(confirm("Deseja limpar o carrinho?")){
    carrinho = [];
    atualizar();
}
```

}

function atualizar(){

```
let lista = document.getElementById("listaCarrinho");

let total = 0;
let html = "";

carrinho.forEach((item,i)=>{

    total += item.preco;

    html += `
    <li>
        ${item.nome} - ${moeda(item.preco)}
        <button onclick="remover(${i})">X</button>
    </li>
    `;
});

lista.innerHTML = html;

document.getElementById("total").innerHTML =
"Total: " + moeda(total);

localStorage.setItem(
    "carrinho",
    JSON.stringify(carrinho)
);
```

}

function enviarWhatsApp(){

```
if(carrinho.length === 0){
    alert("Adicione itens ao carrinho!");
    return;
}

let nome = document.getElementById("nome").value.trim();
let endereco = document.getElementById("endereco").value.trim();
let pagamento = document.getElementById("pagamento").value;
let obs = document.getElementById("obs").value.trim();

if(!nome || !endereco){
    alert("Preencha nome e endereço!");
    return;
}

let total = 0;

let msg = "🍕 PEDIDO BUENAS PIZZA\n\n";

msg += `👤 Nome: ${nome}\n`;
msg += `📍 Endereço: ${endereco}\n`;
msg += `💳 Pagamento: ${pagamento}\n\n`;

msg += "🛒 ITENS:\n";

carrinho.forEach(item=>{

    total += item.preco;

    msg += `• ${item.nome} - ${moeda(item.preco)}\n`;
});

msg += `\n📝 Observações: ${obs || "Nenhuma"}`;

msg += `\n\n💰 Total: ${moeda(total)}`;

if(!confirm("Confirmar pedido?")){
    return;
}

window.open(
    "https://wa.me/5562992681602?text=" +
    encodeURIComponent(msg),
    "_blank"
);

carrinho = [];
atualizar();
```

}
console.log(
"%c🍕 MRP esteve por aqui 🚀",
"font-size:20px;font-weight:bold;color:orange;"
);