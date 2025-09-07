import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { ClientProxy } from '@nestjs/microservices';
import { PublisherService } from './publisher.service';

// Mock do ClientProxyFactory
jest.mock('@nestjs/microservices', () => ({
  ...jest.requireActual('@nestjs/microservices'),
  ClientProxyFactory: {
    create: jest.fn(),
  },
  Transport: {
    RMQ: 'rmq',
  },
}));

describe('PublisherService', () => {
  let service: PublisherService;
  let configService: ConfigService;
  let mockClient: ClientProxy;

  const mockConfigService = {
    get: jest.fn(),
  };

  beforeEach(async () => {
    mockClient = {
      emit: jest.fn(),
      send: jest.fn(),
      connect: jest.fn(),
      close: jest.fn(),
    } as unknown as ClientProxy;

    // Mock do ClientProxyFactory.create
    const { ClientProxyFactory } = require('@nestjs/microservices');
    ClientProxyFactory.create.mockReturnValue(mockClient);

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PublisherService,
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<PublisherService>(PublisherService);
    configService = module.get<ConfigService>(ConfigService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('constructor', () => {
    it('should create client with correct configuration', () => {
      const rabbitmqHost = 'amqp://localhost:5672';
      mockConfigService.get.mockReturnValue(rabbitmqHost);

      // Criar uma nova instância para testar o constructor
      new PublisherService(configService);

      expect(configService.get).toHaveBeenCalledWith('RABBITMQ_HOST');
      
      const { ClientProxyFactory, Transport } = require('@nestjs/microservices');
      expect(ClientProxyFactory.create).toHaveBeenCalledWith({
        transport: Transport.RMQ,
        options: {
          urls: [rabbitmqHost],
          queue: 'fila.logs',
          queueOptions: {
            durable: false,
          },
        },
      });
    });
  });

  describe('sendMessage', () => {
    it('should emit message to client', () => {
      const message = 'Test message';

      service.sendMessage(message);

      expect(mockClient.emit).toHaveBeenCalledWith('log', message);
    });

    it('should emit object message to client', () => {
      const message = { type: 'info', content: 'Test object message' };

      service.sendMessage(message);

      expect(mockClient.emit).toHaveBeenCalledWith('log', message);
    });

    it('should handle null message', () => {
      service.sendMessage(null);

      expect(mockClient.emit).toHaveBeenCalledWith('log', null);
    });

    it('should handle undefined message', () => {
      service.sendMessage(undefined);

      expect(mockClient.emit).toHaveBeenCalledWith('log', undefined);
    });
  });
});
