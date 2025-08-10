import { DataTypes, Model, Optional, ModelStatic } from "sequelize";
import { sequelize } from "../config/database";

interface ComboComponentProductAttributes {
  id: number;
  combo_component_id: number;
  product_id: number;
}

type ComboComponentProductCreationAttributes = Optional<
  ComboComponentProductAttributes,
  "id"
>;

class ComboComponentProduct
  extends Model<
    ComboComponentProductAttributes,
    ComboComponentProductCreationAttributes
  >
  implements ComboComponentProductAttributes
{
  public id!: number;
  public combo_component_id!: number;
  public product_id!: number;

  public static associate(models: { [key: string]: ModelStatic<Model> }): void {
    ComboComponentProduct.belongsTo(models.ComboComponent, {
      foreignKey: "combo_component_id",
      as: "combo_component",
    });

    ComboComponentProduct.belongsTo(models.Product, {
      foreignKey: "product_id",
      as: "product",
    });
  }
}

ComboComponentProduct.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    combo_component_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "ComboComponentProduct",
    tableName: "combo_component_products",
    timestamps: false,
  }
);

export default ComboComponentProduct;
