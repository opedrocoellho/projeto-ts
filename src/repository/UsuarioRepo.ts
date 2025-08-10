import { prisma } from "../infra/prisma";
import { Usuario as UsuarioModel } from "@prisma/client";
import { UsuarioDTO } from "../models/Usuario";
import { isValidEmail, isNonEmpty, assert } from "../utils/validations";

export class UsuarioRepo {
  // CREATE
  async add(dto: UsuarioDTO): Promise<UsuarioModel> {
    assert(isNonEmpty(dto.nome), "Nome é obrigatório.");
    assert(isValidEmail(dto.email), "E-mail inválido.");
    assert(Number.isInteger(dto.idade) && dto.idade > 0, "Idade inválida.");

    const jaExiste = await prisma.usuario.findUnique({ where: { email: dto.email }});
    assert(!jaExiste, "E-mail já cadastrado.");

    return prisma.usuario.create({
      data: { nome: dto.nome, email: dto.email, idade: dto.idade, ativo: dto.ativo }
    });
  }

  // READ - list
  async list(): Promise<UsuarioModel[]> {
    return prisma.usuario.findMany({ orderBy: { id: "asc" } });
  }

  // READ - by email
  async findByEmail(email: string): Promise<UsuarioModel | null> {
    return prisma.usuario.findUnique({ where: { email } });
  }

  // UPDATE (parcial)
  async update(email: string, patch: Partial<UsuarioDTO>): Promise<UsuarioModel> {
    const user = await this.findByEmail(email);
    assert(!!user, "Usuário não encontrado.");

    if (patch.nome !== undefined) assert(isNonEmpty(patch.nome), "Nome inválido.");
    if (patch.email !== undefined) {
      assert(isValidEmail(patch.email), "E-mail inválido.");
      const conflito = await this.findByEmail(patch.email);
      assert(!conflito, "E-mail já cadastrado.");
    }
    if (patch.idade !== undefined) assert(Number.isInteger(patch.idade) && patch.idade > 0, "Idade inválida.");

    return prisma.usuario.update({
      where: { email },
      data: {
        nome: patch.nome ?? undefined,
        email: patch.email ?? undefined,
        idade: patch.idade ?? undefined,
        ativo: patch.ativo ?? undefined,
      }
    });
  }

  // DELETE
  async remove(email: string): Promise<boolean> {
    const user = await this.findByEmail(email);
    if (!user) return false;
    await prisma.usuario.delete({ where: { email } });
    return true;
  }
}
