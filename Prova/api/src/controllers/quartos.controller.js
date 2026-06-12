const prisma = require('../data/prisma');

const cadastrar = async (req, res) => {
    try {
        const { numero, tipo } = req.body;

        const quarto = await prisma.quartos.create({
            data: {
                numero,
                tipo
            }
        });

        res.status(201).json(quarto);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            erro: "Erro ao cadastrar quarto!"
        });
    }
};

const listar = async (req, res) => {
    try {
        const quartos = await prisma.quartos.findMany();

        res.status(200).json(quartos);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            erro: "Erro ao listar quartos!"
        });
    }
};

const excluir = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.quartos.delete({
            where: {
                id: Number(id)
            }
        });

        res.status(200).json({
            mensagem: "Quarto excluído com sucesso!"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            erro: "Erro ao excluir quarto!"
        });
    }
};

module.exports = {
    cadastrar,
    listar,
    excluir
};