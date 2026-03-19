const mqtt = require("mqtt")

const client = mqtt.connect("mqtt://localhost:1883")

client.on("connect", () => {
    console.log("Publisher connected")
})


setInterval(() => {
    
    const suhu = Math.floor(Math.random() * 30)

    client.publish("sensor/suhu", suhu.toString())
    console.log("Kirim suhu")

}, 2000);