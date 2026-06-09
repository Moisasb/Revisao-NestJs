// DATA TRANSFER OBJECT - DTO
//  Será um molde para os dados que serão recebidos na requisição

//export class CriarProdutoDTO {
  //  nome: string;
    //preco: number;
    //descricao: string;
//}

import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CriarProdutoDTO {
    @IsString()
    @IsNotEmpty()
    nome: string;

    @IsNumber()
    preco: number;
}