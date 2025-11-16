var display = document.getElementById('display')
var btns = document.querySelectorAll('.btn'); //calculadora com 17 posicoes
var aux = ""
let mousePressedBtn = null;


btns.forEach((element, index) => {
  // Agora você tem os dois!
  console.log("Índice:", index);
});


function pressed(num){
    aux += num
    display.textContent = aux
}

function clearAll(){
    aux = ""
    display.textContent = ""
}

function backspace(){
    len = aux.length
    display.textContent = aux.slice(0, len - 1)
    aux = display.textContent
}

function calculate(){

    display.textContent = eval(aux)
    aux = display.textContent
}


document.addEventListener('mousedown', function(event){

    if (event.target.classList.contains('btn')){
        mousePressedBtn = event.target

        mousePressedBtn.style.backgroundImage = "linear-gradient(gray, red)"
    }

})

document.addEventListener('mouseup', function(event){

        if (event.target.classList.contains('btn')){
        mousePressedBtn = event.target

        mousePressedBtn.style.backgroundImage = ""
    }

})
