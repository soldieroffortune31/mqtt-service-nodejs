const aedes = require("aedes")()
const net = require("net")

const PORT = 1883

// buat server TCP
const server = net.createServer(aedes.handle)

server.listen(PORT, () => {
    console.log("MTTQ broker jalan di port", PORT)
})

aedes.on("publish", (packet, client) => {
    if (client) {
        console.log(
            `Message dari ${client.id} ke topic ${packet.topic}: ${packet.payload.toString()}`
        )
    }
})