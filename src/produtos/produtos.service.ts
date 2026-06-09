import { Injectable } from '@nestjs/common';

@Injectable()
export class ProdutosService {
    listar() {
        return 'Produtos vindos do service';
    }
}

