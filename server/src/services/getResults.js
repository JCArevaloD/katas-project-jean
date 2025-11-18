const Grade = require('../models/grade');
const Participant = require('../models/participant');
require('dotenv').config();

async function getResults() {
  try {
    const grades = await Grade.find();
    const results = {};

    for (const grade of grades) {
      const { participantId, profileGrade, communicationGrade, technicalGrade } = grade;

      if (!results[participantId]) {
        results[participantId] = {
          profileGradeSum: 0,
          communicationGradeSum: 0,
          technicalGradeSum: 0,
          finalGrade: 0,
          count: 0,
          approved: false
        };
      }

      results[participantId].profileGradeSum += profileGrade;
      results[participantId].communicationGradeSum += communicationGrade;
      results[participantId].technicalGradeSum += technicalGrade;
      results[participantId].count += 1;
      results[participantId].finalGrade = (
          results[participantId].profileGradeSum * (process.env.PORCENTAJE_NOTA_PERFIL / 100)
        + results[participantId].communicationGradeSum * (process.env.PORCENTAJE_NOTA_COMUNICACION / 100)
        + results[participantId].technicalGradeSum * (process.env.PORCENTAJE_NOTA_TECNICO / 100))
        / (results[participantId].count);
      results[participantId].approved = (results[participantId].finalGrade > ((process.env.NOTA_MAXIMA * process.env.PORCENTAJE_NOTA_PARA_APROBAR)/100)) ? true : false;
    }

    for (const participantId in results) {
      const { finalGrade, approved } = results[participantId];

      await Participant.updateOne(
        { userId: participantId },
        { $set: { calification: finalGrade, approved: approved } }
      );

      const participante = await Participant.findOne(
        { userId: participantId }
      );
      results[participantId].name = participante.name;
      results[participantId].profileGradeSum = results[participantId].profileGradeSum / results[participantId].count;
      results[participantId].communicationGradeSum = results[participantId].communicationGradeSum / results[participantId].count;
      results[participantId].technicalGradeSum = results[participantId].technicalGradeSum / results[participantId].count;
    }

    console.log(results);
    return results;

  } catch (error) {
    console.error('Error calculando los resultados de los participantes (servicio getResult):', error);
    throw error;
  }
}

module.exports = getResults;