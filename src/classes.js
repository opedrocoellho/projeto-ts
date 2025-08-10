"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Usuario {
    nome;
    email;
    idade;
    ativo;
    constructor(nome, email, idade, ativo) {
        this.nome = nome;
        this.email = email;
        this.idade = idade;
        this.ativo = ativo;
    }
    apresentar() {
        return 'Óla, meu nome é{$this.nome} e tenho ${this.idade} anos';
    }
}
const usuario2 = new Usuario("Laura", "laura@email.com", 25, true);
console.log(usuario2.apresentar());
//# sourceMappingURL=classes.js.map