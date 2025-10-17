const { error } = require('console');
const nodemailer = require('nodemailer');

class Correos{
    constructor(){};

    enviarCorreo(mensaje){
        let transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'simonbarros56@gmail.com',
                pass: 'zayg xcoz rjjh yqux'
            }
        }
        )
        let OpcionesMail = {
            from: 'simonbarros56@gmail.com',
            to: 'shominelborin@gmail.com',
            subject: 'correo enviado con node.js',
            text: mensaje
        }

        transporter.sendMail(OpcionesMail, (error, info) => {
            if (error){
                return console.log('error al enviar el email');
            } 
            console.log('correo enviado: ', info.response)
        })
    }
}

module.exports = new Correos();