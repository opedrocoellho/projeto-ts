export interface UsuarioDTO {
    nome: string;
    email: string;
    idade: number;
    ativo: boolean;
}
export declare class Usuario {
    nome: string;
    email: string;
    idade: number;
    ativo: boolean;
    constructor(nome: string, email: string, idade: number, ativo: boolean);
    apresentar(): string;
}
//# sourceMappingURL=usuario.d.ts.map