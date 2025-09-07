import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Credito } from './credito.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CreditoService {
    constructor(
        @InjectRepository(Credito)
        private readonly repository: Repository<Credito>
    ) {}

    findAllByNumeroNfse(numeroNfse: string): Promise<Credito[]> {
        return this.repository.find({ where: { numeroNfse } });
    }

    findByNumeroCredito(numeroCredito: string): Promise<Credito | null> {
        return this.repository.findOneBy({ numeroCredito });
    }
}
