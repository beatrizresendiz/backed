import {Router} from "express" 
const router = Router()
var artistas = ["Bethoven", "Van Gog", "Mozart", "Picasso"]

router.get("/",(req,res) => {
	res.render("home", {artistas})
})
router.get("/info/:c",(req,res)=> { //req-Recibir variables, res-Mandar variables a la pantalla
	var c = req.params.c
	console.log(c)
	res.render("info",{c})
})

router.get("/contacto", (req, res) => {
	res.render("contacto")
})
router.post("/contacto", (req, res) => {
	var nombre = req.body.nombre
	var edad = req.body.edad
	console.log("Nombre: "+nombre+" Edad: "+edad)
	res.render("respuesta",{nombre, edad})
})

export default router