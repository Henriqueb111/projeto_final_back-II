import { Router } from "express";
import * as controller from '../controllers/categoria.controller';
import { metodoNaoPermitido } from "../middlewares/metodo-nao-permitido";
import { exigirJson } from "../middlewares/exigir-json";

export const categoriasRotas = Router();

categoriasRotas.route('/')
  .get(controller.listarCategorias)
  .post(exigirJson, controller.criar)
  .all(metodoNaoPermitido);

categoriasRotas.route('/:id')
  .get(controller.buscar)
  .patch(exigirJson, controller.atualizar)
  .put(exigirJson, controller.substituir)
  .delete(controller.remover)
  .all(metodoNaoPermitido);
