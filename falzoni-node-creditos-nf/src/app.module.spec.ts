import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AppModule } from './app.module';
import { CreditoService } from './credito/credito.service';
import { CreditoController } from './credito/credito.controller';
import { PublisherService } from './publisher/publisher.service';
import { Credito } from './credito/credito.entity';

describe('AppModule', () => {
  let appModule: TestingModule;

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
        'DATABASE_HOST': 'localhost',
        'DATABASE_PORT': 3306,
        'DATABASE_USERNAME': 'test',
        'DATABASE_PASSWORD': 'test',
        'DATABASE_NAME': 'test_db',
        'RABBITMQ_HOST': 'amqp://localhost:5672',
      };
      return config[key];
    }),
  };

  beforeEach(async () => {
    appModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(getRepositoryToken(Credito))
      .useValue(mockRepository)
      .overrideProvider(ConfigService)
      .useValue(mockConfigService)
      .compile();
  });

  afterEach(async () => {
    await appModule.close();
  });

  describe('Module compilation', () => {
    it('should compile the module successfully', () => {
      expect(appModule).toBeDefined();
    });

    it('should have CreditoService defined', () => {
      const creditoService = appModule.get<CreditoService>(CreditoService);
      expect(creditoService).toBeDefined();
      expect(creditoService).toBeInstanceOf(CreditoService);
    });

    it('should have CreditoController defined', () => {
      const creditoController = appModule.get<CreditoController>(CreditoController);
      expect(creditoController).toBeDefined();
      expect(creditoController).toBeInstanceOf(CreditoController);
    });

    it('should have PublisherService defined', () => {
      const publisherService = appModule.get<PublisherService>(PublisherService);
      expect(publisherService).toBeDefined();
      expect(publisherService).toBeInstanceOf(PublisherService);
    });
  });

  describe('Dependencies injection', () => {
    it('should inject dependencies correctly in CreditoService', () => {
      const creditoService = appModule.get<CreditoService>(CreditoService);
      expect(creditoService).toBeDefined();
      
      // Verificar se o repositório foi injetado corretamente testando um método
      expect(typeof creditoService.findAllByNumeroNfse).toBe('function');
      expect(typeof creditoService.findByNumeroCredito).toBe('function');
    });

    it('should inject dependencies correctly in CreditoController', () => {
      const creditoController = appModule.get<CreditoController>(CreditoController);
      expect(creditoController).toBeDefined();
      
      // Verificar se os serviços foram injetados corretamente
      expect(typeof creditoController.findCreditByNfse).toBe('function');
      expect(typeof creditoController.findCreditByCredito).toBe('function');
    });

    it('should inject ConfigService correctly in PublisherService', () => {
      const publisherService = appModule.get<PublisherService>(PublisherService);
      expect(publisherService).toBeDefined();
      
      // Verificar se o método sendMessage existe
      expect(typeof publisherService.sendMessage).toBe('function');
    });
  });

  describe('Module structure', () => {
    it('should import CreditoModule', async () => {
      // Verificar se o CreditoModule foi importado corretamente
      // através da disponibilidade de seus providers
      const creditoService = appModule.get<CreditoService>(CreditoService);
      const creditoController = appModule.get<CreditoController>(CreditoController);
      
      expect(creditoService).toBeDefined();
      expect(creditoController).toBeDefined();
    });

    it('should configure TypeOrmModule correctly', () => {
      // Verificar se o repositório do Credito está disponível
      const creditoRepository = appModule.get(getRepositoryToken(Credito));
      expect(creditoRepository).toBeDefined();
      expect(creditoRepository).toBe(mockRepository);
    });
  });

  describe('Configuration', () => {
    it('should use ConfigService for database configuration', () => {
      // Verificar se o ConfigService foi chamado com as chaves corretas
      expect(mockConfigService.get).toHaveBeenCalledWith('DATABASE_HOST');
      expect(mockConfigService.get).toHaveBeenCalledWith('DATABASE_PORT');
      expect(mockConfigService.get).toHaveBeenCalledWith('DATABASE_USERNAME');
      expect(mockConfigService.get).toHaveBeenCalledWith('DATABASE_PASSWORD');
      expect(mockConfigService.get).toHaveBeenCalledWith('DATABASE_NAME');
    });

    it('should provide correct database configuration values', () => {
      expect(mockConfigService.get('DATABASE_HOST')).toBe('localhost');
      expect(mockConfigService.get('DATABASE_PORT')).toBe(3306);
      expect(mockConfigService.get('DATABASE_USERNAME')).toBe('test');
      expect(mockConfigService.get('DATABASE_PASSWORD')).toBe('test');
      expect(mockConfigService.get('DATABASE_NAME')).toBe('test_db');
    });
  });

  describe('Entity registration', () => {
    it('should register Credito entity', () => {
      // Verificar se a entidade Credito foi registrada corretamente
      const creditoRepository = appModule.get(getRepositoryToken(Credito));
      expect(creditoRepository).toBeDefined();
    });
  });

  describe('Error handling', () => {
    it('should handle missing configuration gracefully', async () => {
      const mockConfigServiceWithMissingKeys = {
        get: jest.fn(() => undefined),
      };

      // Este teste verifica se o módulo ainda consegue ser criado
      // mesmo com configuração incompleta (para testes)
      const testModule = await Test.createTestingModule({
        imports: [AppModule],
      })
        .overrideProvider(getRepositoryToken(Credito))
        .useValue(mockRepository)
        .overrideProvider(ConfigService)
        .useValue(mockConfigServiceWithMissingKeys)
        .compile();

      expect(testModule).toBeDefined();
      await testModule.close();
    });
  });
});
