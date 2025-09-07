import { Controller, Get, HttpStatus, Param, Res } from '@nestjs/common';
import { ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { PublisherService } from '../publisher/publisher.service';
import { CreditoService } from './credito.service';

@ApiTags('Créditos')
@Controller('api/creditos')
export class CreditoController {
    constructor(
        private service: CreditoService,
        private publisherService: PublisherService,
    ) { }

    @ApiOperation({ summary: 'Listar Créditos Constituídos', description: 'Retorna uma lista de créditos constituídos com base no número da NFS-e.' })
    @ApiParam({ name: 'numeroNfse', description: 'Número da NFSe para consulta de crédito' })
    @ApiOkResponse({ description: 'Success', content: { 'application/json': { schema: { type: 'string' } } } })
    @ApiInternalServerErrorResponse({ description: 'Internal Server Error' })
    @Get(':numeroNfse')
    findCreditByNfse(@Param('numeroNfse') numeroNfse: string, @Res() res: Response) {
        this.service.findAllByNumeroNfse(numeroNfse)
            .then(creditos => {
                this.publisherService.sendMessage(`Créditos Constituídos: ${JSON.stringify(creditos)}`);
                res.status(HttpStatus.OK).json(creditos)
            })
            .catch(() => {
                res.status(HttpStatus.INTERNAL_SERVER_ERROR).send();
            })
    }

    @ApiOperation({ summary: 'Obter Créditos Detalhados', description: 'Retorna os detalhes de um crédito constituído específico com base no número do crédito constituído.' })
    @ApiParam({ name: 'numeroCredito', description: 'Número do Crédito para consulta de detalhes' })
    @ApiOkResponse({ description: 'Success', content: { 'application/json': { schema: { type: 'string' } } } })
    @ApiNotFoundResponse({ description: 'Not Found' })
    @ApiInternalServerErrorResponse({ description: 'Internal Server Error' })
    @Get('credito/:numeroCredito')
    findCreditByCredito(@Param('numeroCredito') numeroCredito: string, @Res() res: Response) {
        this.service.findByNumeroCredito(numeroCredito)
            .then(credito => {
                if (credito) {
                this.publisherService.sendMessage(`Créditos Detalhados: ${JSON.stringify(credito)}`);
                    return res.status(HttpStatus.OK).json(credito);
                }
                return res.status(HttpStatus.NOT_FOUND).send();
            })
            .catch(() => {
                res.status(HttpStatus.INTERNAL_SERVER_ERROR).send();
            });
    }
}
