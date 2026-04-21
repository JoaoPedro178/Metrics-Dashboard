import { createServer } from 'node:http'
import { Server } from 'socket.io'
import express from 'express'
import path from 'path'
import { cpuUsage } from 'os-utils'

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer)
const indexFile = path.join(import.meta.dirname, 'index.html')
let cpu_usage = 0

app.use(express.static('public'))

app.get('/', (req, res) => {
    res.sendFile(indexFile)
})

io.on('connection', (socket) => {
    console.log('Conectado: ' + socket.id)
})

setInterval(() => {
    cpuUsage((percentage) => {
        cpu_usage = (percentage * 100).toFixed(2)
    })
    // Enviamos para TODOS os clientes conectados
    io.emit('atualizar_valor', { cpu_usage });
}, 3000);

httpServer.listen(3000, () => {
    console.log('Servidor em execução')
})
