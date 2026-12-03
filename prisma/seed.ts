import { prisma } from '../src/config/banco';

const times = [
  { nome: 'Flamengo', cidade: 'Rio de Janeiro', fundacao: 1895, pontos: 68, ativo: true },
  { nome: 'Palmeiras', cidade: 'São Paulo', fundacao: 1914, pontos: 70, ativo: true },
  { nome: 'Grêmio', cidade: 'Porto Alegre', fundacao: 1903, pontos: 52, ativo: true },
  { nome: 'Cruzeiro', cidade: 'Belo Horizonte', fundacao: 1921, pontos: 49, ativo: true },
  { nome: 'Paraná Clube', cidade: 'Curitiba', fundacao: 1989, pontos: 12, ativo: false },
  { nome: 'Paulistano', cidade: 'São Paulo', fundacao: 1900, pontos: 0, ativo: false },
  { nome: 'Vasco', cidade: 'Rio de Janeiro', fundacao: 1985, pontos: 200, ativo: true },
];

async function semear(): Promise<void> {
  await prisma.time.deleteMany();

  for (const time of times) {
    await prisma.time.create({ data: time });
  }

  console.log(`${times.length} times cadastrados.`);
}

semear()
  .catch((erro) => {
    console.error(erro);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());