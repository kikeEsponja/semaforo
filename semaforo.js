let rojo = document.getElementById('rojo');
let amarillo = document.getElementById('amarillo');
let verde = document.getElementById('verde');

function ciclo(){
    verde.style.background = '#0f0';
    setTimeout(() => {
        verde.style.background = '#070';
        amarillo.style.background = '#ff0';
        setTimeout(() => {
            amarillo.style.background = '#770';
            rojo.style.background = '#f00';
            setTimeout(() => {
                rojo.style.background = '#700';
            }, 1500);
        }, 2000);
    }, 2000);
}

document.addEventListener('DOMContentLoaded', () => {
    ciclo();
    setInterval(ciclo, 6000);
});