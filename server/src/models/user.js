const mongoose = require('mongoose');
const schema = mongoose.Schema;

const UserSchema = new schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    userId: { type: String, required: true, unique: true },
    userType: { type: String, enum: ['Jurado', 'Participante'], required: true },
    id: { type: String, required: true, unique: true }
});

module.exports = mongoose.model('User', UserSchema);