import { Credito } from '../src/credito/credito.entity';

/**
 * Dados de exemplo para testes
 */
export const mockCreditoData: Credito[] = [
  {
    id: 1,
    numeroCredito: 'CRED001',
    numeroNfse: 'NFSE001',
    dataConstituicao: new Date('2024-01-15'),
    valorIssqn: 150.75,
    tipoCredito: 'ISSQN',
    simplesNacional: true,
    aliquota: 5.0,
    valorFaturado: 3015.00,
    valorDeducao: 0.00,
    baseCalculo: 3015.00,
  },
  {
    id: 2,
    numeroCredito: 'CRED002',
    numeroNfse: 'NFSE001',
    dataConstituicao: new Date('2024-01-16'),
    valorIssqn: 200.50,
    tipoCredito: 'ISSQN',
    simplesNacional: false,
    aliquota: 3.5,
    valorFaturado: 5728.57,
    valorDeducao: 100.00,
    baseCalculo: 5628.57,
  },
  {
    id: 3,
    numeroCredito: 'CRED003',
    numeroNfse: 'NFSE002',
    dataConstituicao: new Date('2024-02-01'),
    valorIssqn: 75.25,
    tipoCredito: 'ISSQN',
    simplesNacional: true,
    aliquota: 4.5,
    valorFaturado: 1672.22,
    valorDeducao: 50.00,
    baseCalculo: 1622.22,
  },
  {
    id: 4,
    numeroCredito: 'CRED004',
    numeroNfse: 'NFSE003',
    dataConstituicao: new Date('2024-02-15'),
    valorIssqn: 0.00,
    tipoCredito: 'ISSQN',
    simplesNacional: true,
    aliquota: 0.0,
    valorFaturado: 0.00,
    valorDeducao: 0.00,
    baseCalculo: 0.00,
  },
];

/**
 * Factory para criar um crédito mock com valores padrão
 */
export const createMockCredito = (overrides: Partial<Credito> = {}): Credito => ({
  id: 1,
  numeroCredito: 'CRED001',
  numeroNfse: 'NFSE001',
  dataConstituicao: new Date('2024-01-01'),
  valorIssqn: 100.50,
  tipoCredito: 'ISSQN',
  simplesNacional: true,
  aliquota: 5.0,
  valorFaturado: 2000.00,
  valorDeducao: 0.00,
  baseCalculo: 2000.00,
  ...overrides,
});

/**
 * Cenários de teste específicos
 */
export const testScenarios = {
  // Crédito com valores zerados
  creditoComValoresZerados: createMockCredito({
    id: 100,
    numeroCredito: 'CRED_ZERO',
    valorIssqn: 0,
    aliquota: 0,
    valorFaturado: 0,
    valorDeducao: 0,
    baseCalculo: 0,
  }),

  // Crédito com valores decimais grandes
  creditoComValoresAltos: createMockCredito({
    id: 101,
    numeroCredito: 'CRED_ALTO',
    valorIssqn: 99999.99,
    aliquota: 10.0,
    valorFaturado: 999999.99,
    valorDeducao: 50000.00,
    baseCalculo: 949999.99,
  }),

  // Crédito não simples nacional
  creditoNaoSimplesNacional: createMockCredito({
    id: 102,
    numeroCredito: 'CRED_NAO_SIMPLES',
    simplesNacional: false,
    aliquota: 3.5,
  }),

  // Crédito com caracteres especiais
  creditoCaracteresEspeciais: createMockCredito({
    id: 103,
    numeroCredito: 'CRED-001/2024',
    numeroNfse: 'NFSE-001/2024',
  }),

  // Crédito com data antiga
  creditoDataAntiga: createMockCredito({
    id: 104,
    numeroCredito: 'CRED_ANTIGO',
    dataConstituicao: new Date('2020-01-01'),
  }),

  // Crédito com data futura
  creditoDataFutura: createMockCredito({
    id: 105,
    numeroCredito: 'CRED_FUTURO',
    dataConstituicao: new Date('2030-12-31'),
  }),
};

/**
 * Dados para teste de performance (múltiplos créditos para a mesma NFSe)
 */
export const createMultipleCreditosForNfse = (numeroNfse: string, count: number = 10): Credito[] => {
  return Array.from({ length: count }, (_, index) => 
    createMockCredito({
      id: index + 1,
      numeroCredito: `CRED${String(index + 1).padStart(3, '0')}`,
      numeroNfse,
      valorIssqn: (index + 1) * 10.50,
      valorFaturado: (index + 1) * 210.00,
      baseCalculo: (index + 1) * 210.00,
    })
  );
};

/**
 * Configurações de resposta para diferentes cenários de erro
 */
export const errorScenarios = {
  databaseConnectionError: new Error('Database connection failed'),
  databaseTimeoutError: new Error('Database timeout'),
  invalidDataError: new Error('Invalid data format'),
  permissionError: new Error('Permission denied'),
  unknownError: new Error('Unknown error occurred'),
};

/**
 * Mock de resposta HTTP para testes de controller
 */
export const createMockResponse = () => ({
  status: jest.fn().mockReturnThis(),
  json: jest.fn().mockReturnThis(),
  send: jest.fn().mockReturnThis(),
  end: jest.fn().mockReturnThis(),
});

/**
 * Configurações mock para diferentes serviços
 */
export const mockConfigurations = {
  database: {
    'DATABASE_HOST': 'localhost',
    'DATABASE_PORT': 3306,
    'DATABASE_USERNAME': 'test_user',
    'DATABASE_PASSWORD': 'test_password',
    'DATABASE_NAME': 'test_creditos_db',
  },
  rabbitmq: {
    'RABBITMQ_HOST': 'amqp://localhost:5672',
  },
  application: {
    'PORT': 3000,
    'NODE_ENV': 'test',
  },
  all: {
    'DATABASE_HOST': 'localhost',
    'DATABASE_PORT': 3306,
    'DATABASE_USERNAME': 'test_user',
    'DATABASE_PASSWORD': 'test_password',
    'DATABASE_NAME': 'test_creditos_db',
    'RABBITMQ_HOST': 'amqp://localhost:5672',
    'PORT': 3000,
    'NODE_ENV': 'test',
  },
};
