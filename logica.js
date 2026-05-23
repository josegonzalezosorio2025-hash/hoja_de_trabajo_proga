let n1= document.getElementById("n1")
let n2= document.getElementById("n2")
let boton1= document.getElementById("boton1")
let boton2= document.getElementById("boton2")
let boton3= document.getElementById("boton3")
let boton4= document.getElementById("boton4")
let boton5= document.getElementById("boton5")
let resultado=document.getElementById("resultado")
let respuesta

boton1.addEventListener("click",suma)
function suma() {
    let r,r1
     r= Number(n1.value)
     r1= Number(n2.value)

    respuesta=r+r1 
    resultado.textContent = respuesta
}
boton2.addEventListener("click",resta)
function resta() {
    let r,r1
     r= Number(n1.value)
     r1= Number(n2.value)

    respuesta=r-r1 
    resultado.textContent = respuesta
}
boton3.addEventListener("click",multiplicacion)
function multiplicacion() {
    let r,r1
     r= Number(n1.value)
     r1= Number(n2.value)

    respuesta=r*r1
    resultado.textContent = respuesta
}
boton4.addEventListener("click",division)
function division() {
    let r,r1
     r= Number(n1.value)
     r1= Number(n2.value)

    respuesta=r/r1
    resultado.textContent = respuesta
}



