import { Injectable } from '@nestjs/common';
import { CreateTransacaoDTO } from './dto/create-transacao.dto';

@Injectable()
export class TransacaoService {
    private transacoes: {}[] = [];

    create(body: CreateTransacaoDTO) {
        return this.transacoes.push(body);
    }
}
