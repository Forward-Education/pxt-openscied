# 7.6 L3: Examine the combined sensor code

## Examine the combined sensor code

**On your own**

The code in the workspace is the combined sensor code. The next step shows the three sensor programs it was built from.

* Compare the combined sensor code with the other three sensor programs.
* Annotate the code using the following symbols:
    * ✔ or checkmark for any similarities you see
    * ★ or star for any differences you see

To annotate the code, right-click a block, choose **Add Comment**, and type your note in the comment box.

## The three sensor programs

The temperature, humidity and soil moisture sensor programs are in the hints below.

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

#### ~ tutorialhint

```blocks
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

```template
let logging = false
let outputchoice = "none"
let inputcurrenttemp = 0
let abshumidityrounded = 0
let inputcurrentsoil = 0
function calcAbsHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
function readTemperature () {
    return opensciedModules.round(opensciedModules.bmeTemperature.temperature(), 1)
}
function readSoil () {
    return Math.round(opensciedModules.moisture1.moistureLevel())
}
input.onButtonPressed(Button.AB, function () {
    if (logging) {
        logging = false
        basic.showIcon(IconNames.Happy)
    } else {
        datalogger.deleteLog()
        logging = true
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    basic.clearScreen()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    outputchoice = "C"
    basic.clearScreen()
})
basic.showIcon(IconNames.SmallSquare)
loops.everyInterval(1000, function () {
    if (logging) {
        inputcurrenttemp = readTemperature()
        abshumidityrounded = calcAbsHumidity()
        inputcurrentsoil = readSoil()
        serial.writeValue("temp data from micro:bit", inputcurrenttemp)
        serial.writeValue("abs humidity data from micro:bit", abshumidityrounded)
        serial.writeValue("soil moisture data from micro:bit", inputcurrentsoil)
        serial.writeNumbers([inputcurrenttemp, abshumidityrounded, inputcurrentsoil])
        datalogger.log(
        datalogger.createCV("Temperature (C)", inputcurrenttemp),
        datalogger.createCV("Absolute humidity (g/m3)", abshumidityrounded),
        datalogger.createCV("Soil moisture (%)", inputcurrentsoil)
        )
    }
})
basic.forever(function () {
    if (outputchoice == "A") {
        basic.showNumber(readTemperature())
    } else if (outputchoice == "B") {
        basic.showNumber(calcAbsHumidity())
    } else if (outputchoice == "C") {
        basic.showNumber(readSoil())
    }
    basic.pause(200)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
datalogger=datalogger
```
