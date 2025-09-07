import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, HttpStatus } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './../src/app.module';
import { Credito } from './../src/credito/credito.entity';
import { PublisherService } from './../src/publisher/publisher.service';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let creditoRepository: Repository<Credito>;
  let publisherService: PublisherService;

  const mockCreditoRepository = {
    find: jest.fn(),
    findOneBy: jest.fn(),
    save: jest.fn(),
    create: jest.fn(),
    delete: jest.fn(),
  };

  const mockPublisherService = {
    sendMessage: jest.fn(),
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
        'PORT': 3000,
      };
      return config[key];
    }),
  };

  const mockCredito: Credito = {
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
  };

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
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
    publisherService = moduleFixture.get<PublisherService>(PublisherService);
  });

  afterEach(async () => {
    await app.close();
    jest.clearAllMocks();
  });

  describe('/api/creditos/:numeroNfse (GET)', () => {
    it('should return creditos for valid numeroNfse', () => {
      const numeroNfse = 'NFSE001';
      const expectedCreditos = [mockCredito];

      mockCreditoRepository.find.mockResolvedValue(expectedCreditos);

      return request(app.getHttpServer())
        .get(`/api/creditos/${numeroNfse}`)
        .expect(HttpStatus.OK)
        .expect((res) => {
          expect(res.body).toEqual(expectedCreditos);
          expect(mockCreditoRepository.find).toHaveBeenCalledWith({ 
            where: { numeroNfse } 
          });
          expect(mockPublisherService.sendMessage).toHaveBeenCalledWith(
            `Créditos Constituídos: ${JSON.stringify(expectedCreditos)}`
          );
        });
    });

    it('should return empty array when no creditos found', () => {
      const numeroNfse = 'NFSE999';
      mockCreditoRepository.find.mockResolvedValue([]);

      return request(app.getHttpServer())
        .get(`/api/creditos/${numeroNfse}`)
        .expect(HttpStatus.OK)
        .expect((res) => {
          expect(res.body).toEqual([]);
          expect(mockCreditoRepository.find).toHaveBeenCalledWith({ 
            where: { numeroNfse } 
          });
        });
    });

    it('should return internal server error when repository fails', () => {
      const numeroNfse = 'NFSE001';
      mockCreditoRepository.find.mockRejectedValue(new Error('Database error'));

      return request(app.getHttpServer())
        .get(`/api/creditos/${numeroNfse}`)
        .expect(HttpStatus.INTERNAL_SERVER_ERROR);
    });
  });

  describe('/api/creditos/credito/:numeroCredito (GET)', () => {
    it('should return credito for valid numeroCredito', () => {
      const numeroCredito = 'CRED001';
      mockCreditoRepository.findOneBy.mockResolvedValue(mockCredito);

      return request(app.getHttpServer())
        .get(`/api/creditos/credito/${numeroCredito}`)
        .expect(HttpStatus.OK)
        .expect((res) => {
          expect(res.body).toEqual(mockCredito);
          expect(mockCreditoRepository.findOneBy).toHaveBeenCalledWith({ 
            numeroCredito 
          });
          expect(mockPublisherService.sendMessage).toHaveBeenCalledWith(
            `Créditos Detalhados: ${JSON.stringify(mockCredito)}`
          );
        });
    });

    it('should return not found when credito does not exist', () => {
      const numeroCredito = 'CRED999';
      mockCreditoRepository.findOneBy.mockResolvedValue(null);

      return request(app.getHttpServer())
        .get(`/api/creditos/credito/${numeroCredito}`)
        .expect(HttpStatus.NOT_FOUND);
    });

    it('should return internal server error when repository fails', () => {
      const numeroCredito = 'CRED001';
      mockCreditoRepository.findOneBy.mockRejectedValue(new Error('Database error'));

      return request(app.getHttpServer())
        .get(`/api/creditos/credito/${numeroCredito}`)
        .expect(HttpStatus.INTERNAL_SERVER_ERROR);
    });
  });

  describe('Swagger Documentation', () => {
    it('should serve swagger documentation at /swagger', () => {
      return request(app.getHttpServer())
        .get('/swagger')
        .expect(HttpStatus.OK)
        .expect((res) => {
          expect(res.text).toContain('swagger-ui');
        });
    });

    it('should serve swagger json at /v1/swagger.json', () => {
      return request(app.getHttpServer())
        .get('/v1/swagger.json')
        .expect(HttpStatus.OK)
        .expect((res) => {
          expect(res.body).toHaveProperty('openapi');
          expect(res.body).toHaveProperty('info');
          expect(res.body.info.title).toBe('Falzoni Crédito de NFSe');
        });
    });
  });
});
