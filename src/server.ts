import express from "express";
import { Request, Response } from "express";
import router from "./router"
import db from './config/db'
import colors from 'colors'
import cors, {CorsOptions} from 'cors'
import morgan from "morgan";
import swaggerUi from 'swagger-ui-express'
import swaggerSpec, { swaggerUiOptions } from "./config/swagger";

//Conectar a base de datos
export async function connectDB() {
    try {
        await db.authenticate()
        db.sync()
        //console.log(colors.magenta('conexión exitosa a la base de datos'))
    } catch (error) {
        //console.log(error)
        console.log(colors.red.white('Hubo un error al conectar a la BD'))
    }
}
connectDB()

//Instancia de express
const server=express()

//Permitir Conexiones

const corsOptions:CorsOptions= {
    origin: function(origin,callback){
        if(origin===process.env.FRONTEND_URL){
            callback(null,true)
        }else{
           callback(new Error('Error de CORS'))
        }
    }
}
server.use(cors(corsOptions))

//Leer datos de formularios
server.use(express.json())

 server.use(morgan('dev')) 
//Para poder usar router y tener separado el routing en otro archivo
server.use('/api/products',router)

/*
Se crea ese server.get para configurar los test al servidor 
server.get('/api', (req:Request,res:Response)=>{
    res.json({msg:'Desde API'})
}) */
// Docs, se crea ese server use para configurar la documentación de la API con swagger
server.use('/docs',swaggerUi.serve,swaggerUi.setup(swaggerSpec,swaggerUiOptions))

export default server