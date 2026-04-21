import { cpus } from 'os'
import { setTimeout } from 'timers/promises'

const getSnapshot = () => {
    //Um objeto para cada thread
    //modelo, velocidade e times (tempo gasto de CPU em milisegundos)
    const stats = cpus().reduce((acc, cpu) => {
        acc.total += Object.values(cpu.times).reduce((acc, time) => acc + time, 0)
        acc.idle += cpu.times.idle
        return acc
    }, {'total': 0, 'idle': 0})
    return stats
}

export const cpuUsage = async () => {

    const iStats = getSnapshot()
    await setTimeout(1000)
    const fStats = getSnapshot()

    const dIdle = fStats.idle - iStats.idle
    const dTotal = fStats.total - iStats.total

    const usage = ((1 - (dIdle / dTotal)) * 100).toFixed(2)

    return usage + '%'
}

export default {
    cpuUsage
}
