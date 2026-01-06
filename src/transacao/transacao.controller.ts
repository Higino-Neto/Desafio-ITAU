import { Controller, Post, Body } from '@nestjs/common';
import { TransacaoService } from './transacao.service';
import { CreateTransacaoDTO } from './dto/create-transacao.dto';

@Controller('transacao')
export class TransacaoController {
  constructor(private readonly transacaoService: TransacaoService) {}

  @Post()
  create(@Body() body: CreateTransacaoDTO) {
    return this.transacaoService.create(body);
  }
}
