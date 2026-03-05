const express = require('express');
const path = require('path');

const app = express();

//const pathToFrontend = path.join(__dirname, '../frontend/dist')

//const serveStatic = express.static(pathToFrontend)

const serveStatic = express.static(path.join(__dirname, '../frontend/dist'))
const PORT = 8080;

app.listen(PORT, () => {
    console.log('Server running on http://localhost:${PORT}')
})