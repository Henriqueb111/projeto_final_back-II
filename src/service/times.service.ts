import * as repositorio from '../repositorios/times.repositorio';
import { FiltrosTime, Pagina, Time, TimeNovo, TimeParcial} from '../tipos/time';
import { HttpStatus } from '../tipos/http';
import { ErroHttp } from '../middlewares/erros/erro-http';

export interface EstatisticasTimes {
    total: number;
    ativos: number;
    inativos: number;
    totalPontos: number;
}


function garantirEncontrado(time: Time | undefined): Time {
    if (!time) {
        throw new ErroHttp(HttpStatus.notFound, 'Time não encontrado');
    }
    return time;
}

function validarPontos(pontos: number | undefined): void {
    if (pontos !== undefined && pontos < 0) {
        throw new ErroHttp(
            HttpStatus.invalidEntity,
            'A pontuação não pode ser negativa',
        );
    }
}

async function garantirNomeDisponivel(
    nome: string | undefined,
    idAtual?: number,
): Promise<void> {
    if (nome === undefined) {
        return;
    }

    const nomeLimpo = nome.trim();
    const existe = await repositorio.existeNome(nomeLimpo, idAtual);

    if (existe) {
        throw new ErroHttp(
            HttpStatus.conflict,
            `Já existe um time com o nome "${nomeLimpo}"`,
        );
    }
}


export function pesquisar(filtros: FiltrosTime): Promise<Pagina<Time>> {
    return repositorio.pesquisar(filtros);
}

export async function buscar(id: number): Promise<Time> {
    return garantirEncontrado(await repositorio.buscarId(id));
}

export async function criar(dados: TimeNovo): Promise<Time> {
    validarPontos(dados.pontos);
    await garantirNomeDisponivel(dados.nome);
    return repositorio.criar({
        ...dados,
        pontos: dados.pontos ?? 0,
        ativo: dados.ativo ?? true,
    });
}

export async function substituir(id: number, dados: TimeNovo): Promise<Time> {
    await buscar(id);
    validarPontos(dados.pontos);
    await garantirNomeDisponivel(dados.nome, id);
    return garantirEncontrado(
        await repositorio.substituir(id, {
            ...dados,
            pontos: dados.pontos ?? 0,
            ativo: dados.ativo ?? true,
        }),
    );
}

export async function atualizar(id: number, dados: TimeParcial): Promise<Time> {
    await buscar(id);
    validarPontos(dados.pontos);
    await garantirNomeDisponivel(dados.nome, id);
    return garantirEncontrado(await repositorio.atualizar(id, dados));
}

export async function remover(id: number): Promise<void> {
    const time = await buscar(id);

    if (time.ativo) {
        throw new ErroHttp(
            HttpStatus.conflict,
            'Time ativo não pode ser removido. Desative o time antes.',
        );
    }

    await repositorio.remover(id);
}

export async function estatisticas(): Promise<EstatisticasTimes> {
    const times = await repositorio.listar();
    const total = times.length;
    const ativos = times.filter((time) => time.ativo).length;

    return {
        total,
        ativos,
        inativos: total - ativos,
        totalPontos: times.reduce((soma, time) => soma + time.pontos, 0),
    };
}