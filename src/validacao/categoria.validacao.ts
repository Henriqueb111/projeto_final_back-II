import { CategoriaNova, CategoriaParcial } from "../tipos/categoria";

export function ehCategoriaNova(valor: unknown): valor is CategoriaNova {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    return typeof candidato.nome === 'string' && candidato.nome.trim() !== '';
}

export function ehCategoriaParcial(valor: unknown): valor is CategoriaParcial {
    if (typeof valor !== 'object' || valor === null) {
        return false;
    }

    const candidato = valor as Record<string, unknown>;

    return (
        candidato.nome === undefined ||
        (typeof candidato.nome === 'string' && candidato.nome.trim() !== '')
    );
}
