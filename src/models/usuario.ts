export interface UsuarioDTO {
    nome: string;
    email: string;
    idade: number;
    ativo: boolean;
}

export class Usuario {
    constructor(
        public nome: string,
        public email: string,
        public idade: number,
        public ativo: boolean
    ) {}

    apresentar(): string {
        return `Ola, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
}

