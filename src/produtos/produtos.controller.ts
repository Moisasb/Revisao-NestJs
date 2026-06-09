import { Controller, Get, Post, Body} from '@nestjs/common';
// depois de programar a resposta do service, podemos importa-lo
import { ProdutosService } from './produtos.service';
// importando o molde DTO para criação de produtos
import { CriarProdutoDTO } from './dto/criar-produto.dto';

@Controller('produtos')
export class ProdutosController {
    constructor(private readonly produtosService: ProdutosService) {}

    @Get()
    listar() {
    //return 'Lista de produtos';
    return this.produtosService.listar();
    }

    @Post()
   // criar() {
   //     return 'Produto cadastradco com sucesso';
   // }
    criar(@Body() produto:CriarProdutoDTO) {
        return produto;
    }
}
