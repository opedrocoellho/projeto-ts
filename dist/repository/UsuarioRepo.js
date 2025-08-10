"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioRepo = void 0;
const prisma_1 = require("../infra/prisma");
const client_1 = require("@prisma/client");
const Usuario_1 = require("../models/Usuario");
const validations_1 = require("../utils/validations");
class UsuarioRepo {
    // CREATE
    async add(dto) {
        (0, validations_1.assert)((0, validations_1.isNonEmpty)(dto.nome), "Nome é obrigatório.");
        (0, validations_1.assert)((0, validations_1.isValidEmail)(dto.email), "E-mail inválido.");
        (0, validations_1.assert)(Number.isInteger(dto.idade) && dto.idade > 0, "Idade inválida.");
        const jaExiste = await prisma_1.prisma.usuario.findUnique({ where: { email: dto.email } });
        (0, validations_1.assert)(!jaExiste, "E-mail já cadastrado.");
        return prisma_1.prisma.usuario.create({
            data: { nome: dto.nome, email: dto.email, idade: dto.idade, ativo: dto.ativo }
        });
    }
    // READ - list
    async list() {
        return prisma_1.prisma.usuario.findMany({ orderBy: { id: "asc" } });
    }
    // READ - by email
    async findByEmail(email) {
        return prisma_1.prisma.usuario.findUnique({ where: { email } });
    }
    // UPDATE (parcial)
    async update(email, patch) {
        var _a, _b, _c, _d;
        const user = await this.findByEmail(email);
        (0, validations_1.assert)(!!user, "Usuário não encontrado.");
        if (patch.nome !== undefined)
            (0, validations_1.assert)((0, validations_1.isNonEmpty)(patch.nome), "Nome inválido.");
        if (patch.email !== undefined) {
            (0, validations_1.assert)((0, validations_1.isValidEmail)(patch.email), "E-mail inválido.");
            const conflito = await this.findByEmail(patch.email);
            (0, validations_1.assert)(!conflito, "E-mail já cadastrado.");
        }
        if (patch.idade !== undefined)
            (0, validations_1.assert)(Number.isInteger(patch.idade) && patch.idade > 0, "Idade inválida.");
        return prisma_1.prisma.usuario.update({
            where: { email },
            data: {
                nome: (_a = patch.nome) !== null && _a !== void 0 ? _a : undefined,
                email: (_b = patch.email) !== null && _b !== void 0 ? _b : undefined,
                idade: (_c = patch.idade) !== null && _c !== void 0 ? _c : undefined,
                ativo: (_d = patch.ativo) !== null && _d !== void 0 ? _d : undefined,
            }
        });
    }
    // DELETE
    async remove(email) {
        const user = await this.findByEmail(email);
        if (!user)
            return false;
        await prisma_1.prisma.usuario.delete({ where: { email } });
        return true;
    }
}
exports.UsuarioRepo = UsuarioRepo;
//# sourceMappingURL=UsuarioRepo.js.map