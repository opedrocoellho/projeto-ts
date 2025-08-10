"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Usuario = void 0;
class Usuario {
    constructor(nome, email, idade, ativo) {
        this.nome = nome;
        this.email = email;
        this.idade = idade;
        this.ativo = ativo;
    }
    apresentar() {
        return `Ola, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
}
exports.Usuario = Usuario;
//# sourceMappingURL=usuario.js.map