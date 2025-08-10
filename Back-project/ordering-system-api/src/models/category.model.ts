import { DataTypes, Model, Optional, ModelStatic } from "sequelize";
import { sequelize } from "../config/database";
import MainCategory from "./main-category.model";

interface CategoryAttributes {
  id: number;
  name: string;
  main_category_id: number;
}

type CategoryCreationAttributes = Optional<CategoryAttributes, "id">;

class Category
  extends Model<CategoryAttributes, CategoryCreationAttributes>
  implements CategoryAttributes
{
  public id!: number;
  public name!: string;
  public main_category_id!: number;

  public static associate(models: { [key: string]: ModelStatic<Model> }): void {
    Category.belongsTo(models.MainCategory, {
      foreignKey: "main_category_id",
      as: "mainCategory",
    });

    Category.hasMany(models.Product, {
      foreignKey: "category_id",
      as: "products",
    });
  }
}

Category.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    main_category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: MainCategory,
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Category",
    tableName: "categories",
    timestamps: false,
  }
);

export default Category;
