import express from "express";
import cors from "cors";
import InventarioRouter from "./service/Inventario.js";

const app = express();

app.use(cors());
app.use(express.json());


app.use("/inventario", InventarioRouter);

app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "El body no es un JSON válido" });
    }
    console.error(err);
    res.status(500).json({ error: "Error interno del servidor" });
});

export default app;