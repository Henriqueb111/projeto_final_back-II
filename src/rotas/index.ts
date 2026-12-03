import { Router } from "express";
import { timesRotas } from './times.rotas';
import { categoriasRotas } from "./categorias.rotas";

export const rotas = Router();

rotas.use('/times', timesRotas);
rotas.use('/categorias', categoriasRotas);
