import { Test, TestingModule } from '@nestjs/testing';
import { HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { CreditoController } from './credito.controller';
import { CreditoService } from './credito.service';
import { PublisherService } from '../publisher/publisher.service';
import { Credito } from './credito.entity';

describe('CreditoController', () => {
  let controller: CreditoController;
  let creditoService: CreditoService;
  let publisherService: PublisherService;

  const mockCreditoService = {
    findAllByNumeroNfse: jest.fn(),
    findByNumeroCredito: jest.fn(),
  };

  const mockPublisherService = {
    sendMessage: jest.fn(),
  };

  const mockResponse = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis(),
    send: jest.fn().mockReturnThis(),
  } as unknown as Response;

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
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CreditoController],
      providers: [
        {
          provide: CreditoService,
          useValue: mockCreditoService,
        },
        {
          provide: PublisherService,
          useValue: mockPublisherService,
        },
      ],
    }).compile();

    controller = module.get<CreditoController>(CreditoController);
    creditoService = module.get<CreditoService>(CreditoService);
    publisherService = module.get<PublisherService>(PublisherService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findCreditByNfse', () => {
    it('should return creditos and send message when successful', (done) => {
      const numeroNfse = 'NFSE001';
      const expectedCreditos = [mockCredito];

      mockCreditoService.findAllByNumeroNfse.mockResolvedValue(expectedCreditos);

      controller.findCreditByNfse(numeroNfse, mockResponse);

      // Aguardar a execução assíncrona
      setImmediate(() => {
        expect(creditoService.findAllByNumeroNfse).toHaveBeenCalledWith(numeroNfse);
        expect(publisherService.sendMessage).toHaveBeenCalledWith(
          `Créditos Constituídos: ${JSON.stringify(expectedCreditos)}`
        );
        expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.OK);
        expect(mockResponse.json).toHaveBeenCalledWith(expectedCreditos);
        done();
      });
    });

    it('should return internal server error when service fails', (done) => {
      const numeroNfse = 'NFSE001';
      const error = new Error('Database error');

      mockCreditoService.findAllByNumeroNfse.mockRejectedValue(error);

      controller.findCreditByNfse(numeroNfse, mockResponse);

      // Aguardar a execução assíncrona
      setImmediate(() => {
        expect(creditoService.findAllByNumeroNfse).toHaveBeenCalledWith(numeroNfse);
        expect(publisherService.sendMessage).not.toHaveBeenCalled();
        expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
        expect(mockResponse.send).toHaveBeenCalled();
        done();
      });
    });
  });

  describe('findCreditByCredito', () => {
    it('should return credito and send message when found', (done) => {
      const numeroCredito = 'CRED001';

      mockCreditoService.findByNumeroCredito.mockResolvedValue(mockCredito);

      controller.findCreditByCredito(numeroCredito, mockResponse);

      setImmediate(() => {
        expect(creditoService.findByNumeroCredito).toHaveBeenCalledWith(numeroCredito);
        expect(publisherService.sendMessage).toHaveBeenCalledWith(
          `Créditos Detalhados: ${JSON.stringify(mockCredito)}`
        );
        expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.OK);
        expect(mockResponse.json).toHaveBeenCalledWith(mockCredito);
        done();
      });
    });

    it('should return not found when credito does not exist', (done) => {
      const numeroCredito = 'CRED999';

      mockCreditoService.findByNumeroCredito.mockResolvedValue(null);

      controller.findCreditByCredito(numeroCredito, mockResponse);

      setImmediate(() => {
        expect(creditoService.findByNumeroCredito).toHaveBeenCalledWith(numeroCredito);
        expect(publisherService.sendMessage).not.toHaveBeenCalled();
        expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
        expect(mockResponse.send).toHaveBeenCalled();
        done();
      });
    });

    it('should return internal server error when service fails', (done) => {
      const numeroCredito = 'CRED001';
      const error = new Error('Database error');

      mockCreditoService.findByNumeroCredito.mockRejectedValue(error);

      controller.findCreditByCredito(numeroCredito, mockResponse);

      setImmediate(() => {
        expect(creditoService.findByNumeroCredito).toHaveBeenCalledWith(numeroCredito);
        expect(publisherService.sendMessage).not.toHaveBeenCalled();
        expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
        expect(mockResponse.send).toHaveBeenCalled();
        done();
      });
    });
  });
});
