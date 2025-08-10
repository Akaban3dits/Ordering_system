import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();
// Exporta una instancia de Sequelize configurada para conectarse a una base de datos PostgreSQL
export const sequelize = new Sequelize({
    dialect: "postgres", // Especifica el dialecto de la base de datos (PostgreSQL)
    host: process.env.DB_HOST, // Dirección del host de la base de datos, obtenida de las variables de entorno
    port: Number(process.env.DB_PORT), // Puerto de la base de datos, convertido a número desde las variables de entorno
    username: process.env.DB_USER, // Nombre de usuario para la base de datos, desde las variables de entorno
    password: process.env.DB_PASSWORD, // Contraseña para la base de datos, desde las variables de entorno
    database: process.env.DB_NAME, // Nombre de la base de datos, desde las variables de entorno
    logging: false, // Desactiva el registro de consultas SQL en la consola
});

