import { Router } from "express";
import { crearServicio, listarServicio, prueba } from "../controllers/servicios.controllers.js";

const router = Router();
//http://localhost:3000/api/servicios/test
//get - post - put - delete - patch
router.route("/test").get(prueba)
router.route("/").post(crearServicio).get(listarServicio)

export default router