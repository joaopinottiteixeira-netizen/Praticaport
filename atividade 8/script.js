let contasorte;
let contaazar;



function sorte(){
     let min = 1;
    let max  = 100 ;
    let dif = max - min;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif * aleatorio);

    let mostrar = document.getElementById('resultado');

    if(num > 50){
        contasorte++;

        mostrar.innerHTML = `<p>Sorte: ${contasorte}<img src="https://i.pinimg.com/736x/43/e2/53/43e2535f66bd4a56db2772ce53a4cbf3.jpg">`
    }else{
        contaazar++;
        mostrar.innerHTML = `<p>azar: ${contaazar}<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY7Hsva4WT3fBOW4CpHdjUa5gy8zyAlitWxDZHPqv-HA&s=10">`
    }


}

