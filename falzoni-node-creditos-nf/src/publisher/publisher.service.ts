import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';

@Injectable()
export class PublisherService {
    private client: ClientProxy;

    constructor(private configService: ConfigService) {
        this.client = ClientProxyFactory.create({
            transport: Transport.RMQ,
            options: {
                urls: [this.configService.get<string>('RABBITMQ_HOST')!],
                queue: 'fila.logs',
                queueOptions: {
                    durable: false
                }
            }
        });
    }

    public sendMessage(message: any) {
        this.client.emit('log', message);
    }
}
