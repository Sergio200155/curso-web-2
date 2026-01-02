/*alert("JavaScript funcionando");
let nombre="Sergio";
alert("Hola "+nombre);*/
function mostrarmensaje(){
    document.getElementById("mensaje").innerText="!Gracias por visitar mi sitio web¡";
    document.getElementById("mensaje").style.color="blue"
}
document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que se recargue la página

    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    let mensaje = document.getElementById("mensaje").value;
    let resultado = document.getElementById("resultado");

    if (nombre === "" || email === "" || mensaje === "") {
        resultado.innerText = "Todos los campos son obligatorios";
        resultado.style.color = "red";
    } else {
        resultado.innerText = "Mensaje enviado correctamente ✅";
        resultado.style.color = "green";
    }
});