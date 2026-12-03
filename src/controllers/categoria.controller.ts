import { Request, Response } from "express";
import * as repositorio from '../repositorios/categoria.repositorio';
import { HttpStatus } from "../tipos/http";
import { lerId, lerInteiro, lerTexto } from "../validacao/time.validacao";
import { ErroHttp } from "../middlewares/erros/erro-http";
import { ehCategoriaNova, ehCategoriaParcial } from "../validacao/categoria.validacao";
import { Categoria } from "../tipos/categoria";

type REQUISICAO_ID = Request<{ id: string }>;

export function listarCategorias(req: Request, res: Response): void {
    const nomeComecaCom = lerTexto(req.query.nomeComecaCom);
    const pagina = lerInteiro(req.query.pagina, 1);
    const limite = lerInteiro(req.query.limite, 10);

    if (pagina === undefined || limite === undefined || limite > 100) {
        throw new ErroHttp(HttpStatus.badRequest, 'pagina e limite devem ser inteiros positivos (limite máximo: 100)');
    }

    const resultado = repositorio.listarFiltros({ nomeComecaCom, limite, pagina });

    res.status(HttpStatus.ok).json(resultado);
}

export function buscar(req: REQUISICAO_ID, res: Response): void {
    const id = lerId(req.params.id);

    if (id === undefined) {
        throw new ErroHttp(HttpStatus.badRequest, 'id inválido');
    }

    const categoria = repositorio.buscar(id);

    if (categoria === undefined) {
        throw new ErroHttp(HttpStatus.notFound, 'categoria não encontrada');
    }

    res.status(HttpStatus.ok).json(categoria);
}

export function criar(req: Request, res: Response): void {
    const corpo: unknown = req.body;

    if (!ehCategoriaNova(corpo)) {
        throw new ErroHttp(HttpStatus.invalidEntity, 'corpo inválido');
    }

    const categoria: Categoria = repositorio.criar(corpo);

    res.status(HttpStatus.created).location(`/categorias/${categoria.id}`).json(categoria);
}

export function substituir(req: REQUISICAO_ID, res: Response): void {
    const id = lerId(req.params.id);
    const corpo: unknown = req.body;

    if (id === undefined) {
        throw new ErroHttp(HttpStatus.badRequest, 'id inválido');
    }

    if (!ehCategoriaNova(corpo)) {
        throw new ErroHttp(HttpStatus.invalidEntity, 'corpo inválido');
    }

    const categoria = repositorio.substituir(id, corpo);

    if (categoria === undefined) {
        throw new ErroHttp(HttpStatus.notFound, 'categoria não encontrada');
    }

    res.status(HttpStatus.ok).json(categoria);
}

export function atualizar(req: REQUISICAO_ID, res: Response): void {
    const id = lerId(req.params.id);
    const corpo: unknown = req.body;

    if (id === undefined) {
        throw new ErroHttp(HttpStatus.badRequest, 'id inválido');
    }

    if (!ehCategoriaParcial(corpo)) {
        throw new ErroHttp(HttpStatus.invalidEntity, 'corpo inválido');
    }

    const categoria = repositorio.atualizar(id, corpo);

    if (categoria === undefined) {
        throw new ErroHttp(HttpStatus.notFound, 'categoria não encontrada');
    }

    res.status(HttpStatus.ok).json(categoria);
}

export function remover(req: REQUISICAO_ID, res: Response): void {
    const id = lerId(req.params.id);

    if (id === undefined) {
        throw new ErroHttp(HttpStatus.badRequest, 'id inválido');
    }

    const removeu = repositorio.remover(id);

    if (!removeu) {
        throw new ErroHttp(HttpStatus.notFound, 'categoria não encontrada');
    }

    res.status(HttpStatus.noContent).end();
}
