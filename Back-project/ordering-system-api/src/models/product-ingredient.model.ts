import { DataTypes, Model, Optional, ModelStatic } from "sequelize";
import { sequelize } from "../config/database";

interface ProductIngredientAttributes {
  id: number;
  product_id: number;
  ingredient_id: number;
}

type ProductIngredientCreationAttributes = Optional<
  ProductIngredientAttributes,
  "id"
>;

class ProductIngredient
  extends Model<
    ProductIngredientAttributes,
    ProductIngredientCreationAttributes
  >
  implements ProductIngredientAttributes
{
  public id!: number;
  public product_id!: number;
  public ingredient_id!: number;

  public static associate(models: { [key: string]: ModelStatic<Model> }): void {
    ProductIngredient.belongsTo(models.Product, {
      foreignKey: "product_id",
      as: "product",
    });

    ProductIngredient.belongsTo(models.Ingredient, {
      foreignKey: "ingredient_id",
      as: "ingredient",
    });
  }
}

ProductIngredient.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ingredient_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "ProductIngredient",
    tableName: "product_ingredients",
    timestamps: false,
  }
);

export default ProductIngredient;
