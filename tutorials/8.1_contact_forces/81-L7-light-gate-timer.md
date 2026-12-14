# 8.1 L7: Light gate timer (teacher setup)

## Before you start @showdialog

This is the program for the **light gate timer** in the Lesson 7 Box Slide Investigation. You download the same program to all 9 station micro:bits. Each micro:bit sits in a Breakout Board with a Solar Sensor and an LCD Screen.

At the station, students press **B** before each trial: the micro:bit shows a heart and the LCD says "timer ready.". When the cart blocks the flashlight, the timer starts; when the cart has passed, it stops and the LCD shows "duration (s):" and the time. **A** shows a bar graph of the light level, for lining up the flashlight. **A+B** shows the station letter.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

* ``||opensciedModules:set solar1 sampling to fast||`` asks the Solar Sensor for a new light reading every 20 ms, so the short times the cart blocks the light are timed accurately.
* The LCD Screen starts and shows "press A or B".
* ``station`` is set to "L", ``duration`` to 0 and ``outputchoice`` to "station", and the micro:bit shows the letter **L**.

```blocks
let outputchoice = ""
let duration = 0
let station = ""
opensciedModules.solar1.setSamplingRate(opensciedEnums.SamplingRate.Fast)
opensciedModules.initializeLcd()
opensciedModules.lcd1.printLineString("press A or B", 1)
opensciedModules.lcd1.printLineString("              ", 2)
station = "L"
duration = 0
outputchoice = "station"
basic.showString(station)
```

## Button B: get the timer ready

**B** gets the timer ready for a trial:

* ``outputchoice`` becomes "B", and ``starttime``, ``endtime`` and ``duration`` go back to 0.
* The light level right now (full light, with nothing in the way) is stored in ``initiallightvalue``.
* ``highlightvalue`` is 90% of it and ``lowlightvalue`` is 60% of it.
* The micro:bit shows a heart and the LCD says "timer ready.".

Students press B before every trial, as the Lab Procedure Flowcharts say.

```blocks
let outputchoice = ""
let lowlightvalue = 0
let highlightvalue = 0
let endtime = 0
let starttime = 0
let initiallightvalue = 0
let duration = 0
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    // rests the vairable that keeps track of when it went dark
    starttime = 0
    // keeps track of when resets when it went from dark back to light
    endtime = 0
    // resets the time it was in the dark
    duration = 0
    initiallightvalue = opensciedModules.solar1.lightLevel()
    highlightvalue = initiallightvalue * 0.9
    lowlightvalue = initiallightvalue * 0.6
    basic.showIcon(IconNames.Heart)
    opensciedModules.lcd1.clearScreen()
    opensciedModules.lcd1.printLineString("timer ready.   ", 1)
})
```

## Timing the cart

``||basic:forever||`` reads the light level over and over and sends it to the computer (Show data).

* After B, the timer **starts** when the light drops below ``lowlightvalue``: the cart has arrived.
* It **stops** when the light rises above ``highlightvalue``: the cart has passed. ``duration`` is the difference in milliseconds, divided by 1000 to give seconds.
* The LCD shows "duration (s):" and the time, and the micro:bit shows a check.

To test a station, press B, then block the light with the cart for about 4 seconds. The LCD should show about 4.0. Dim the room lights if the readings are unsteady.

```blocks
let outputchoice = ""
let sensorinput = 0
let lowlightvalue = 0
let highlightvalue = 0
let endtime = 0
let starttime = 0
let duration = 0
basic.forever(function () {
    sensorinput = opensciedModules.solar1.lightLevel()
    serial.writeValue("sensor input", opensciedModules.round(sensorinput, 2))
    if (outputchoice == "A") {
        led.plotBarGraph(sensorinput, 100)
    }
    if (outputchoice == "B") {
        if (sensorinput < lowlightvalue && starttime == 0) {
            starttime = input.runningTime()
        }
        if (sensorinput > highlightvalue && (starttime > 0 && endtime == 0)) {
            endtime = input.runningTime()
            // calculates the difference between when end and start occured and then divides by 1000 to convert from milliseconds to seconds
            duration = (endtime - starttime) / 1000
            opensciedModules.lcd1.printLineString("duration (s):", 1)
            opensciedModules.lcd1.printLineString(convertToText(duration), 2)
            basic.showIcon(IconNames.Yes)
            outputchoice = "none"
        }
    }
})
```

