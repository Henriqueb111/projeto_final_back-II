import { prisma } from "../config/banco";
import { Prisma, Time as TimeBanco } from "../generated/prisma/client";
import { FiltrosTime, Pagina, Time, TimeNovo, TimeParcial } from "../tipos/time";

function paraTime(registro: TimeBanco): Time {
  return {
    id: registro.id,
    nome: registro.nome,
    cidade: registro.cidade,
    fundacao: registro.fundacao,
    pontos: registro.pontos,
    ativo: registro.ativo,
  };
}

export async function listar(): Promise<Time[]> {
  const registros = await prisma.time.findMany({
    orderBy: { id: "asc" },
  });

  return registros.map(paraTime);
}

export async function buscarId(id: number): Promise<Time | undefined> {
  const registro = await prisma.time.findUnique({
    where: { id },
  });

  return registro ? paraTime(registro) : undefined;
}

export async function existeNome(
  nome: string,
  ignorarId?: number,
): Promise<boolean> {
  const registro = await prisma.time.findFirst({
    where: {
      nome: nome.trim(),
      ...(ignorarId !== undefined ? { id: { not: ignorarId } } : {}),
    },
  });

  return registro !== null;
}

export async function buscarPorNome(nome: string): Promise<Time | undefined> {
  const registro = await prisma.time.findFirst({ where: { nome } });
  return registro ? paraTime(registro) : undefined;
}


export async function criar(dados: TimeNovo): Promise<Time> {
  const registro = await prisma.time.create({
    data: {
      nome: dados.nome.trim(),
      cidade: dados.cidade.trim(),
      fundacao: dados.fundacao,
      pontos: dados.pontos ?? 0,
      ativo: dados.ativo ?? true,
    },
  });

  return paraTime(registro);
}

export async function substituir(
  id: number,
  dados: TimeNovo,
): Promise<Time | undefined> {
  if (!(await buscarId(id))) {
    return undefined;
  }

  const registro = await prisma.time.update({
    where: { id },
    data: {
      nome: dados.nome.trim(),
      cidade: dados.cidade.trim(),
      fundacao: dados.fundacao,
      pontos: dados.pontos ?? 0,
      ativo: dados.ativo ?? true,
    },
  });

  return paraTime(registro);
}

export async function atualizar(
  id: number,
  dados: TimeParcial,
): Promise<Time | undefined> {
  if (!(await buscarId(id))) {
    return undefined;
  }

  const registro = await prisma.time.update({
    where: { id },
    data: {
      ...(dados.nome !== undefined ? { nome: dados.nome.trim() } : {}),
      ...(dados.cidade !== undefined ? { cidade: dados.cidade.trim() } : {}),
      ...(dados.fundacao !== undefined ? { fundacao: dados.fundacao } : {}),
      ...(dados.pontos !== undefined ? { pontos: dados.pontos } : {}),
      ...(dados.ativo !== undefined ? { ativo: dados.ativo } : {}),
    },
  });

  return paraTime(registro);
}

export async function remover(id: number): Promise<boolean> {
  const resultado = await prisma.time.deleteMany({
    where: { id },
  });

  return resultado.count > 0;
}

export async function pesquisar(
  filtros: FiltrosTime,
): Promise<Pagina<Time>> {
  const condicoes: Prisma.TimeWhereInput[] = [];

  if (filtros.busca) {
    condicoes.push({
      OR: [
        { nome: { contains: filtros.busca } },
        { cidade: { contains: filtros.busca } },
      ],
    });
  }

  if (filtros.cidade) {
    condicoes.push({
      cidade: { contains: filtros.cidade },
    });
  }

  if (filtros.pontosMin !== undefined || filtros.pontosMax !== undefined) {
    condicoes.push({
      pontos: {
        ...(filtros.pontosMin !== undefined ? { gte: filtros.pontosMin } : {}),
        ...(filtros.pontosMax !== undefined ? { lte: filtros.pontosMax } : {}),
      },
    });
  }

  if (filtros.ativo !== undefined) {
    condicoes.push({ ativo: filtros.ativo });
  }

  const where: Prisma.TimeWhereInput = condicoes.length > 0 ? { AND: condicoes } : {};

  const [registros, total] = await Promise.all([
    prisma.time.findMany({
      where,
      orderBy: filtros.ordem
        ? { [filtros.ordem]: filtros.direcao }
        : { id: "asc" },
      skip: (filtros.pagina - 1) * filtros.limite,
      take: filtros.limite,
    }),
    prisma.time.count({ where }),
  ]);

  return {
    dados: registros.map(paraTime),
    total,
    pagina: filtros.pagina,
    limite: filtros.limite,
  };
}
