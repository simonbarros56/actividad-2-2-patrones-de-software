const fs = require('fs');

class base_de_datos{

    constructor(){
        if (base_de_datos._instancia){
            return base_de_datos._instancia;
        }

        base_de_datos._instancia = this;
    };

    ingresarDatos(datos, base){
        var archivo = fs.readFileSync("./public/bases_de_datos/" + base + ".json", "utf-8");

        var lista = JSON.parse(archivo);

        const ultimo = lista[lista.length - 1];
        const claves = Object.keys(ultimo); 
        const ultimaId = parseInt(claves[0].split('_')[1]);
        const nuevoId = ultimaId + 1;

        const nuevaReserva = {}

        nuevaReserva["reserva_" + nuevoId.toString()] = datos;

        lista.push(nuevaReserva);

        var listaJSON = JSON.stringify(lista, null, 2)

        fs.writeFileSync("./public/bases_de_datos/" + base + ".json", listaJSON, 'utf-8')

    }
}

module.exports = new base_de_datos();