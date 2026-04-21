import { WebSocketServer } from 'ws'

const wss = new WebSocketServer({ port:8080 })
let clientId = 0

wss.on('connection', (ws, req) => {

    ws.id = clientId

    console.log(`Cliente conectado: ${ws.id}`)

    clientId++

    ws.on('message', (data) => {

        const message = data.toString('utf-8')

        wss.clients.forEach((client) => {
            if (client.readyState === 1 && client.id != ws.id ) {
                client.send(message)
                console.log(client.id)
            }
        })
    })
})