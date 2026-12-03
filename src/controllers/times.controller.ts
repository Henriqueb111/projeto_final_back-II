import { type Request, type Response } from "express";
import * as servico from "../service/times.service";
import { FiltrosTime } from "../tipos/time";
import { HttpStatus } from "../tipos/http";
import {
  ehTimeNovo,
  ehTimeParcial,
  lerId,
  ehCampoOrdenacao,
  lerInteiro,
  lerNumero,
  lerTexto,
  lerBooleano,
} from "../validacao/time.validacao";
import { ErroHttp } from "../middlewares/erros/erro-http";

type RequisicaoComId = Request<{ id: string }>;

function obterId(req: RequisicaoComId): number {
  const id = lerId(req.params.id);

  if (id === undefined) {
    throw new ErroHttp(HttpStatus.badRequest, "Id inválido");
  }

  return id;
}

function obterFiltros(query: Request["query"]): FiltrosTime {
  const pagina = lerInteiro(query.pagina, 1);
  const limite = lerInteiro(query.limite, 10);
  const pontosMin = lerNumero(query.pontosMin);
  const pontosMax = lerNumero(query.pontosMax);
  const ordem = lerTexto(query.ordem);
  const direcao = lerTexto(query.direcao) ?? "asc";
  const ativoTexto = lerTexto(query.ativo);
  const ativo = lerBooleano(query.ativo);

  if (pagina === undefined || limite === undefined || limite > 100) {
    throw new ErroHttp(
      HttpStatus.badRequest,
      "pagina e limite devem ser inteiros positivos (limite máximo: 100)",
    );
  }

  if (Number.isNaN(pontosMin) || Number.isNaN(pontosMax)) {
    throw new ErroHttp(HttpStatus.badRequest, "pontosMin e pontosMax devem ser números");
  }

  if (ativoTexto !== undefined && ativo === undefined) {
    throw new ErroHttp(HttpStatus.badRequest, "ativo deve ser true ou false");
  }

  if (ordem !== undefined && !ehCampoOrdenacao(ordem)) {
    throw new ErroHttp(HttpStatus.badRequest, "ordem deve ser nome, cidade, fundacao ou pontos");
  }

  if (direcao !== "asc" && direcao !== "desc") {
    throw new ErroHttp(HttpStatus.badRequest, "direcao deve ser asc ou desc");
  }

  return {
    busca: lerTexto(query.busca),
    cidade: lerTexto(query.cidade),
    pontosMin,
    pontosMax,
    ativo,
    ordem,
    direcao,
    pagina,
    limite,
  };
}

export async function listar(req: Request, res: Response): Promise<void> {
  const resultado = await servico.pesquisar(obterFiltros(req.query));
  res.status(HttpStatus.ok).json(resultado);
}

export async function estatisticas(req: Request, res: Response): Promise<void> {
  res.status(HttpStatus.ok).json(await servico.estatisticas());
}

export async function buscar(req: RequisicaoComId, res: Response): Promise<void> {
  const time = await servico.buscar(obterId(req));
  res.status(HttpStatus.ok).json(time);
}

export async function criar(req: Request, res: Response): Promise<void> {
  const corpo: unknown = req.body;

  if (!ehTimeNovo(corpo)) {
    throw new ErroHttp(
      HttpStatus.invalidEntity,
      "Corpo inválido: nome, cidade e fundacao são obrigatórios e pontos não pode ser negativo",
    );
  }

  const novo = await servico.criar(corpo);
  res.status(HttpStatus.created).location(`/times/${novo.id}`).json(novo);
}

export async function substituir(req: RequisicaoComId, res: Response): Promise<void> {
  const id = obterId(req);
  const corpo: unknown = req.body;

  if (!ehTimeNovo(corpo)) {
    throw new ErroHttp(
      HttpStatus.invalidEntity,
      "Corpo inválido: nome, cidade e fundacao são obrigatórios e pontos não pode ser negativo",
    );
  }

  res.status(HttpStatus.ok).json(await servico.substituir(id, corpo));
}

export async function atualizar(req: RequisicaoComId, res: Response): Promise<void> {
  const id = obterId(req);
  const corpo: unknown = req.body;

  if (!ehTimeParcial(corpo)) {
    throw new ErroHttp(
      HttpStatus.invalidEntity,
      "Corpo inválido: verifique os tipos dos campos e garanta que pontos não seja negativo",
    );
  }

  res.status(HttpStatus.ok).json(await servico.atualizar(id, corpo));
}

export async function remover(req: RequisicaoComId, res: Response): Promise<void> {
  await servico.remover(obterId(req));
  res.status(HttpStatus.noContent).end();
}