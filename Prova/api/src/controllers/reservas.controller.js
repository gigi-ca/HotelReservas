const prisma = require('../data/prisma');

const cadastrar = async (req, res) => {
    try {
        const { hospede, data_saida, quarto_id } = req.body;

        const reserva = await prisma.reservas.create({
            data: {
                hospede,
                data_saida: new Date(data_saida),
                quarto: {
                    connect: {
                        id: Number(quarto_id)
                    }
                }
            }
        });

        res.status(201).json(reserva);
    } catch (error) {
        res.status(500).json({
            erro: "'Erro ao cadastrar reserva",
            detalhes: error.message
        });
    }
};

const listar = async (req, res) => {
    try {
        const reservas = await prisma.reservas.findMany({
            include: {
                quarto: true
            }
        });

        res.status(200).json(reservas);
    } catch (error) {
        res.status(500).json({
            erro: "Erro ao listar reservas",
            detalhes: error.message
        });
    }
};

const excluir = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.reservas.delete({
            where: {
                id: Number(id)
            }
        });

        res.status(200).json({
            mensagem: "Reserva excluída com sucesso"
        });
    } catch (error) {
        res.status(500).json({
            erro: "Erro ao excluir reserva!",
            detalhes: error.message
        });
    }
};

module.exports = {
    cadastrar,
    listar,
    excluir
};