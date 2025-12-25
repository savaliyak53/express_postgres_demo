import sequelize from "../config/clients/database.js";
import { DataTypes } from "sequelize";

const Product = sequelize.define(
  "Product",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(100),
      allowNull: false,
      set(value) {
        if (typeof value === "string") {
          this.setDataValue("title", value?.trim());
        }
      },
    },
    description: {
      type: DataTypes.STRING(300),
      allowNull: false,
      set(value) {
        if (typeof value === "string") {
          this.setDataValue("description", value?.trim());
        }
      },
    },
    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    discountPrice: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    category: {
      type: DataTypes.ENUM("electronic", "fashion", "toy", "health"),
      allowNull: false,
      defaultValue: "electronic",
    },
    brandId: {
      type: DataTypes.UUID,
      references: {
        model: "brands",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    image: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 5,
        max: 100,
        isInt: true,
      },
    },
    sku: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
    },
    rating: {
      type: DataTypes.FLOAT,
      defaultValue: 0.5,
      validate: {
        min: 0.5,
        max: 5,
        isFloat: true,
      },
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    createdBy: {
      type: DataTypes.INTEGER,
      references: {
        model: "users",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    updatedBy: {
      type: DataTypes.INTEGER,
      references: {
        model: "users",
        key: "id",
      },
    },
  },
  { tableName: "products", timestamps: true }
);

Product.beforeCreate((product) => {
  product.sku = product.id;
});

export default Product;
