import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, HttpStatus } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import request from 'supertest';
import { App } from 'supertest/types';
import { CreditoModule } from '../src/credito/credito.module';
import { Credito } from '../src/credito/credito.entity';
import { PublisherService } from '../src/publisher/publisher.service';

describe('Credito Module (e2e)', () => {
  let app: INestApplication<App>;
  let creditoRepository: Repository<Credito>;

  const mockCreditoRepository = {
    find: jest.fn(),
    findOneBy: jest.fn(),
    save: jest.fn(),
    create: jest.fn(),
    delete: jest.fn(),
    clear: jest.fn(),
  };

  const mockPublisherService = {
    sendMessage: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn((key: string) => {
      const config = {
        'RABBITMQ_HOST': 'amqp://localhost:5672',
      };
      return config[key];
    }),
  };

  const createMockCredito = (overrides: Partial<Credito> = {}): Credito => ({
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

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [CreditoModule],
    })
      .overrideProvider(getRepositoryToken(Credito))
      .useValue(mockCreditoRepository)
      .overrideProvider(PublisherService)
      .useValue(mockPublisherService)
      .overrideProvider(ConfigService)
      .useValue(mockConfigService)
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    creditoRepository = moduleFixture.get<Repository<Credito>>(getRepositoryToken(Credito));
  });

  afterEach(async () => {
    await app.close();
    jest.clearAllMocks();
  });

  describe('GET /api/creditos/:numeroNfse', () => {
    it('should return creditos successfully', async () => {
      // Arrange
      const numeroNfse = 'NFSE001';
      const creditos = [
        createMockCredito({ id: 1, numeroCredito: 'CRED001' }),
        createMockCredito({ id: 2, numeroCredito: 'CRED002' }),
      ];
      mockCreditoRepository.find.mockResolvedValue(creditos);

      // Act & Assert
      const response = await request(app.getHttpServer())
        .get(`/api/creditos/${numeroNfse}`)
        .expect(HttpStatus.OK);

      expect(response.body).toHaveLength(2);
      expect(response.body[0]).toMatchObject({
        numeroCredito: 'CRED001',
        numeroNfse: numeroNfse,
      });
      expect(mockPublisherService.sendMessage).toHaveBeenCalledWith(
        `Créditos Constituídos: ${JSON.stringify(creditos)}`
      );
    });

    it('should return empty array for non-existent numeroNfse', async () => {
      // Arrange
      const numeroNfse = 'NFSE999';
      mockCreditoRepository.find.mockResolvedValue([]);

      // Act & Assert
      const response = await request(app.getHttpServer())
        .get(`/api/creditos/${numeroNfse}`)
        .expect(HttpStatus.OK);

      expect(response.body).toEqual([]);
      expect(mockCreditoRepository.find).toHaveBeenCalledWith({
        where: { numeroNfse },
      });
    });

    it('should handle special characters in numeroNfse', async () => {
      // Arrange
      const numeroNfse = 'NFSE-001/2024';
      const creditos = [createMockCredito({ numeroNfse })];
      mockCreditoRepository.find.mockResolvedValue(creditos);

      // Act & Assert
      await request(app.getHttpServer())
        .get(`/api/creditos/${encodeURIComponent(numeroNfse)}`)
        .expect(HttpStatus.OK);

      expect(mockCreditoRepository.find).toHaveBeenCalledWith({
        where: { numeroNfse },
      });
    });

    it('should return 500 when repository throws error', async () => {
      // Arrange
      const numeroNfse = 'NFSE001';
      mockCreditoRepository.find.mockRejectedValue(new Error('Database connection failed'));

      // Act & Assert
      await request(app.getHttpServer())
        .get(`/api/creditos/${numeroNfse}`)
        .expect(HttpStatus.INTERNAL_SERVER_ERROR);

      expect(mockPublisherService.sendMessage).not.toHaveBeenCalled();
    });
  });

  describe('GET /api/creditos/credito/:numeroCredito', () => {
    it('should return credito details successfully', async () => {
      // Arrange
      const numeroCredito = 'CRED001';
      const credito = createMockCredito({ numeroCredito });
      mockCreditoRepository.findOneBy.mockResolvedValue(credito);

      // Act & Assert
      const response = await request(app.getHttpServer())
        .get(`/api/creditos/credito/${numeroCredito}`)
        .expect(HttpStatus.OK);

      expect(response.body).toMatchObject({
        numeroCredito,
        numeroNfse: 'NFSE001',
        valorIssqn: 100.50,
      });
      expect(mockPublisherService.sendMessage).toHaveBeenCalledWith(
        `Créditos Detalhados: ${JSON.stringify(credito)}`
      );
    });

    it('should return 404 for non-existent numeroCredito', async () => {
      // Arrange
      const numeroCredito = 'CRED999';
      mockCreditoRepository.findOneBy.mockResolvedValue(null);

      // Act & Assert
      await request(app.getHttpServer())
        .get(`/api/creditos/credito/${numeroCredito}`)
        .expect(HttpStatus.NOT_FOUND);

      expect(mockCreditoRepository.findOneBy).toHaveBeenCalledWith({
        numeroCredito,
      });
      expect(mockPublisherService.sendMessage).not.toHaveBeenCalled();
    });

    it('should handle special characters in numeroCredito', async () => {
      // Arrange
      const numeroCredito = 'CRED-001/2024';
      const credito = createMockCredito({ numeroCredito });
      mockCreditoRepository.findOneBy.mockResolvedValue(credito);

      // Act & Assert
      await request(app.getHttpServer())
        .get(`/api/creditos/credito/${encodeURIComponent(numeroCredito)}`)
        .expect(HttpStatus.OK);

      expect(mockCreditoRepository.findOneBy).toHaveBeenCalledWith({
        numeroCredito,
      });
    });

    it('should return 500 when repository throws error', async () => {
      // Arrange
      const numeroCredito = 'CRED001';
      mockCreditoRepository.findOneBy.mockRejectedValue(new Error('Database timeout'));

      // Act & Assert
      await request(app.getHttpServer())
        .get(`/api/creditos/credito/${numeroCredito}`)
        .expect(HttpStatus.INTERNAL_SERVER_ERROR);

      expect(mockPublisherService.sendMessage).not.toHaveBeenCalled();
    });
  });

  describe('Data validation and edge cases', () => {
    it('should handle empty string parameters', async () => {
      await request(app.getHttpServer())
        .get('/api/creditos/')
        .expect(HttpStatus.NOT_FOUND);

      await request(app.getHttpServer())
        .get('/api/creditos/credito/')
        .expect(HttpStatus.NOT_FOUND);
    });

    it('should handle very long parameter values', async () => {
      const longString = 'A'.repeat(1000);
      mockCreditoRepository.find.mockResolvedValue([]);

      await request(app.getHttpServer())
        .get(`/api/creditos/${longString}`)
        .expect(HttpStatus.OK);

      expect(mockCreditoRepository.find).toHaveBeenCalledWith({
        where: { numeroNfse: longString },
      });
    });

    it('should handle credito with all numeric values as zero', async () => {
      const credito = createMockCredito({
        valorIssqn: 0,
        aliquota: 0,
        valorFaturado: 0,
        valorDeducao: 0,
        baseCalculo: 0,
      });
      mockCreditoRepository.findOneBy.mockResolvedValue(credito);

      const response = await request(app.getHttpServer())
        .get('/api/creditos/credito/CRED001')
        .expect(HttpStatus.OK);

      expect(response.body.valorIssqn).toBe(0);
      expect(response.body.aliquota).toBe(0);
    });

    it('should handle credito with simplesNacional false', async () => {
      const credito = createMockCredito({ simplesNacional: false });
      mockCreditoRepository.findOneBy.mockResolvedValue(credito);

      const response = await request(app.getHttpServer())
        .get('/api/creditos/credito/CRED001')
        .expect(HttpStatus.OK);

      expect(response.body.simplesNacional).toBe(false);
    });
  });

  describe('Performance and concurrent requests', () => {
    it('should handle multiple concurrent requests', async () => {
      const numeroNfse = 'NFSE001';
      const creditos = [createMockCredito()];
      mockCreditoRepository.find.mockResolvedValue(creditos);

      const promises = Array.from({ length: 10 }, () =>
        request(app.getHttpServer())
          .get(`/api/creditos/${numeroNfse}`)
          .expect(HttpStatus.OK)
      );

      const responses = await Promise.all(promises);

      responses.forEach(response => {
        expect(response.body).toEqual(creditos);
      });

      expect(mockCreditoRepository.find).toHaveBeenCalledTimes(10);
    });
  });
});
