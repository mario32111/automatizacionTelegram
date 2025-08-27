// routes/tasks.js
const express = require('express');
const router = express.Router();
const puppeteer = require('puppeteer');
const axios = require('axios'); // Asegúrate de instalar axios: npm install axios

// Esta es la ruta que procesará el mensaje de Telegram
/* router.post('/process-task', async (req, res) => {
    try {
        // Asume que la URL de Spotify viene en el cuerpo de la solicitud
        const spotifyUrl = req.body.url;
        if (!spotifyUrl) {
            return res.status(400).send('URL de Spotify no encontrada.');
        }

        // 1. Ejecuta la automatización con Puppeteer
        const screenshotBuffer = await takeScreenshot(spotifyUrl);

        // 2. Aquí iría la lógica para enviar la captura de vuelta a Telegram
        await sendScreenshotToTelegram(screenshotBuffer, '8426202561:AAHy7Rp37kY9GUOPl9cdg8rZXDMwGEvM4lQ', '5630828432');

        res.status(200).send('Tarea procesada y captura enviada.');

    } catch (error) {
        console.error('Error en el procesamiento de la tarea:', error);
        res.status(500).send('Hubo un error al procesar la tarea.');
    }
});
 */


router.post('/process-task', async (req, res) => {
    try {
        // Imprime el objeto completo del mensaje de Telegram en la consola.
        // Esto te permitirá ver toda la información, como chat_id y el texto.
        console.log('Mensaje recibido de Telegram:', req.body);

        // Extrae la URL de Spotify del mensaje
        const spotifyUrl = extractSpotifyUrl(req.body.message.text);
        if (!spotifyUrl) {
            console.warn('BAD REQUEST: No se encontró una URL de Spotify en el mensaje.');
            return res.status(200).send('No se encontró una URL de Spotify.');
        }
        console.log('URL de Spotify extraída:', spotifyUrl);

        // Envía una respuesta al webhook de Telegram para confirmar que el mensaje fue recibido.
        // No es necesario que envíes nada más si solo quieres ver el log.
        res.status(200).send('Mensaje recibido y registrado.');

    } catch (error) {
        console.error('Error al procesar el mensaje:', error);
        res.status(500).send('Error interno del servidor.');
    }
});


function extractSpotifyUrl(text) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const matches = text.match(urlRegex);

    if (matches) {
        // Recorre los enlaces encontrados y busca el que contenga "spotify.com"
        for (const url of matches) {
            if (url.includes('spotify.com') || url.includes('googleusercontent.com/spotify.com')) {
                return url;
            }
        }
    }
    return null;
}

// Función de automatización con Puppeteer (la que te di anteriormente)
async function takeScreenshot(url) {
    // ... todo el código de Puppeteer:
    //  - Lanzar el navegador
    //  - Iniciar sesión
    //  - Navegar a la canción y dar "Me gusta"
    //  - Tomar la captura y devolver el buffer
    // ...
}

// Función para enviar la imagen a Telegram
async function sendScreenshotToTelegram(photo, token, chatId) {
    const telegramApi = `https://api.telegram.org/bot${token}/sendPhoto`;
    const formData = new FormData();
    formData.append('chat_id', chatId);
    formData.append('photo', photo, { filename: 'like_capture.jpg' });

    await axios.post(telegramApi, formData, {
        headers: { ...formData.getHeaders() }
    });
}


module.exports = router;