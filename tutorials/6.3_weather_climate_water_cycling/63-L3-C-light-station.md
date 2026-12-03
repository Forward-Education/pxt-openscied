# 6.3 L3: Station C light sensor (teacher setup)

## Before you start

This is the program for the **Station C** micro:bit, which uses the light (lux) sensor.

It shows the light intensity in lux on the display and saves a reading to the micro:bit's data log once a second.

At the station, students press **A** to start and **A+B** to stop. Later in the lesson they open the data log and look at the readings as a graph.

The next steps explain each part of the program. The last step downloads it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

It shows the letters **Li**, for light on the display, so you can tell which station this micro:bit belongs to. Nothing is measured or saved yet. The program waits for button **A**.

#### ~ tutorialhint

```blocks
basic.showLeds(`
    # . . . #
    # . . . .
    # . . . #
    # . . . #
    # # # . #
    `)
```

## Reading the sensor

The ``readLight`` function is the part that reads the sensor. The rest of the program calls it whenever it needs a reading.

It reads the light level in lux and rounds it to one decimal place.

#### ~ tutorialhint

```blocks
function readLight () {
    return opensciedModules.round(opensciedModules.light1.illuminance(), 1)
}
```

## Button A

Pressing **A** starts a new set of readings.

* It shows a check mark.
* It clears the old data log and names the column "Light intensity (lux)".
* It turns logging on.

Because the old log is cleared each time, every group starts with an empty log.

#### ~ tutorialhint

```blocks
let logging = false
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    datalogger.deleteLog(datalogger.DeleteType.Full)
    datalogger.setColumnTitles("Light intensity (lux)")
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
function readLight () {
    return opensciedModules.round(opensciedModules.light1.illuminance(), 1)
}
loops.everyInterval(1000, function () {
    if (logging) {
        datalogger.log(datalogger.createCV("Light intensity (lux)", readLight()))
    }
})
```

## Forever

``||basic:forever||`` scrolls "Li:" and the latest reading across the display while logging is on.

This runs separately from the saving. However long the number takes to scroll, a reading is still saved every second.

#### ~ tutorialhint

```blocks
let logging = false
function readLight () {
    return opensciedModules.round(opensciedModules.light1.illuminance(), 1)
}
basic.forever(function () {
    if (logging) {
        basic.showString("Li:" + readLight())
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
2. When the download finishes, the micro:bit shows the letters **Li**, for light.

Repeat the download for every Station C micro:bit. You can disconnect the micro:bits afterward. Students reconnect them in the lesson to open the data log.

```template
// Station C: light lux sensor. Logs light intensity in lux.
// Same steps as OpenSciEd's station directions: A = start logging (clears the old log) and scroll the value,
// A+B = stop. Logging runs on its own 1-second timer, separate from the scrolling display.
let logging = false
function readLight () {
    return opensciedModules.round(opensciedModules.light1.illuminance(), 1)
}
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    datalogger.deleteLog(datalogger.DeleteType.Full)
    datalogger.setColumnTitles("Light intensity (lux)")
    logging = true
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    logging = false
    basic.showIcon(IconNames.Happy)
})
basic.showLeds(`
    # . . . #
    # . . . .
    # . . . #
    # . . . #
    # # # . #
    `)
loops.everyInterval(1000, function () {
    if (logging) {
        datalogger.log(datalogger.createCV("Light intensity (lux)", readLight()))
    }
})
basic.forever(function () {
    if (logging) {
        basic.showString("Li:" + readLight())
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
datalogger=datalogger
```
