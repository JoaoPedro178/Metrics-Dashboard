import { WebSocketServer } from 'ws'

const wss = new WebSocketServer({ port: 8080 })

wss.on('connection', (ws, req) => {
    console.log(`Cliente conectado: ${req.socket.remoteAddress}`)
    
    ws.on('message', (data) => {
        const message = data.toString()
        console.log(message)
        ws.send(`Servidor diz: ${message}`)
    })

    ws.on('close', () => {
        console.log('Cliente desconectado')
    })
})

wss.on('error', (err) => {
    console.error(`Erro: ${err.message}`)
})

console.log('Aquardando conexões em ws://localhost:8080')