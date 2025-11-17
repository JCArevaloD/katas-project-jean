const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Conexion exitosa a MongoDB');
    } catch (err) {
        console.error('Error de conexion a la base de datos MongoDB:', err);
        process.exit(1);
    }
};

module.exports = connectDB;