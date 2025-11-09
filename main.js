const http =  require(`node:http`);

const os = require('node:os');

const bytestogb = (bytes) => (bytes /1024 /1024 /1024).toFixed(2);

const informaciondelsistema = {
    nombreSo: os.type(),
    versionSo: os.release(),
    arquitectura: os.arch(),
    memoriaTotal: `${bytestogb(os.totalmem())} GB`,
    memoriaLibre: `${bytestogb(os.freemem())} GB`,
    procesadores: os.cpus().length,
    modelodelprocesador: os.cpus()[0].model,
    tiempoActivo: `${(os.uptime() / 3600).toFixed(2)} horas`,
    nombreHost: os.hostname(),
}

console.info('Informacion del sistema:', informaciondelsistema);





const port = 6656;

const generalHTML = () => {
    return `
<html>
<head>
    <title>General Page</title>
</head>
<body>
    <h1>Informaciones del sistema ${informaciondelsistema.arquitectura}</h1>
    <h3>Estas son las caracteristicas del sistema</h3>

        <p>Nombre ${informaciondelsistema.nombreSo}</p>
        <p>Version ${informaciondelsistema.versionSo}</p>
        <p>Memoria Total ${informaciondelsistema.memoriaTotal}</p>
        <p>Memoria Libre ${informaciondelsistema.memoriaLibre}</p>
        <p>Procesador ${informaciondelsistema.procesadores}</p>
        <p>Modelo del Procesador ${informaciondelsistema.modelodelprocesador}</p>
        <p>tiempo Activo ${informaciondelsistema.tiempoActivo}</p>
        <p>Nombre del Host ${informaciondelsistema.nombreHost}</p>

</body>
</html>

`
} 
//create server http para mostrar
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    const html = generalHTML();
    res.end(html);
})

//iniciar servidor
server.listen(port, () =>{
    console.log(`Server running at http://localhost:${port}/`)
} )