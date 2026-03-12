const $cambioInTerruptor =document.getElementById("cambiarInterruptor");
const $cambiarFoco = document.getElementById("cambiarFoco");
const $switch = Document.queryselector(".switch");

function cambiarImagenes(){
    if($scambiarFoco.src.match)("assets/encendido-1.png")&& $cambioInTerruptor.src.
match("assets/on-or.png")
    $cambiarFoco.src.="assets/apagado-1.png";
    $cambioInTerruptor.src = "assets/off-of.png";
}else{
    $cambiarFoco.src ="assets/encendido-1.png";
    $cambioInTerruptor.src="assets/encendido-1.png";
    
}

$switch.addventlistener("click", cambiarImagenes)