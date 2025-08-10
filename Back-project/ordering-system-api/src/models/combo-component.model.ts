import { DataTypes, Model, Optional, ModelStatic } from "sequelize";
import { sequelize } from "../config/database";

interface ComboComponentAttributes {
  id: number;
  combo_id: number;
  component_type: string;
  is_required?: boolean;
}

type ComboComponentCreationAttributes = Optional<
  ComboComponentAttributes,
  "id" | "is_required"
>;

class ComboComponent
  extends Model<ComboComponentAttributes, ComboComponentCreationAttributes>
  implements ComboComponentAttributes
{
  public id!: number;
  public combo_id!: number;
  public component_type!: string;
  public is_required?: boolean;

  public static associate(models: { [key: string]: ModelStatic<Model> }): void {
    ComboComponent.belongsTo(models.Product, {
      foreignKey: "combo_id",
      as: "combo",
    });

    ComboComponent.hasMany(models.ComboComponentProduct, {
      foreignKey: "combo_component_id",
      as: "component_products",
    });
  }
}

ComboComponent.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    combo_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    component_type: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    is_required: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: true,
    },
  },
  {
    sequelize,
    modelName: "ComboComponent",
    tableName: "combo_components",
    timestamps: false,
  }
);

export default ComboComponent;
