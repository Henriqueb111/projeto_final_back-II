import dotenv from 'dotenv';

dotenv.config({ quiet: true });

function obrigatoria(nome: string): string {
  const valor = process.env[nome];
  if (valor === undefined || valor.trim() === '') {
    throw new Error(`Variável de ambiente obrigatória ausente: ${nome}`);
  }
  return valor;
}

function lerPorta(): number {
  const porta = Number(obrigatoria('PORTA'));
  if (!Number.isInteger(porta) || porta < 1 || porta > 65535) {
    throw new Error('PORTA deve ser um número inteiro entre 1 e 65535');
  }
  return porta;
}

const nodeEnv = process.env.NODE_ENV ?? 'development';

export const ambiente = {
  porta: lerPorta(),
  nodeEnv,
  emProducao: nodeEnv === 'production',
  limiteCorpo: process.env.LIMITE_CORPO ?? '10kb',
  databaseUrl: obrigatoria('DATABASE_URL'),
};