# 6.3 L3: Station A temperature probe (teacher setup)

## Before you start @showdialog

This is the program for the **Station A** micro:bit, which uses the waterproof temperature probe.

It shows the temperature in degrees Fahrenheit on the display and saves a reading to the micro:bit's data log once a second.

At the station, students press **A** to start and **A+B** to stop. Later in the lesson they open the data log and look at the readings as a graph.

The next steps explain each part of the program. The last step downloads it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

It shows a **°F** symbol on the display, so you can tell which station this micro:bit belongs to. Nothing is measured or saved yet. The program waits for button **A**.

```blocks
basic.showLeds(`
    # . # # #
    . . # . .
    . . # # #
    . . # . .
    . . # . .
    `)
```

## Reading the sensor

The ``readTemperatureF`` function is the part that reads the sensor. The rest of the program calls it whenever it needs a reading.

It reads the probe in degrees Fahrenheit (the °F option on the temperature block) and rounds it to one decimal place. Without the rounding, the reading would have too many decimals to be useful on a scrolling display.

```blocks
function readTemperatureF () {
    return opensciedModules.round(opensciedModules.temperature1.readTemperature(opensciedEnums.TemperatureUnit.Fahrenheit), 1)
}
```

## Button A

Pressing **A** starts a new set of readings.

* It shows a check mark.
* It clears the old data log and names the column "Temperature (F)".
* It turns logging on.

Because the old log is cleared each time, every group starts with an empty log.

```blocks
let logging = false
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    datalogger.deleteLog(datalogger.DeleteType.Full)
    datalogger.setColumnTitles("Temperature (F)")
    logging = true
    basic.clearScreen()
})
```

## Every second

``||loops:every 1000 ms||`` runs once a second. If logging is on, it saves one reading to the data log.

This is why the data log shows about one reading per second, which is what the Teacher Edition tells students to expect when they look at the time between data points.

```blocks
let logging = false
function readTemperatureF () {
    return opensciedModules.round(opensciedModules.temperature1.readTemperature(opensciedEnums.TemperatureUnit.Fahrenheit), 1)
}
loops.everyInterval(1000, function () {
    if (logging) {
        datalogger.log(datalogger.createCV("Temperature (F)", readTemperatureF()))
    }
})
```

## Forever

``||basic:forever||`` scrolls "F:" and the latest reading across the display while logging is on.

This runs separately from the saving. However long the number takes to scroll, a reading is still saved every second.

```blocks
let logging = false
function readTemperatureF () {
    return opensciedModules.round(opensciedModules.temperature1.readTemperature(opensciedEnums.TemperatureUnit.Fahrenheit), 1)
}
basic.forever(function () {
    if (logging) {
        basic.showString("F:" + readTemperatureF())
    }
})
```

## Buttons A+B

Pressing **A** and **B** together stops the logging and shows a smiley face. The readings stay in the data log until someone presses **A** again.

```blocks
let logging = false
input.onButtonPressed(Button.AB, function () {
    logging = false
    basic.showIcon(IconNames.Happy)
})
```

## Plug in the micro:bit @showdialog

Plug the micro:bit into your computer with the USB cable. If the micro:bit is already in a Breakout Board, make sure the Breakout Board is turned on.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit @showdialog

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows a **°F** symbol.

Repeat the download for every Station A micro:bit. You can disconnect the micro:bits afterward. Students reconnect them in the lesson to open the data log.

```template
// Station A: waterproof temperature probe, logs degrees F.
// Same steps as OpenSciEd's station directions: A = start logging (clears the old log) and scroll the
// temperature, A+B = stop. Logging runs on its own 1-second timer, so readings are saved about once a
// second (as the Teacher Edition describes) no matter how long the display takes to scroll.
let logging = false
function readTemperatureF () {
    return opensciedModules.round(opensciedModules.temperature1.readTemperature(opensciedEnums.TemperatureUnit.Fahrenheit), 1)
}
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    datalogger.deleteLog(datalogger.DeleteType.Full)
    datalogger.setColumnTitles("Temperature (F)")
    logging = true
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    logging = false
    basic.showIcon(IconNames.Happy)
})
basic.showLeds(`
    # . # # #
    . . # . .
    . . # # #
    . . # . .
    . . # . .
    `)
loops.everyInterval(1000, function () {
    if (logging) {
        datalogger.log(datalogger.createCV("Temperature (F)", readTemperatureF()))
    }
})
basic.forever(function () {
    if (logging) {
        basic.showString("F:" + readTemperatureF())
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.1.3
datalogger=datalogger
```
