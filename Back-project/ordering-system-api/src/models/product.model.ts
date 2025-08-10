import { DataTypes, Model, Optional, ModelStatic } from "sequelize";
import { sequelize } from "../config/database";

interface ProductAttributes {
    id: number;
    name: string;
    description?: string | null;
    price: number;
    category_id: number;
    is_combo: boolean;
    is_available: boolean;
    image_url?: string | null;
}

type ProductCreationAttributes = Optional<
    ProductAttributes,
    "id" | "description" | "is_combo" | "is_available" | "image_url"
>;

class Product
    extends Model<ProductAttributes, ProductCreationAttributes>
    implements ProductAttributes
{
    public id!: number;
    public name!: string;
    public description?: string | null;
    public price!: number;
    public category_id!: number;
    public is_combo!: boolean;
    public is_available!: boolean;
    public image_url?: string | null;

    public static associate(models: { [key: string]: ModelStatic<Model> }): void {
        Product.belongsTo(models.Category, {
            foreignKey: "category_id",
            onDelete: "CASCADE",
        });
    }
}

Product.init(
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        category_id: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false,
        },
        is_combo: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
        is_available: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
        image_url: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
    },
    {
        sequelize,
        modelName: "Product",
        tableName: "products",
        timestamps: false,
    }
);

export default Product;