var btn = document.getElementById("btn-contato");

btn.addEventListener("click", email);

function email(){
    window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=seuemail@exemplo.com&su=Contato%20de%20trabalho",
        "_blank"
    );
}