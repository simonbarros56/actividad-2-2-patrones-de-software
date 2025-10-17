const nodemailer = require('nodemailer');
const http = require("http");
const fs = require('fs');
const path = require('path');
var url = require('url');
const express = require('express');
const app = express();
const correo = require('./Correos')
const reservas = require('./scripts-reservas')

  app.use(express.static('public'));

  app.use(express.urlencoded({ extended: true }));

  app.post('/reservar', (req, res) => {

    reservas.realizar_reserva(req, res);
  })

  
  

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
