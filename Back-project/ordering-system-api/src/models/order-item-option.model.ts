import { DataTypes, Model, Optional, ModelStatic } from "sequelize";
import { sequelize } from "../config/database";

interface OrderItemOptionAttributes {
  id: number;
  order_item_id: number;
  ingredient_id: number;
  action: string;
  extra_price?: number;
}

type OrderItemOptionCreationAttributes = Optional<
  OrderItemOptionAttributes,
  "id" | "extra_price"
>;

class OrderItemOption
  extends Model<OrderItemOptionAttributes, OrderItemOptionCreationAttributes>
  implements OrderItemOptionAttributes
{
  public id!: number;
  public order_item_id!: number;
  public ingredient_id!: number;
  public action!: string;
  public extra_price?: number;

  public static associate(models: { [key: string]: ModelStatic<Model> }): void {
    OrderItemOption.belongsTo(models.OrderItem, {
      foreignKey: "order_item_id",
      as: "order_item",
    });

    OrderItemOption.belongsTo(models.Ingredient, {
      foreignKey: "ingredient_id",
      as: "ingredient",
    });
  }
}

OrderItemOption.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    order_item_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ingredient_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    action: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    extra_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0.0,
    },
  },
  {
    sequelize,
    modelName: "OrderItemOption",
    tableName: "order_item_options",
    timestamps: false,
  }
);

export default OrderItemOption;
