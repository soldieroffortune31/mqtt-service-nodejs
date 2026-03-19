const { default: mqtt } = require('mqtt')
const mttq = require('mqtt')

const client = mqtt.connect("mqtt://localhost:1883")

client.on("connect", () => {
    console.log("Subscriber connected")

    client.subscribe("sensor/suhu")
})

client.on("message", (topic, message) => {
    console.log(`Terima data -> ${topic}: ${message.toString()}`)
})