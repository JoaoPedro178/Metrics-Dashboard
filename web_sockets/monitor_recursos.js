import { WebSocketServer } from 'ws'
import { cpuUsage, freememPercentage } from 'os-utils'

const wss = new WebSocketServer({ port:8080 })
let cpu = 0
let mem = 0

wss.on('connection', (ws, req) => {

    console.log(`Cliente conectado em: ${req.url}`)

    setInterval(() => {
        if (req.url === '/cpu') {
            cpuUsage((usage) => {
                cpu = (usage * 100).toFixed(2)
            })
            ws.send(cpu + '%')
        } else if (req.url === '/ram') {
            mem = (freememPercentage() * 100).toFixed(2)
            ws.send(mem + '%')
        }
    }, 1000)
})