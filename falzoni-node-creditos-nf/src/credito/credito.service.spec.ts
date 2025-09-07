import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreditoService } from './credito.service';
import { Credito } from './credito.entity';

describe('CreditoService', () => {
  let service: CreditoService;
  let repository: Repository<Credito>;

  const mockRepository = {
    find: jest.fn(),
    findOneBy: jest.fn(),
    save: jest.fn(),
    create: jest.fn(),
    delete: jest.fn(),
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
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreditoService,
        {
          provide: getRepositoryToken(Credito),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<CreditoService>(CreditoService);
    repository = module.get<Repository<Credito>>(getRepositoryToken(Credito));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAllByNumeroNfse', () => {
    it('should return an array of creditos for a given numeroNfse', async () => {
      const numeroNfse = 'NFSE001';
      const expectedCreditos = [mockCredito];

      mockRepository.find.mockResolvedValue(expectedCreditos);

      const result = await service.findAllByNumeroNfse(numeroNfse);

      expect(repository.find).toHaveBeenCalledWith({ where: { numeroNfse } });
      expect(result).toEqual(expectedCreditos);
    });

    it('should return empty array when no creditos found', async () => {
      const numeroNfse = 'NFSE999';
      mockRepository.find.mockResolvedValue([]);

      const result = await service.findAllByNumeroNfse(numeroNfse);

      expect(repository.find).toHaveBeenCalledWith({ where: { numeroNfse } });
      expect(result).toEqual([]);
    });

    it('should throw an error when repository fails', async () => {
      const numeroNfse = 'NFSE001';
      const error = new Error('Database error');
      
      mockRepository.find.mockRejectedValue(error);

      await expect(service.findAllByNumeroNfse(numeroNfse)).rejects.toThrow('Database error');
    });
  });

  describe('findByNumeroCredito', () => {
    it('should return a credito for a given numeroCredito', async () => {
      const numeroCredito = 'CRED001';
      
      mockRepository.findOneBy.mockResolvedValue(mockCredito);

      const result = await service.findByNumeroCredito(numeroCredito);

      expect(repository.findOneBy).toHaveBeenCalledWith({ numeroCredito });
      expect(result).toEqual(mockCredito);
    });

    it('should return null when credito not found', async () => {
      const numeroCredito = 'CRED999';
      
      mockRepository.findOneBy.mockResolvedValue(null);

      const result = await service.findByNumeroCredito(numeroCredito);

      expect(repository.findOneBy).toHaveBeenCalledWith({ numeroCredito });
      expect(result).toBeNull();
    });

    it('should throw an error when repository fails', async () => {
      const numeroCredito = 'CRED001';
      const error = new Error('Database error');
      
      mockRepository.findOneBy.mockRejectedValue(error);

      await expect(service.findByNumeroCredito(numeroCredito)).rejects.toThrow('Database error');
    });
  });
});
