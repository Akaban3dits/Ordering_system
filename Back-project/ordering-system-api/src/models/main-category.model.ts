import { DataTypes, Model, Optional, ModelStatic } from "sequelize";
import { sequelize } from "../config/database";

interface MainCategoryAttributes {
  id: number;
  name: string;
}

type MainCategoryCreationAttributes = Optional<MainCategoryAttributes, "id">;

class MainCategory
  extends Model<MainCategoryAttributes, MainCategoryCreationAttributes>
  implements MainCategoryAttributes
{
  public id!: number;
  public name!: string;

  public static associate(models: { [key: string]: ModelStatic<Model> }): void {
    MainCategory.hasMany(models.Category, {
      foreignKey: "main_category_id",
      as: "categories",
    });
  }
}

MainCategory.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "main_categories",
    modelName: "MainCategory",
    timestamps: false,
  }
);

export default MainCategory;
