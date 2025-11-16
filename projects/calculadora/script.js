var tela = document.getElementById("display");
var btns = document.getElementsByClassName("btn")
var input = "";


function pressed(valor) {
    input += valor;
    tela.textContent = input;
}

function clearAll() {
    input = "";
    tela.textContent = "";
}

function backspace() {
    var corte = input.slice(0, -1);
    tela.textContent = corte;
    input = corte;
}

function calculate() {
    var result = eval(input);
    tela.textContent = result;

}

document.addEventListener("keydown", function(event) {
    var tecla = event.key;    
    var btns = document.getElementsByClassName("btn");

    if (["Backspace", "Escape", "Enter"].includes(tecla)) {
        event.preventDefault();
    }

    for (let i = 0; i < btns.length; i++) {
        if (btns[i].textContent === tecla ||
            (tecla === "Enter" && btns[i].textContent === "=") ||
            (tecla === "Escape" && btns[i].textContent === "C") ||
            (tecla === "Backspace" && btns[i].textContent === "<")) {
            btns[i].style.backgroundImage = "linear-gradient(grey, red)";
        }
    }

    if ("0123456789+-*/.".includes(tecla)) {
        pressed(tecla);
    } 
    else if (tecla === "Enter") {
        calculate();
    } 
    else if (tecla === "Backspace") {
        backspace();
    } 
    else if (tecla === "c" || tecla === "C" || tecla === "Escape") {
        clearAll();
    }
});

document.addEventListener("keyup", function(event) {
    var tecla = event.key;    
    var btns = document.getElementsByClassName("btn");

    for (let i = 0; i < btns.length; i++) {
        if (btns[i].textContent === tecla ||
            (tecla === "Enter" && btns[i].textContent === "=") ||
            (tecla === "Escape" && btns[i].textContent === "C") ||
            (tecla === "Backspace" && btns[i].textContent === "<")) {
            btns[i].style.backgroundImage = "linear-gradient(gray, black)";
        }
    }
});


