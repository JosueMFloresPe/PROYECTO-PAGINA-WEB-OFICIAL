import express from "express";
import fetch from "node-fetch";

const router = express.Router();

const Instagram = process.env.Instagram;

router.get("/", async(req, res) =>{
    try{
        const respuesta = await fetch(

        );
        const data = await respuesta.json();
        res.json(data);
    }catch(error){
        console.error("Error al obtener los datos de Instagram", error);
        res.status(500).json({ error: "Error al obtener los datos de Instragram"});
    }
});

export default router;