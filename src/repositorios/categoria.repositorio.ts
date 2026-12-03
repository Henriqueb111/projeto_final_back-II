import { Categoria, CategoriaNova, CategoriaParcial, FiltroCategoria } from "../tipos/categoria";
import { Pagina } from "../tipos/time";

const categorias: Categoria[] = [
  { id: 1, nome: "Série A" },
  { id: 2, nome: "Série B" },
  { id: 3, nome: "Série C" },
  { id: 4, nome: "Série D" },
];

let proximoId = 5;

export function listar(): Categoria[] {
  return categorias;
}

export function listarFiltros(filtro: FiltroCategoria): Pagina<Categoria> {
  const pagina = filtro.pagina;
  const limite = filtro.limite;

  const filtrados = categorias.filter((categoria) => {
    if (
      filtro.nomeComecaCom &&
      categoria.nome.charAt(0).toUpperCase() !== filtro.nomeComecaCom.charAt(0).toUpperCase()
    ) {
      return false;
    }
    return true;
  });

  const inicio = (pagina - 1) * limite;

  return {
    dados: filtrados.slice(inicio, inicio + limite),
    total: filtrados.length,
    pagina,
    limite,
  };
}

export function buscar(id: number): Categoria | undefined {
  return categorias.find((categoria) => categoria.id === id);
}

export function remover(id: number): boolean {
  const indice = categorias.findIndex((categoria) => categoria.id === id);

  if (indice === -1) {
    return false;
  }

  categorias.splice(indice, 1);
  return true;
}

export function criar(valor: CategoriaNova): Categoria {
  const categoria: Categoria = { id: proximoId++, nome: valor.nome.trim() };
  categorias.push(categoria);
  return categoria;
}

export function substituir(
  id: number,
  valor: CategoriaNova,
): Categoria | undefined {
  const indice = categorias.findIndex((categoria) => categoria.id === id);

  if (indice === -1) {
    return undefined;
  }

  categorias[indice] = { id, nome: valor.nome.trim() };
  return categorias[indice];
}

export function atualizar(
  id: number,
  valor: CategoriaParcial,
): Categoria | undefined {
  const indice = categorias.findIndex((categoria) => categoria.id === id);

  if (indice === -1) {
    return undefined;
  }

  categorias[indice] = {
    ...categorias[indice],
    ...(valor.nome !== undefined ? { nome: valor.nome.trim() } : {}),
    id,
  };
  return categorias[indice];
}
