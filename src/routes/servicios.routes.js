import { Router } from "express";
import { borrarServicioPorID, buscarServicioPorID, crearServicio, editarServicioPorID, listarServicio, prueba } from "../controllers/servicios.controllers.js";

const router = Router();
//http://localhost:3000/api/servicios/test
//get - post - put - delete - patch
router.route("/test").get(prueba)
router.route("/").post(crearServicio).get(listarServicio)
router.route("/:id").get(buscarServicioPorID).delete(borrarServicioPorID).put(editarServicioPorID).patch

export default router