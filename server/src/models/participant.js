const mongoose = require('mongoose');
const schema = mongoose.Schema;

const ParticipantSchema = new schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    userId: { type: String, required: true, unique: true },
    userType: { type: String, enum: ['Jurado', 'Participante'], required: true },
    calification: { type: Number, default: 0 },
    profileGradeSum: { type: Number, default: 0 },
    communicationGradeSum: { type: Number, default: 0 },
    technicalGradeSum: { type: Number, default: 0 },
    ranking: { type: Number, default: 0 },
    approved: { type: Boolean, default: false },
    id: { type: String, required: true, unique: true }
});

module.exports = mongoose.model('Participant', ParticipantSchema);