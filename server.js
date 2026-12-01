import express, { Router } from "express";
import {cursosRouter} from "./src/routes/cursos.routes.js";

const app = express();

app.use(express.json());
app.use('/cursos', cursosRouter);


const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
