import { Router } from "express";

const router = Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

router.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body || {};

    if (!nombre || typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({
            error: 'El campo "nombre" es obligatorio y debe ser un texto válido.'
        });
    }

    if (!tipo || typeof tipo !== "string" || !TIPOS_VALIDOS.includes(tipo.toUpperCase())) {
        return res.status(400).json({
            error: 'El "tipo" debe ser ARMA, ARMADURA o CONSUMIBLE.'
        });
    }

    if (typeof cantidad !== "number" || !Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({
            error: 'La "cantidad" debe ser un número entero mayor a cero.'
        });
    }

    if (typeof valor !== "number" || valor < 0) {
        return res.status(400).json({
            error: 'El "valor" no puede ser negativo.'
        });
    }

    const nuevoId = inventario.length > 0
        ? Math.max(...inventario.map(item => item.id)) + 1
        : 1;

    const nuevoObjeto = {
        id: nuevoId,
        nombre: nombre.trim(),
        tipo: tipo.toUpperCase(),
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);

    return res.status(201).json({
        mensaje: "Objeto agregado al inventario",
        objeto: nuevoObjeto
    });
});

router.get("/", (req, res) => {
    return res.status(200).json(inventario);
});

router.post("/:id/usar", (req, res) => {
    const id = parseInt(req.params.id, 10);

    const index = inventario.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: `No se encontró ningún objeto con el ID ${id} en el inventario.`
        });
    }

    const objeto = inventario[index];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({
            error: `El objeto "${objeto.nombre}" no tiene unidades disponibles.`
        });
    }

    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        const [objetoEliminado] = inventario.splice(index, 1);
        return res.status(200).json({
            mensaje: `Has utilizado "${objetoEliminado.nombre}". Se agotó y fue eliminado del inventario.`,
            objeto: objetoEliminado
        });
    }

    return res.status(200).json({
        mensaje: `Has utilizado "${objeto.nombre}".`,
        objeto
    });
});

export default router;