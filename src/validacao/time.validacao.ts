import { CampoOrdenacao, TimeNovo, TimeParcial } from "../tipos/time";

export function lerId(texto: string): number | undefined {
    const id = Number(texto);

    if (id <= 0 || !Number.isInteger(id)) {
        return undefined;
    }

    return id;
}

export function ehTimeNovo(valor: unknown): valor is TimeNovo {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    const nomeValido = typeof candidato.nome === 'string' && candidato.nome.trim() !== '';
    const cidadeValida = typeof candidato.cidade === 'string' && candidato.cidade.trim() !== '';
    const fundacaoValida =
        typeof candidato.fundacao === 'number' &&
        Number.isInteger(candidato.fundacao) &&
        candidato.fundacao > 0;
    const pontosValidos =
        candidato.pontos === undefined ||
        (typeof candidato.pontos === 'number' && !Number.isNaN(candidato.pontos) && candidato.pontos >= 0);
    const ativoValido =
        candidato.ativo === undefined || typeof candidato.ativo === 'boolean';

    return nomeValido && cidadeValida && fundacaoValida && pontosValidos && ativoValido;
}

export function ehTimeParcial(valor: unknown): valor is TimeParcial {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    const nomeValido =
        candidato.nome === undefined ||
        (typeof candidato.nome === 'string' && candidato.nome.trim() !== '');
    const cidadeValida =
        candidato.cidade === undefined ||
        (typeof candidato.cidade === 'string' && candidato.cidade.trim() !== '');
    const fundacaoValida =
        candidato.fundacao === undefined ||
        (typeof candidato.fundacao === 'number' &&
            Number.isInteger(candidato.fundacao) &&
            candidato.fundacao > 0);
    const pontosValidos =
        candidato.pontos === undefined ||
        (typeof candidato.pontos === 'number' && !Number.isNaN(candidato.pontos) && candidato.pontos >= 0);
    const ativoValido =
        candidato.ativo === undefined || typeof candidato.ativo === 'boolean';

    return nomeValido && cidadeValida && fundacaoValida && pontosValidos && ativoValido;
}

export function lerTexto(valor: unknown): string | undefined {
    return typeof valor === 'string' && valor.trim() !== '' ? valor.trim() : undefined;
}

export function lerNumero(valor: unknown): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? undefined : Number(texto);
}

export function lerInteiro(valor: unknown, padrao: number): number | undefined {
    const texto = lerTexto(valor);
    return texto === undefined ? padrao : lerId(texto);
}

export function lerBooleano(valor: unknown): boolean | undefined {
    const texto = lerTexto(valor);
    if (texto === undefined) {
        return undefined;
    }
    if (texto.toLowerCase() === 'true') {
        return true;
    }
    if (texto.toLowerCase() === 'false') {
        return false;
    }
    return undefined;
}

const CAMPOS_ORDENACAO: string[] = ['nome', 'cidade', 'fundacao', 'pontos'];

export function ehCampoOrdenacao(valor: string): valor is CampoOrdenacao {
    return CAMPOS_ORDENACAO.includes(valor);
}
