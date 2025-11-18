const express = require('express');
const ParticipantSchema = require('../models/participant');
const JudgeSchema = require('../models/judge');
const GradeSchema = require('../models/grade');
const getResultsService = require('../services/getResults.js');

const router = express.Router();
const Participant = ParticipantSchema;
const Judge = JudgeSchema;
const Grade = GradeSchema;

router.get('/', (req, res) => {
    res.send('Plataforma de evaluación KATAS activa');
});

router.post('/user/adduser', (req, res) => {
    const { name, email, userId, userType, id } = req.body;

    let newUser;
    if (userType === 'Participante') {
        newUser = new Participant({ name, email, userId, userType, id });
    } else if (userType === 'Jurado') {
        newUser = new Judge({ name, email, userId, userType, id });
    } else {
        return res.status(400).json({ error: 'Tipo de usuario no válido' });
    }
    newUser.save()
    .then(() => {
        console.log('Usuario creado:', newUser.name);
        res.status(201).send('Usuario creado exitosamente');
    })
    .catch((err) => {
        console.error('Error al crear usuario:', err);
        res.status(500).send('Error al crear usuario: ' + err);
    });
});

router.get('/user/getjudges', async (req, res) => {
    try {
        const users = await Judge.find();
        res.status(200).json(users);
    } catch (err) {
        console.error('Error al obtener jurados:', err);
        res.status(500).send('Error al obtener jurados: ' + err);
    }
});

router.get('/user/getparticipants', async (req, res) => {
    try {
        const users = await Participant.find();
        res.status(200).json(users);
    } catch (err) {
        console.error('Error al obtener participantes:', err);
        res.status(500).send('Error al obtener participantes: ' + err);
    }
});

router.delete('/user/deleteuser/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
        const deletedJudge = await Judge.findOneAndDelete({ userId });
        console.log('Intentando eliminar jurado con userId:', userId);
        if (deletedJudge) {
            console.log('Jurado eliminado:', deletedJudge.name);
            return res.status(201).send('Jurado eliminado exitosamente');
        }
        console.log('Intentando eliminar participante con userId:', userId);
        const deletedParticipant = await Participant.findOneAndDelete({ userId });
        if (deletedParticipant) {
            console.log('Participante eliminado:', deletedParticipant.name);
            return res.status(201).send('Participante eliminado exitosamente');
        }
        console.log('Intentando eliminar calificaciones con userId:', userId);
        const deletedGrade = await Participant.findOneAndDelete({ userId });
        if (deletedGrade) {
            console.log('Notas eliminadas');
            return res.status(201).send('Calificaciones eliminadas exitosamente');
        }
        console.log('Usuario no encontrado con userId:', userId);
        res.status(404).send('Usuario no encontrado');
    } catch (err) {
        console.error('Error al eliminar usuario:', err);
        res.status(500).send('Error al eliminar usuario: ' + err);
    }
});


router.post('/grade/rateparticipant', async (req, res) => {
    const { selectedParticipant, selectedJudge, profileGrade, communicationGrade, technicalGrade } = req.body;
    let grade;
    
    const existGrade = await Grade.findOne({ "participantId": selectedParticipant, "judgeId": selectedJudge });
    
    if (existGrade) {
        console.log(`El participante con id: ${selectedParticipant} ya ha sido calificado por el jurado con id: ${selectedJudge}`);
        return res.status(400).json({ error: 'El participante ya ha sido calificado por este jurado' });
    } else {
        grade = new Grade({ participantId: selectedParticipant, judgeId: selectedJudge, profileGrade, communicationGrade, technicalGrade });

        await grade.save()
        .then(() => {
            console.log('Participante calificado:', grade.participantId);
            res.status(201).send('Participante calificado exitosamente');
        })
        .catch((err) => {
            console.error('Error al calificar participante:', err);
            res.status(500).send('Error al calificar participante: ' + err);
        });
    }
});

router.get('/grade/getresults', async (req, res) => {
  try {
    const results = await getResultsService();
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: 'Error obteniendo resultados' });
  }
});

module.exports = router;