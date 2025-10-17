
const http = require("http");
const fs = require('fs');
const path = require('path');
var url = require('url');
const express = require('express');
const base = require('./base_de_datos');

class Scripts_reservas{
    constructor(){}

    realizar_reserva(req, res){
           var precio;

    switch (req.body.Habitaciones){

      case "Individual":
        precio = '200.000'
      case "Matrimonial":
        precio = "500.000"
      case "Elite":
        precio = "700.000"
    }
    const datos = {
      "datos_cliente" : {
        "nombre" : req.body.nombre,
        "Apellido" : req.body.apellido,
        "Correo" : req.body.correo,
        "rut" : req.body.rut
      },

      "datos_reserva" : {
        "tipo_habitacion" : req.body.Habitaciones,
        "fecha_reserva" : req.body.fechareserva,
        "precio" : precio
      }
    }

    base.ingresarDatos(datos, "reservas")
    
    res.send(`
  <script>
    alert('reserva realizada');
     window.location.href = '/reservas.html';
  </script>
`)

    res.end();

    }
}

module.exports = new Scripts_reservas();