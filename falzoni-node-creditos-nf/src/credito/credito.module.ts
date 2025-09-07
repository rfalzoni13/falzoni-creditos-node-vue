import { Module } from '@nestjs/common';
import { Credito } from './credito.entity';
import { CreditoService } from './credito.service';
import { CreditoController } from './credito.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PublisherService } from '../publisher/publisher.service';
import { ConfigModule } from '@nestjs/config';

@Module({
    imports: [ConfigModule, TypeOrmModule.forFeature([Credito])],
    exports: [TypeOrmModule, ConfigModule],
    providers: [CreditoService, PublisherService],
    controllers: [CreditoController]
})
export class CreditoModule {
    
}
