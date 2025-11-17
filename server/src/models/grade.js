const mongoose = require('mongoose');
const schema = mongoose.Schema;

const GradeSchema = new schema({
    participantId: { type: String, required: true },
    judgeId: { type: String, required: true },
    profileGrade: { type: Number, required: true, default: 0 },
    communicationGrade: { type: Number, required: true, default: 0 },
    technicalGrade: { type: Number, required: true, default: 0 },
});

GradeSchema.index({ participantId: 1, judgeId: 1 }, { unique: true });

module.exports = mongoose.model('Grade', GradeSchema);