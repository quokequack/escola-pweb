import {Router} from "express";

import { CursosRepositoryPrisma } from "../repositories/cursos.repository.prisma.js";
import { CursosService } from "../services/cursos.service.js";
import { CursosController } from "../controller/cursos.controller.js";

import {validarCurso} from "../middlewares/validacao.middleware.js";


const respository = new CursosRepositoryPrisma();
const service = new CursosService(respository);
const controller = new CursosController(service);

const router = Router(); 

router.get("/", controller.listarCursos.bind(controller));
router.get("/:id", controller.buscarCursoPorId.bind(controller));
router.post("/", validarCurso, controller.criarCurso.bind(controller));
router.put("/:id", validarCurso, controller.atualizarCurso.bind(controller));

export { router as cursosRouter };