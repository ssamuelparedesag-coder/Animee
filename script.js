// creamos una funcion para comprobar la respuesta es correcta

function comprobarRespuesta() {
    //obtenemos el valor del input con id respuestal
let respuesta = document.getElementById("respuesta").value;

    // comprobamos si la respuesta es correcta
    if(respuesta.toLowerCase() == "Goku") {
    alert("¡Correcto! La respuesta es Goku.");


    // cambiamos el texto del resultado
    document.getElementById("resultado").textContent =
    "Felicitaciones, has acertado la respuesta.";
    }
    else{
    //mostramos un mensaje de error si la respueta es incorrecta
    alert("Incorrecto. La respuesta coerrecta es Goku.");

    // cambiamos el texto del resultado
    document.getElementById("resultado").textContent = "No no estas mal, deberias de ver mas anime."; 

    } 

}