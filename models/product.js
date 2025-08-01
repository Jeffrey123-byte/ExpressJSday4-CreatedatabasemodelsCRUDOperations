const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Product = sequelize.define('Product', {
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,    
        allowNull: false,},
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        foreignKey: true,},
    price: {
        type: DataTypes.FLOAT,
        allowNull: false,},

    description: {
        type: DataTypes.STRING,
        allowNull: true,
    },
});

module.exports = Product;