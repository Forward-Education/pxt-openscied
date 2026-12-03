# 7.6 L3: Combined sensor code (teacher setup)

## Before you start

This is the **combined sensor** program for the Temperature and Evaporation Lab on day 2 of Lesson 3. You download it to all eight micro:bits. Each one has a BME280 sensor and a soil moisture sensor.

Groups press **A+B** to start a new log. The micro:bit shows a check, and every second it sends all three readings to the computer and saves them. Pressing **A+B** again stops the log and shows a smiley. The data is kept. **A**, **B** and the **logo** show the temperature, the absolute humidity and the soil moisture.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## Reading the sensors

Three functions each return one reading:

* ``readTemperature``: the temperature in °C, to one decimal place.
* ``calcAbsHumidity``: the absolute humidity in g/m³, worked out from the temperature and relative humidity.
* ``readSoil``: the soil moisture as a whole-number percentage.

#### ~ tutorialhint

```blocks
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
```

## Start and stop the log

**A+B** switches ``logging`` on and off.

* Starting deletes the old data and shows a check.
* Stopping shows a smiley. The data stays on the micro:bit.

#### ~ tutorialhint

```blocks
let logging = false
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
```

## Showing a reading

**A**, **B** and the **logo** set ``outputchoice``. ``||basic:forever||`` then scrolls the temperature, the absolute humidity or the soil moisture.

#### ~ tutorialhint

```blocks
let outputchoice = "none"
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
```

## Sending and saving the data

Once a second while ``logging`` is on, ``||loops:every 1000 ms||`` reads the three sensors into ``inputcurrenttemp``, ``abshumidityrounded`` and ``inputcurrentsoil``, writes them to the computer (graph them with ``|Show data Device|`` if the micro:bit is plugged in) and saves them. The file MY_DATA gets the columns Temperature (C), Absolute humidity (g/m3) and Soil moisture (%), which match the sample data sheet.

#### ~ tutorialhint

```blocks
let logging = false
let inputcurrenttemp = 0
let abshumidityrounded = 0
let inputcurrentsoil = 0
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
```

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable. If the micro:bit is already in a Breakout Board, make sure the Breakout Board is turned on.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows a small square.

Repeat the download for all eight micro:bits. Then set up the bottles and sensors as the Lesson 3 Investigation Setups - Teacher Reference shows.

```template
// Day 2 combined code. A+B = start a new log (clears old data, shows a check); press A+B again to stop
// (shows a smiley; the data is kept). While logging, all three readings are sent to the computer (graph them
// with Show data) and saved to the micro:bit every second.
// A = scroll temperature (C), B = scroll absolute humidity (g/m3), logo = scroll soil moisture (%).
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
