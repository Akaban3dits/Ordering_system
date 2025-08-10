import { DataTypes, Model, ModelStatic, Optional } from "sequelize";
import { sequelize } from "../config/database";
import { Mode } from "fs";

interface IngredientAttributes {
  id: number;
  name: string;
  is_sauce: boolean;
  image_url?: string | null;
}

type IngredientCreationAttributes = Optional<
  IngredientAttributes,
  "id" | "is_sauce" | "image_url"
>;

class Ingredient
  extends Model<IngredientAttributes, IngredientCreationAttributes>
  implements IngredientAttributes
{
  public id!: number;
  public name!: string;
  public is_sauce!: boolean;
  public image_url?: string | null;

  public static associate(models: { [key: string]: ModelStatic<Model> }) {
    Ingredient.hasMany(models.ProductIngredient, {
      foreignKey: "ingredient_id",
      as: "product_ingredients",
    });

    Ingredient.hasMany(models.ProductOption, {
      foreignKey: "ingredient_id",
      as: "product_options",
    });

    Ingredient.hasMany(models.OrderItemOption, {
      foreignKey: "ingredient_id",
      as: "order_item_options",
    });
  }
}

Ingredient.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    is_sauce: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    image_url: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "ingredients",
    modelName: "Ingredient",
    timestamps: false,
  }
);

export default Ingredient;
