// Importa las clases y tipos necesarios de Sequelize
import { Model, ModelStatic } from "sequelize";
// Importa la instancia de sequelize configurada
import { sequelize } from "./sequelize";
import { Client } from "pg";
import dotenv from "dotenv";

dotenv.config();

// Importa los modelos definidos en la aplicación
import MainCategory from "../models/main-category.model";
import Category from "../models/category.model";
import Ingredient from "../models/ingredient.model";
import Product from "../models/product.model";
import ProductIngredient from "../models/product-ingredient.model";
import ProductOption from "../models/product-option.model";
import ComboComponent from "../models/combo-component.model";
import ComboComponentProduct from "../models/combo-component-product.model";
import Order from "../models/order.model";
import OrderItem from "../models/order-item.model";
import OrderItemOption from "../models/order-item-option.model";

// Define una interfaz para modelos que pueden tener un método associate
interface ModelWithAssociate extends ModelStatic<Model> {
  associate?: (models: { [key: string]: ModelStatic<Model> }) => void;
}

// Extrae variables de entorno para conexión a la BD
const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

// Función para crear la base de datos si no existe
const ensureDatabaseExists = async () => {
  const client = new Client({
    host: DB_HOST,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD,
    database: "postgres", // conexión a base postgres para crear otras
  });

  try {
    await client.connect();

    const res = await client.query(
      `SELECT 1 FROM pg_database WHERE datname = $1`,
      [DB_NAME]
    );

    if (res.rowCount === 0) {
      console.log(`Base de datos "${DB_NAME}" no existe. Creando...`);
      await client.query(`CREATE DATABASE "${DB_NAME}"`);
      console.log(`Base de datos "${DB_NAME}" creada exitosamente.`);
    } else {
      console.log(`Base de datos "${DB_NAME}" ya existe.`);
    }
  } catch (error) {
    console.error("Error verificando o creando la base de datos:", error);
    throw error;
  } finally {
    await client.end();
  }
};

// Lista de todos los modelos de la aplicación
const models: ModelWithAssociate[] = [
  MainCategory,
  Category,
  Ingredient,
  Product,
  ProductIngredient,
  ProductOption,
  ComboComponent,
  ComboComponentProduct,
  Order,
  OrderItem,
  OrderItemOption,
];

// Función para inicializar la base de datos y modelos
export const initializeDatabase = async () => {
  try {
    await ensureDatabaseExists(); // Primero crea la BD si no existe

    // Ahora autentica con Sequelize (ya que la DB existe)
    await sequelize.authenticate();
    console.log("Database connection established successfully.");

    // Llama a associate para definir relaciones entre modelos
    models.forEach((model: ModelWithAssociate) => {
      if (typeof model.associate === "function") {
        model.associate(sequelize.models);
      }
    });

    // Sincroniza los modelos con la base de datos (crea o actualiza tablas)
    await sequelize.sync({ alter: true });
    console.log("Models synchronized successfully.");
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  }
};

// Exporta la instancia de sequelize para usarla en otras partes de la aplicación
export { sequelize };
