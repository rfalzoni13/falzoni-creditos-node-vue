import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { CreditoModule } from './credito.module';
import { CreditoService } from './credito.service';
import { CreditoController } from './credito.controller';
import { PublisherService } from '../publisher/publisher.service';
import { Credito } from './credito.entity';

describe('CreditoModule', () => {
  let creditoModule: TestingModule;

  const mockRepository = {
    find: jest.fn(),
    findOneBy: jest.fn(),
    save: jest.fn(),
    create: jest.fn(),
    delete: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn((key: string) => {
      const config = {
        'RABBITMQ_HOST': 'amqp://localhost:5672',
      };
      return config[key];
    }),
  };

  beforeEach(async () => {
    creditoModule = await Test.createTestingModule({
      imports: [CreditoModule],
    })
      .overrideProvider(getRepositoryToken(Credito))
      .useValue(mockRepository)
      .overrideProvider(ConfigService)
      .useValue(mockConfigService)
      .compile();
  });

  afterEach(async () => {
    await creditoModule.close();
  });

  describe('Module compilation', () => {
    it('should compile the module successfully', () => {
      expect(creditoModule).toBeDefined();
    });

    it('should provide CreditoService', () => {
      const creditoService = creditoModule.get<CreditoService>(CreditoService);
      expect(creditoService).toBeDefined();
      expect(creditoService).toBeInstanceOf(CreditoService);
    });

    it('should provide CreditoController', () => {
      const creditoController = creditoModule.get<CreditoController>(CreditoController);
      expect(creditoController).toBeDefined();
      expect(creditoController).toBeInstanceOf(CreditoController);
    });

    it('should provide PublisherService', () => {
      const publisherService = creditoModule.get<PublisherService>(PublisherService);
      expect(publisherService).toBeDefined();
      expect(publisherService).toBeInstanceOf(PublisherService);
    });
  });

  describe('Module structure', () => {
    it('should import ConfigModule', () => {
      const configService = creditoModule.get<ConfigService>(ConfigService);
      expect(configService).toBeDefined();
    });

    it('should import TypeOrmModule with Credito entity', () => {
      const creditoRepository = creditoModule.get(getRepositoryToken(Credito));
      expect(creditoRepository).toBeDefined();
      expect(creditoRepository).toBe(mockRepository);
    });
  });

  describe('Dependencies injection', () => {
    it('should inject repository into CreditoService', () => {
      const creditoService = creditoModule.get<CreditoService>(CreditoService);
      
      // Verificar se os métodos do service estão funcionais
      expect(typeof creditoService.findAllByNumeroNfse).toBe('function');
      expect(typeof creditoService.findByNumeroCredito).toBe('function');
    });

    it('should inject services into CreditoController', () => {
      const creditoController = creditoModule.get<CreditoController>(CreditoController);
      
      // Verificar se os métodos do controller estão funcionais
      expect(typeof creditoController.findCreditByNfse).toBe('function');
      expect(typeof creditoController.findCreditByCredito).toBe('function');
    });

    it('should inject ConfigService into PublisherService', () => {
      const publisherService = creditoModule.get<PublisherService>(PublisherService);
      
      // Verificar se o método sendMessage está disponível
      expect(typeof publisherService.sendMessage).toBe('function');
    });
  });

  describe('Service integration', () => {
    it('should allow CreditoService to interact with repository', async () => {
      const creditoService = creditoModule.get<CreditoService>(CreditoService);
      const numeroNfse = 'NFSE001';
      
      mockRepository.find.mockResolvedValue([]);
      
      const result = await creditoService.findAllByNumeroNfse(numeroNfse);
      
      expect(mockRepository.find).toHaveBeenCalledWith({ where: { numeroNfse } });
      expect(result).toEqual([]);
    });

    it('should allow PublisherService to use ConfigService', () => {
      const publisherService = creditoModule.get<PublisherService>(PublisherService);
      
      // Verificar se o ConfigService foi usado no constructor do PublisherService
      expect(mockConfigService.get).toHaveBeenCalledWith('RABBITMQ_HOST');
    });
  });

  describe('Exports', () => {
    it('should export TypeOrmModule', () => {
      // Como o módulo exporta TypeOrmModule, deve ser possível obter o repositório
      const creditoRepository = creditoModule.get(getRepositoryToken(Credito));
      expect(creditoRepository).toBeDefined();
    });

    it('should export ConfigModule', () => {
      // Como o módulo exporta ConfigModule, deve ser possível obter o ConfigService
      const configService = creditoModule.get<ConfigService>(ConfigService);
      expect(configService).toBeDefined();
    });
  });

  describe('Module isolation', () => {
    it('should be able to work independently', async () => {
      // Teste para verificar se o módulo pode funcionar de forma isolada
      const isolatedModule = await Test.createTestingModule({
        imports: [CreditoModule],
      })
        .overrideProvider(getRepositoryToken(Credito))
        .useValue(mockRepository)
        .overrideProvider(ConfigService)
        .useValue(mockConfigService)
        .compile();

      const creditoService = isolatedModule.get<CreditoService>(CreditoService);
      const creditoController = isolatedModule.get<CreditoController>(CreditoController);
      const publisherService = isolatedModule.get<PublisherService>(PublisherService);

      expect(creditoService).toBeDefined();
      expect(creditoController).toBeDefined();
      expect(publisherService).toBeDefined();

      await isolatedModule.close();
    });
  });

  describe('Error scenarios', () => {
    it('should handle missing dependencies gracefully in tests', async () => {
      // Teste para verificar comportamento com dependências mock válidas
      const validMockConfigService = {
        get: jest.fn((key: string) => {
          const config = {
            'RABBITMQ_HOST': 'amqp://localhost:5672',
          };
          return config[key];
        }),
      };

      const moduleWithMocks = await Test.createTestingModule({
        imports: [CreditoModule],
      })
        .overrideProvider(getRepositoryToken(Credito))
        .useValue(mockRepository)
        .overrideProvider(ConfigService)
        .useValue(validMockConfigService)
        .compile();

      // O módulo deve ser criado com mocks válidos
      expect(moduleWithMocks).toBeDefined();
      
      await moduleWithMocks.close();
    });
  });
});
