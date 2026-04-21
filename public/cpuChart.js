window.addEventListener('load', () => {

    const ctx = document.getElementById('cpuChart').getContext('2d')
    const cpuChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Uso de CPU (%)',
                data: [],
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.2,
                fill: true,
                backgroundColor: 'rgba(75, 192, 192, 0.2)'
            }]
        },
        options: {
            scales: {
                y: { beginAtZero: true, max: 100 }
            },
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    })

    const socket = io()

    socket.on('atualizar_valor', (data) => {
        const agora = new Date().toLocaleTimeString()
        cpuChart.data.labels.push(agora)
        cpuChart.data.datasets[0].data.push(data.cpu_usage)

        if (cpuChart.data.labels.length > 20) {
            cpuChart.data.labels.shift()
            cpuChart.data.datasets[0].data.shift()
        }
        cpuChart.update()
    })

    socket.on('connect', () => {
        console.log('HTML: Conectado')
    })
})