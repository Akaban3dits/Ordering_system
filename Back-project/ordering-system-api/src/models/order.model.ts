import { DataTypes, Model, Optional, ModelStatic } from "sequelize";
import { sequelize } from "../config/database";

interface OrderAttributes {
  id: number;
  total_price: number;
  payment_status: string;
  qr_code?: string | null;
  created_at?: Date;
}

type OrderCreationAttributes = Optional<
  OrderAttributes,
  "id" | "qr_code" | "created_at"
>;

class Order
  extends Model<OrderAttributes, OrderCreationAttributes>
  implements OrderAttributes
{
  public id!: number;
  public total_price!: number;
  public payment_status!: string;
  public qr_code?: string | null;

  public static associate(models: { [key: string]: ModelStatic<Model> }): void {
    Order.hasMany(models.OrderItem, {
      foreignKey: "order_id",
      as: "order_items",
    });
  }
}

Order.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    total_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    payment_status: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    qr_code: {
      type: DataTypes.STRING(255),
      allowNull: true,
    }
  },
  {
    sequelize,
    modelName: "Order",
    tableName: "orders",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
  }
);

export default Order;
