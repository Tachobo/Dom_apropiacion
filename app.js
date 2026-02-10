let boton = document.querySelector("button")
let inpit = document.querySelector("input")

inpit.addEventListener("mouseover", (e) =>{ 
    e.formulario.classlit.color("color")
})

boton.addEventListener("click", function(e) {
    alert("Papita pal loro")
    e.preventDefault();
})
