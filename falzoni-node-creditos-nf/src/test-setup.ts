import { Test } from '@nestjs/testing';

// Mock global para ClientProxyFactory para evitar problemas com RabbitMQ nos testes
jest.mock('@nestjs/microservices', () => ({
  ...jest.requireActual('@nestjs/microservices'),
  ClientProxyFactory: {
    create: jest.fn(() => ({
      emit: jest.fn(),
      send: jest.fn(),
      connect: jest.fn(),
      close: jest.fn(),
    })),
  },
  Transport: {
    RMQ: 'rmq',
  },
}));

// Configuração global para testes
beforeAll(async () => {
  // Configurações globais se necessário
});

afterAll(async () => {
  // Cleanup global se necessário
});

// Mock global para console para reduzir noise nos testes
const originalError = console.error;
beforeAll(() => {
  console.error = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Nest') &&
      (args[0].includes('ECONNREFUSED') || args[0].includes('connection'))
    ) {
      // Suprimir logs de conexão do NestJS durante os testes
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});

// Configuração padrão para timeouts de teste
jest.setTimeout(30000);

// Helper function para criar mocks de entidades
export const createMockEntity = <T extends object>(constructor: new () => T, overrides: Partial<T> = {}): T => {
  const entity = new constructor();
  return { ...entity, ...overrides } as T;
};

// Helper function para criar mocks de repositório TypeORM
export const createMockRepository = () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  findOneBy: jest.fn(),
  findAndCount: jest.fn(),
  save: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  remove: jest.fn(),
  clear: jest.fn(),
  count: jest.fn(),
  query: jest.fn(),
  manager: {
    transaction: jest.fn(),
  },
});

// Helper function para criar mock do ConfigService
export const createMockConfigService = (config: Record<string, any> = {}) => ({
  get: jest.fn((key: string) => config[key]),
  getOrThrow: jest.fn((key: string) => {
    if (config[key] === undefined) {
      throw new Error(`Configuration key "${key}" not found`);
    }
    return config[key];
  }),
});

// Helper function para criar mock do PublisherService
export const createMockPublisherService = () => ({
  sendMessage: jest.fn(),
});

// Matcher customizado para verificar chamadas de métodos assíncronos
expect.extend({
  toHaveBeenCalledWithAsync(received, ...args) {
    const pass = received.mock.calls.some((call: any[]) => 
      call.length === args.length && 
      call.every((arg, index) => this.equals(arg, args[index]))
    );
    
    if (pass) {
      return {
        message: () => `expected ${received} not to have been called with ${args}`,
        pass: true,
      };
    } else {
      return {
        message: () => `expected ${received} to have been called with ${args}`,
        pass: false,
      };
    }
  },
});

// Tipos para os matchers customizados
declare global {
  namespace jest {
    interface Matchers<R> {
      toHaveBeenCalledWithAsync(...args: any[]): R;
    }
  }
}
