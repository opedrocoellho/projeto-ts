import { Usuario as UsuarioModel } from "@prisma/client";
import { UsuarioDTO } from "../models/Usuario";
export declare class UsuarioRepo {
    add(dto: UsuarioDTO): Promise<UsuarioModel>;
    list(): Promise<UsuarioModel[]>;
    findByEmail(email: string): Promise<UsuarioModel | null>;
    update(email: string, patch: Partial<UsuarioDTO>): Promise<UsuarioModel>;
    remove(email: string): Promise<boolean>;
}
//# sourceMappingURL=UsuarioRepo.d.ts.map