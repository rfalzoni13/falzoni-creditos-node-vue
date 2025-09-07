import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Credito {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        name: 'numero_credito',
        length: 50
    })
    numeroCredito: string;

    @Column({
        name: 'numero_nfse',
        length: 50
    })
    numeroNfse: string;

    @Column({
        name: 'data_constituicao',
        type: 'date'
    })
    dataConstituicao: Date;

    @Column({
        name: 'valor_issqn',
        type: 'decimal',
        precision: 15,
        scale: 2
    })
    valorIssqn: number;

    @Column({
        name: 'tipo_credito',
        length: 50
    })
    tipoCredito: string;

    @Column({
        name: 'simples_nacional'
    })
    simplesNacional: boolean;

    @Column({
        type: 'decimal',
        precision: 15,
        scale: 2
    })
    aliquota: number;

    @Column({
        name: 'valor_faturado',
        type: 'decimal',
        precision: 15,
        scale: 2
    })
    valorFaturado: number;

    @Column({
        name: 'valor_deducao',
        type: 'decimal',
        precision: 15,
        scale: 2
    })
    valorDeducao: number;

    @Column({
        name: 'base_calculo',
        type: 'decimal',
        precision: 15,
        scale: 2
    })
    baseCalculo: number;
}
