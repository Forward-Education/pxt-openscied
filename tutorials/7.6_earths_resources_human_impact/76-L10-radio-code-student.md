# 7.6 L10: Analyze radio code

## Analyze radio code

**On your own**

The code in the workspace is the **temperature sensor code with radio**. It goes on the micro:bit with the sensor (the sender). The next steps show the code for the other micro:bits (the receivers) and the temperature sensor code from Lesson 3.

* How is the temperature sensor code with radio different from the original code?
* Annotate pieces that look like they could help with radio. These pieces might:
    * Send/receive information
    * Relate to protocols for sharing information so it goes to the right device

To annotate the code, right-click a block, choose **Add Comment**, and type your note in the comment box.

## Receiver code

This is the code on the other micro:bits, the receivers.

```blocks
input.onButtonPressed(Button.A, function () {
    radio.setGroup(1)
    basic.showNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.setGroup(2)
    basic.showNumber(2)
})
radio.onReceivedValue(function (name, value) {
    basic.showNumber(value)
    serial.writeValue(name, value)
})
radio.setGroup(1)
basic.showIcon(IconNames.Yes)
basic.pause(500)
basic.showNumber(1)
```

## Temperature sensor code from Lesson 3

This is the original temperature sensor code.

```blocks
let station_number = 1
let outputchoice = "station"
let inputcurrent = 0
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    datalogger.deleteLog()
    basic.showNumber(station_number)
})
basic.showNumber(station_number)
loops.everyInterval(1000, function () {
    if (outputchoice == "A" || outputchoice == "B") {
        inputcurrent = opensciedModules.round(opensciedModules.bmeTemperature.readTemperature(opensciedEnums.TemperatureUnit.Celsius), 1)
        serial.writeValue("temp data from micro:bit", inputcurrent)
        serial.writeNumbers([inputcurrent])
        datalogger.log(datalogger.createCV("Temperature (C)", inputcurrent))
    }
})
basic.forever(function () {
    inputcurrent = opensciedModules.round(opensciedModules.bmeTemperature.readTemperature(opensciedEnums.TemperatureUnit.Celsius), 1)
    if (outputchoice == "A") {
        led.plotBarGraph(inputcurrent, 35)
    } else if (outputchoice == "B") {
        basic.showNumber(inputcurrent)
    }
    basic.pause(200)
})
```

```template
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    radio.setGroup(1)
    basic.clearScreen()
    datalogger.deleteLog()
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    radio.setGroup(2)
    basic.clearScreen()
    datalogger.deleteLog()
})
let inputcurrenttemp = 0
let outputchoice = ""
outputchoice = "station"
basic.showIcon(IconNames.Yes)
basic.forever(function () {
    inputcurrenttemp = opensciedModules.round(opensciedModules.bmeTemperature.readTemperature(opensciedEnums.TemperatureUnit.Celsius), 1)
    if (outputchoice == "A" || outputchoice == "B") {
        basic.showNumber(inputcurrenttemp)
        serial.writeValue("temp data from micro:bit", inputcurrenttemp)
        serial.writeNumbers([inputcurrenttemp])
        datalogger.log(datalogger.createCV("temp", inputcurrenttemp))
        radio.sendValue("temp", inputcurrenttemp)
    }
    basic.pause(5000)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.1.3
datalogger=datalogger
radio=radio
```
