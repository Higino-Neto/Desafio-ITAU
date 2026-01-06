import { IsPositive, MaxDate } from "class-validator";
import { Type } from "class-transformer";

export class CreateTransacaoDTO {
    @IsPositive()
    valor: number;

    @Type(() => Date)
    @MaxDate(new Date())
    dataHora: Date;
}