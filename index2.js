const QRCode = require('qrcode');
const sharp = require('sharp');
const fs = require('fs');

// La URL a la que debe redirigir el código QR
const url = 'https://estudiantes.utm.mx/wifi/';

// Ruta a la imagen de señal de Wi-Fi
const iconPath = 'wifi.png'; // Cambia el nombre del archivo aquí

// Generar el código QR
QRCode.toBuffer(url, {
  color: {
    dark: '#000000',  // Color del código QR
    light: '#FFFFFF'  // Color del fondo
  }
}, async function (err, buffer) {
  if (err) throw err;

  // Redimensionar el icono a 64x64 píxeles
  const iconBuffer = await sharp(iconPath)
    .resize(64, 64) // Redimensiona el icono
    .toBuffer();

  // Crear una imagen combinada
  const qrWithIcon = await sharp(buffer)
    .composite([{
      input: iconBuffer,
      gravity: 'center' // Centrar el icono en el medio del QR
    }])
    .toFile('qrcode-with-icon.png'); // Guarda la imagen combinada

  console.log('Código QR con icono generado y guardado como qrcode-with-icon.png');
});
