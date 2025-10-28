let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let btnLimpiar = document.getElementById("btnLimpiar")

// ctx.beginPath(); //comienza una figura
// ctx.strokeStyle = "red"; //Define el color de la linea
// ctx.moveTo(200, 400); //mueve el "lapiz" a una posicion sin dibujar
// ctx.lineTo(200, 400); //Dibuja una linea segun las cordenadas
// ctx.stroke();

// Funciones

function dibujarPunto(x, y) {
    ctx.fillStyle = "blue";
    ctx.fillRect(x, y, 10, 10);
}

btnLimpiar.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
})

canvas.addEventListener("click", (e) => {
    let posicionX = 0;
    let posicionY = 0;


    for (let index = 0; index < 500; index++) {
        setTimeout(() => {
            dibujarPunto(posicionX, posicionY)
            posicionX++
            ctx.clearRect(posicionX - 10, posicionY, 10, 10)
        }, 2000)
    }


})
