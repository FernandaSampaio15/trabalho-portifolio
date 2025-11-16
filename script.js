var btn = document.getElementById("btn-contato");

btn.addEventListener("click", email);

function email(){
    window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=seuemail@exemplo.com&su=Contato%20de%20trabalho",
        "_blank"
    );
}

const form = document.getElementById("meuFormulario");
const feedback = document.getElementById("feedback");

form.addEventListener("submit",function(event) {
  event.preventDefault();
  enviarFormulario();
});

function enviarFormulario(){
    // Variáveis
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Caso 1 inválido
    if(nome === "" || email === "" || mensagem === "") {
        feedback.textContent = "Por favor, preencha todos os campos";
        feedback.style.color = "red";
        return
    }

    // Caso 2 inválido
    const emailValido = /\S+@\S+\.\S+/.test(email);
    if (!emailValido) {
        feedback.textContent = "Digite um email válido.";
        feedback.style.color = "red";
        return;
    }

    // Caso válido
    feedback.textContent = "Mensagem enviada com sucesso";
    feedback.style.color = "green";

    form.reset();
}

let map;

function initMap() {
    // 1. Defina as coordenadas do local. (Exemplo: São Paulo)
    // Para centralizar o mapa em outro lugar, altere estes valores.
    const centerCoords = { lat: -10.947247, lng: -37.073082 }; 

    map = new google.maps.Map(document.getElementById("map"), {
        center: centerCoords,
        zoom: 12, 
    });

    new google.maps.Marker({
        position: centerCoords,
        map: map,
        title: "Aqui me Encontro!",
    });
}