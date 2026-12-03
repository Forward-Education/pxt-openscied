# 7.6 L3: Compare sensor code

## Compare sensor code

**With a partner**

The code in the workspace is the **humidity** sensor code. The next two steps show the **soil moisture** and **temperature** sensor code.

* Compare the temperature sensor code with the humidity and soil moisture sensor code.
* Annotate the code using the following symbols:
    * ✔ or checkmark for any similarities you see
    * ★ or star for any differences you see

Be prepared to share your ideas with the class.

To annotate the code, right-click a block, choose **Add Comment**, and type your note in the comment box.

## Soil moisture sensor code

This is the soil moisture sensor code. Compare it with the temperature sensor code.

#### ~ tutorialhint

```blocks
let station_number = 3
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
        inputcurrent = Math.round(opensciedModules.moisture1.moistureLevel())
        serial.writeValue("soil moisture data from micro:bit", inputcurrent)
        serial.writeNumbers([inputcurrent])
        datalogger.log(datalogger.createCV("Soil moisture (%)", inputcurrent))
    }
})
basic.forever(function () {
    inputcurrent = Math.round(opensciedModules.moisture1.moistureLevel())
    if (outputchoice == "A") {
        led.plotBarGraph(inputcurrent, 100)
    } else if (outputchoice == "B") {
        if (inputcurrent >= 50) {
            basic.showIcon(IconNames.Happy)
        } else if (inputcurrent > 20) {
            basic.showLeds(`
                . . . . .
                . # . # .
                . . . . .
                . # # # .
                . . . . .
                `)
        } else {
            basic.showIcon(IconNames.Sad)
        }
    }
    basic.pause(200)
})
```

## Temperature sensor code

This is the temperature sensor code you examined before.

#### ~ tutorialhint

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
        inputcurrent = opensciedModules.round(opensciedModules.bmeTemperature.temperature(), 1)
        serial.writeValue("temp data from micro:bit", inputcurrent)
        serial.writeNumbers([inputcurrent])
        datalogger.log(datalogger.createCV("Temperature (C)", inputcurrent))
    }
})
basic.forever(function () {
    inputcurrent = opensciedModules.round(opensciedModules.bmeTemperature.temperature(), 1)
    if (outputchoice == "A") {
        led.plotBarGraph(inputcurrent, 35)
    } else if (outputchoice == "B") {
        basic.showNumber(inputcurrent)
    }
    basic.pause(200)
})
```

```template
let station_number = 2
let outputchoice = "station"
let inputcurrent = 0
function calcAbsHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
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
        inputcurrent = calcAbsHumidity()
        serial.writeValue("humidity data from micro:bit", inputcurrent)
        serial.writeNumbers([inputcurrent])
        datalogger.log(datalogger.createCV("Absolute humidity (g/m3)", inputcurrent))
    }
})
basic.forever(function () {
    inputcurrent = calcAbsHumidity()
    if (outputchoice == "A") {
        led.plotBarGraph(inputcurrent, 35)
    } else if (outputchoice == "B") {
        music.setVolume(inputcurrent * 6)
        music.play(music.tonePlayable(inputcurrent * 20, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
    basic.pause(200)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
datalogger=datalogger
```
