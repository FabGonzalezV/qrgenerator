const QRCode = require('qrcode');
const fs = require('fs');

// La URL a la que debe redirigir el código QR
const url ='https://www.utm.mx/avisodeprivacidad/Aviso_de_privacidad_Integral.pdf'
// 'https://estudiantes.utm.mx/wifi/';

// Generar el código QR y guardarlo como una imagen PNG
QRCode.toFile('qrcode.png', url, {
width: 400,
  color: {
    dark: '#000000',  // Color del código QR
    light: '#FFFFFF'  // Color del fondo
  }
}, function (err) {
  if (err) throw err;
  console.log('Código QR generado y guardado como qrcode.png');
});
