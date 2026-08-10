import { Router } from "express";
import {buscarUsuarioPorID, crearUsuario, listarUsuario} from "../controllers/usuarios.controllers.js"

const router = Router();
router.route("/").post(crearUsuario).get(listarUsuario)
router.route("/:id").get(buscarUsuarioPorID)


export default router