// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


let amigos = []

function agregarAmigo() {
    let input = document.getElementById('amigo');
    const nombre = input.value.trim()
    if (nombre !== "") {
        amigos.push(nombre);
        input.value = ""
        mostrarAmigos()    
    } else {
        alert("Por favor, inserte un nombre")
    }
}

function mostrarAmigos() {
    const lista =  document.getElementById('listaAmigos')
    lista.innerHTML = ""

    amigos.forEach (amigo => {
        lista.innerHTML += `<li>${amigo}</li>`;
    });
}

function sortearAmigo() {
    if (amigos.length === 0 ) {
        document.getElementById('resultado').innerHTML = '<li>No hay amigos para sortear</li>'
        return
    }
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoAleatorio = amigos[indiceAleatorio];

    document.getElementById('listaAmigos').removeAttribute('disabled');
    document.getElementById('resultado').innerHTML = `<li>El amigo sorteado es ${amigoAleatorio}</li>`

}