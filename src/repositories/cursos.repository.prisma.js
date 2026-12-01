import { prisma } from "../config/database.js";

export class CursosRepositoryPrisma {

    async listarTodos() {
        return await prisma.curso.findMany();
    }

    async buscarPorId(id) {
        return await prisma.curso.where({'id': id})
    }

    async buscarPorNome(nome) {
        return await prisma.curso.where({'nome': nome})
    }

    async criar(dados) {
        return await prisma.curso.create({
            data: {
                'nome': dados.nome,
                'carga_horaria': dados.carga_horaria,
                'nivel': dados.nivel,
                'preco': dados.preco,
                'ativo': 1,
            }
        })
    }
}