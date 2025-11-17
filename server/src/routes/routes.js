const express = require('express');
const UserSchema = require('../models/user');
const ParticipantSchema = require('../models/participant');
const JudgeSchema = require('../models/judge');

const router = express.Router();
const User = UserSchema;
const Participant = ParticipantSchema;
const Judge = JudgeSchema;

router.get('/', (req, res) => {
    res.send('Plataforma de evaluación KATAS activa');
});

router.post('/adduser', (req, res) => {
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

module.exports = router;