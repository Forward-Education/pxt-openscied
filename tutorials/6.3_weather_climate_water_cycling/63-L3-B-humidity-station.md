# 6.3 L3: Station B humidity sensor (teacher setup)

## Before you start

This is the program for the **Station B** micro:bit, which uses the BME280 humidity sensor in the humidity hood.

It shows the absolute humidity in grams of water per cubic meter of air on the display and saves a reading to the micro:bit's data log once a second.

At the station, students press **A** to start and **A+B** to stop. Later in the lesson they open the data log and look at the readings as a graph.

The next steps explain each part of the program. The last step downloads it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

It shows the letter **H** on the display, so you can tell which station this micro:bit belongs to. Nothing is measured or saved yet. The program waits for button **A**.

#### ~ tutorialhint

```blocks
basic.showString("H")
```

## Reading the sensor

The ``readAbsoluteHumidity`` function is the part that reads the sensor. The rest of the program calls it whenever it needs a reading.

It reads the temperature and the relative humidity from the sensor, calculates the absolute humidity in grams of water per cubic meter of air, and rounds it to two decimal places.

Absolute humidity is used on purpose. In Lesson 6 students use this same sensor in a system that is being heated, and absolute humidity gives better data there, because relative humidity changes with temperature even when the amount of water in the air stays the same. Students read about the two measures later in the unit.

#### ~ tutorialhint

```blocks
function readAbsoluteHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
```

## Button A

Pressing **A** starts a new set of readings.

* It shows a check mark.
* It clears the old data log and names the column "Abs. humidity (g/m3)".
* It turns logging on.

Because the old log is cleared each time, every group starts with an empty log.

#### ~ tutorialhint

```blocks
let logging = false
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    datalogger.deleteLog(datalogger.DeleteType.Full)
    datalogger.setColumnTitles("Abs. humidity (g/m3)")
    logging = true
    basic.clearScreen()
})
```

## Every second

``||loops:every 1000 ms||`` runs once a second. If logging is on, it saves one reading to the data log.

This is why the data log shows about one reading per second, which is what the Teacher Edition tells students to expect when they look at the time between data points.

#### ~ tutorialhint

```blocks
let logging = false
function readAbsoluteHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
loops.everyInterval(1000, function () {
    if (logging) {
        datalogger.log(datalogger.createCV("Abs. humidity (g/m3)", readAbsoluteHumidity()))
    }
})
```

## Forever

``||basic:forever||`` scrolls "H:" and the latest reading across the display while logging is on.

This runs separately from the saving. However long the number takes to scroll, a reading is still saved every second.

#### ~ tutorialhint

```blocks
let logging = false
function readAbsoluteHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
basic.forever(function () {
    if (logging) {
        basic.showString("H:" + readAbsoluteHumidity())
    }
})
```

## Buttons A+B

Pressing **A** and **B** together stops the logging and shows a smiley face. The readings stay in the data log until someone presses **A** again.

#### ~ tutorialhint

```blocks
let logging = false
input.onButtonPressed(Button.AB, function () {
    logging = false
    basic.showIcon(IconNames.Happy)
})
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
2. When the download finishes, the micro:bit shows the letter **H**.

Repeat the download for every Station B micro:bit. You can disconnect the micro:bits afterward. Students reconnect them in the lesson to open the data log.

```template
// Station B: BME280 humidity sensor in the bottle cap. Logs absolute humidity (grams of water per m3 of air),
// calculated from the sensor's temperature and relative humidity.
// Same steps as OpenSciEd's station directions: A = start logging (clears the old log) and scroll the value,
// A+B = stop. Logging runs on its own 1-second timer, separate from the scrolling display.
let logging = false
function readAbsoluteHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    datalogger.deleteLog(datalogger.DeleteType.Full)
    datalogger.setColumnTitles("Abs. humidity (g/m3)")
    logging = true
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    logging = false
    basic.showIcon(IconNames.Happy)
})
basic.showString("H")
loops.everyInterval(1000, function () {
    if (logging) {
        datalogger.log(datalogger.createCV("Abs. humidity (g/m3)", readAbsoluteHumidity()))
    }
})
basic.forever(function () {
    if (logging) {
        basic.showString("H:" + readAbsoluteHumidity())
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
datalogger=datalogger
```
