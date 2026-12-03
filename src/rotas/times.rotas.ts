import { Router } from "express";
import * as controller from "../controllers/times.controller";
import { metodoNaoPermitido } from "../middlewares/metodo-nao-permitido";
import { exigirJson } from "../middlewares/exigir-json";

export const timesRotas = Router();

timesRotas.get("/estatisticas", controller.estatisticas);

timesRotas
  .route("/")
  .get(controller.listar)
  .post(exigirJson, controller.criar)
  .all(metodoNaoPermitido);

timesRotas
  .route("/:id")
  .get(controller.buscar)
  .patch(exigirJson, controller.atualizar)
  .put(exigirJson, controller.substituir)
  .delete(controller.remover)
  .all(metodoNaoPermitido);