# 7.6 L3: Station 3, soil moisture (teacher setup)

## Before you start

This is the program for the **soil moisture station** (Station 3) in Lesson 3. You download the same program to all three soil moisture station micro:bits.

At the station, students press **A** to see a bar graph of the soil moisture, **B** to see a face, and **A+B** to show the station number and clear the saved data. While A or B is on, the micro:bit sends a reading to the computer and saves it every second.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

* ``station_number`` is set to 3 and shown on the screen, so students can see which station they are at.
* ``outputchoice`` starts as "station". It remembers which button was pressed last.

#### ~ tutorialhint

```blocks
let station_number = 3
basic.showNumber(station_number)
```

## Buttons

* **A** sets ``outputchoice`` to "A" and clears the screen.
* **B** sets ``outputchoice`` to "B" and clears the screen.
* **A+B** sets ``outputchoice`` back to "station", deletes the saved data and shows the station number again.

Pressing A or B does not delete the saved data. Only A+B does.

#### ~ tutorialhint

```blocks
let station_number = 3
let outputchoice = "station"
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
```

## Showing the soil moisture

``||basic:forever||`` reads the soil moisture as a whole-number percentage and stores it in ``inputcurrent``.

* If ``outputchoice`` is "A", it plots a bar graph. A full screen is 100%.
* If ``outputchoice`` is "B", it shows a face: happy at 50% or more, a straight face between 20% and 50%, sad at 20% or less.

Sensors vary. If the faces do not change between the dry and wet sand, change the 50 and the 20 to fit your sensor, then download again.

#### ~ tutorialhint

```blocks
let outputchoice = "station"
let inputcurrent = 0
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

## Sending and saving the data

``||loops:every 1000 ms||`` runs once a second, on its own timer. While ``outputchoice`` is "A" or "B", it reads the sensor into ``inputcurrent``, writes it to the computer and saves it to the micro:bit's data log, in the file MY_DATA. If the micro:bit is plugged into a computer, you can graph the readings with ``|Show data Device|``.

#### ~ tutorialhint

```blocks
let outputchoice = "station"
let inputcurrent = 0
loops.everyInterval(1000, function () {
    if (outputchoice == "A" || outputchoice == "B") {
        inputcurrent = Math.round(opensciedModules.moisture1.moistureLevel())
        serial.writeValue("soil moisture data from micro:bit", inputcurrent)
        serial.writeNumbers([inputcurrent])
        datalogger.log(datalogger.createCV("Soil moisture (%)", inputcurrent))
    }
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
2. When the download finishes, the micro:bit shows the number **3**.

Repeat the download for the other two soil moisture station micro:bits. Then put each micro:bit in a Breakout Board and connect the soil moisture sensor. Test each one in the cups of dry and wet sand, as the Lesson 3 Investigation Setups - Teacher Reference shows.

```template
// Station 3. A = bar graph of soil moisture (0-100%), B = a face (teacher calibrates the 20 and 50 thresholds), A+B = show the station number and clear the log.
// While A or B is on, every second a reading is sent to the computer (graph it with Show data) and saved to the micro:bit,
// on its own timer (separate from the display).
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

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
datalogger=datalogger
```
