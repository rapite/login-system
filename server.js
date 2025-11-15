import express from 'express'
const app = express();
import bcrypt from 'bcrypt'
import mongoose from 'mongoose'
import passport from 'passport'
import 'dotenv/config';

import initialize from './passport-config.js';
initialize(passport)
const users = []

app.set('view-engine', 'ejs');
app.use(express.urlencoded({ extended: false }))

app.get('/', (req, res) => {
    res.render('index.ejs', { name: 'Andy' })
})

app.get('/login', (req, res) => {
    res.render('login.ejs')
})

app.get('/register', (req, res) => {
    res.render('register.ejs')
})

app.post('/register', (req, res) => {
    req.body.name
})

app.listen(process.env.PORT);

mongoose
    .connect(process.env.mongoDBURL)
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log(`App is listening to port: ${process.env.PORT}`)
        })
    })
    .catch((error)=> {
        console.log(error)
    })