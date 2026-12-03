export interface Time {
    id: number;
    nome: string;
    cidade: string;
    fundacao: number;
    pontos: number;
    ativo: boolean;
}

export interface TimeNovo {
    nome: string;
    cidade: string;
    fundacao: number;
    pontos?: number;
    ativo?: boolean;
}

export type TimeParcial = Partial<Omit<Time, 'id'>>;

export type CampoOrdenacao = 'nome' | 'cidade' | 'fundacao' | 'pontos';
export type Direcao = 'asc' | 'desc';

export interface FiltrosTime {
    busca?: string;
    cidade?: string;
    pontosMin?: number;
    pontosMax?: number;
    ativo?: boolean;
    ordem?: CampoOrdenacao;
    direcao: Direcao;
    pagina: number;
    limite: number;
}

export interface Pagina<T> {
    dados: T[];
    total: number;
    pagina: number;
    limite: number;
}

export interface Estatisticas {
  total: number;
  totalPontos: number;
}