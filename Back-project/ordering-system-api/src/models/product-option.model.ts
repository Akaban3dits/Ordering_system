import { DataTypes, Model, Optional, ModelStatic } from "sequelize";
import { sequelize } from "../config/database";

interface ProductOptionAttributes {
  id: number;
  product_id: number;
  ingredient_id: number;
  is_addable: boolean;
  is_removable: boolean;
  extra_price: number;
}

type ProductOptionCreationAttributes = Optional<
  ProductOptionAttributes,
  "id" | "is_addable" | "is_removable" | "extra_price"
>;

class ProductOption
  extends Model<ProductOptionAttributes, ProductOptionCreationAttributes>
  implements ProductOptionAttributes
{
  public id!: number;
  public product_id!: number;
  public ingredient_id!: number;
  public is_addable!: boolean;
  public is_removable!: boolean;
  public extra_price!: number;

  public static associate(models: { [key: string]: ModelStatic<Model> }): void {
    ProductOption.belongsTo(models.Product, {
      foreignKey: "product_id",
      as: "product",
    });

    ProductOption.belongsTo(models.Ingredient, {
      foreignKey: "ingredient_id",
      as: "ingredient",
    });
  }
}

ProductOption.init(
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
    is_addable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    is_removable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    extra_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
  },
  {
    sequelize,
    modelName: "ProductOption",
    tableName: "product_options",
    timestamps: false,
  }
);

export default ProductOption;
