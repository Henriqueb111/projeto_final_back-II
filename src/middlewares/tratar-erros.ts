import { NextFunction, Request, Response } from "express";
import { ErroHttp } from "./erros/erro-http";
import { HttpStatus } from "../tipos/http";
import { ambiente } from '../config/ambiente';
import { ErroNegocio, TipoErroNegocio } from './erros/erro-negocio';

const STATUS_POR_TIPO: Record<TipoErroNegocio, HttpStatus> = {
    'nao-encontrado': HttpStatus.notFound,
    'conflito': HttpStatus.conflict,
    'regra-violada': HttpStatus.invalidEntity,
};

export function tratarErros(erro: unknown, req: Request, res: Response, next: NextFunction): void {
    if (res.headersSent) {
        next(erro);
        return;
    }

    if (erro instanceof ErroNegocio) {
        res.status(STATUS_POR_TIPO[erro.tipo]).json({ erro: erro.message });
        return;
    }

    if (erro instanceof ErroHttp) {
        res.status(erro.status).json({ erro: erro.message });
        return;
    }

    console.error(erro);
    if (ambiente.emProducao) {
        res.status(HttpStatus.internalError).json({ erro: 'Erro interno do servidor' });
        return;
    }

    res.status(HttpStatus.internalError).json({
        erro: 'Erro interno do servidor',
        detalhe: String(erro),
    });
}
