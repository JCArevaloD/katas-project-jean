const express = require('express');
const UserSchema = require('../models/user');

const router = express.Router();
const User = UserSchema;

router.get('/', (req, res) => {
    res.send('Katas Project API activo');
});

router.post('/adduser', (req, res) => {
    const user = new User({
        name: req.body.name,
        email: req.body.email,
        userId: req.body.userId,
        userType: req.body.userType,
        id: req.body.id
    });
    user.save()
    .then(() => {
        console.log('Usuario creado:', user.name);
        res.status(201).send('Usuario creado exitosamente');
    })
    .catch((err) => {
        console.error('Error al crear usuario:', err);
        res.status(500).send('Error al crear usuario: ' + err);
    });
});

module.exports = router;