## Buttons A and A+B

* **A** clears both screens; the forever loop then shows a bar graph of the light level, for lining up the flashlight with the sensor.
* **A+B** shows the station letter and clears the LCD.

```blocks
let outputchoice = ""
let initiallightvalue = 0
let duration = 0
let station = ""
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
    opensciedModules.lcd1.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    // duration is the total time that the light detector was in the dark
    outputchoice = "station"
    // The value for Bbight/full light is stored right now.
    initiallightvalue = opensciedModules.solar1.lightLevel()
    basic.showString(station)
    opensciedModules.lcd1.clearScreen()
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
2. When the download finishes, the micro:bit shows the letter **L**.

Repeat the download for all 9 station micro:bits. Then build the light sensor platforms, as the Lesson 7 Light (Solar) Sensor Setup - Teacher Reference shows.

```template
// Light gate timer for the Lesson 7 Box Slide Investigation (9 stations). OpenSciEd's program with two changes: the light
// sensor and rounding blocks come from the current OpenSciEd extension (v1.1.3) instead of the separate all-fwd-blocks
// extension, and on start asks the Solar Sensor for a new reading every 20 ms, so the short times the cart blocks the
// light (about 0.12 to 0.17 s when the speed is doubled) are timed accurately. To be tested on hardware.
// B = get the timer ready (heart). The timer starts when the light drops below 60% of the light level at B and stops when
// it rises above 90%; the LCD shows "duration (s):" and the time. A = bar graph of the light level, for aiming the
// flashlight. A+B = station letter.
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
    opensciedModules.lcd1.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    // duration is the total time that the light detector was in the dark
    outputchoice = "station"
    // The value for Bbight/full light is stored right now.
    initiallightvalue = opensciedModules.solar1.lightLevel()
    basic.showString(station)
    opensciedModules.lcd1.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    // rests the vairable that keeps track of when it went dark
    starttime = 0
    // keeps track of when resets when it went from dark back to light
    endtime = 0
    // resets the time it was in the dark
    duration = 0
    initiallightvalue = opensciedModules.solar1.lightLevel()
    highlightvalue = initiallightvalue * 0.9
    lowlightvalue = initiallightvalue * 0.6
    basic.showIcon(IconNames.Heart)
    opensciedModules.lcd1.clearScreen()
    opensciedModules.lcd1.printLineString("timer ready.   ", 1)
})
let outputchoice = ""
let sensorinput = 0
let lowlightvalue = 0
let highlightvalue = 0
let endtime = 0
let starttime = 0
let initiallightvalue = 0
let duration = 0
let station = ""
// Forward change: set solar1 sampling to fast (a new light reading every 20 ms).
opensciedModules.solar1.setSamplingRate(opensciedEnums.SamplingRate.Fast)
opensciedModules.initializeLcd()
opensciedModules.lcd1.printLineString("press A or B", 1)
opensciedModules.lcd1.printLineString("              ", 2)
station = "L"
// duration is the total time that the light total time that detector was in the dark
duration = 0
outputchoice = "station"
basic.showString(station)
basic.forever(function () {
    sensorinput = opensciedModules.solar1.lightLevel()
    serial.writeValue("sensor input", opensciedModules.round(sensorinput, 2))
    if (outputchoice == "A") {
        led.plotBarGraph(sensorinput, 100)
    }
    if (outputchoice == "B") {
        if (sensorinput < lowlightvalue && starttime == 0) {
            starttime = input.runningTime()
        }
        if (sensorinput > highlightvalue && (starttime > 0 && endtime == 0)) {
            endtime = input.runningTime()
            // calculates the difference between when end and start occured and then divides by 1000 to convert from milliseconds to seconds
            duration = (endtime - starttime) / 1000
            opensciedModules.lcd1.printLineString("duration (s):", 1)
            opensciedModules.lcd1.printLineString(convertToText(duration), 2)
            basic.showIcon(IconNames.Yes)
            outputchoice = "none"
        }
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.1.3
```
