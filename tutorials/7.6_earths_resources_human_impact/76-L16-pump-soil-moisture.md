# 7.6 L16: Water pump and soil moisture sensor (teacher setup)

## Before you start

This is the program for the seven **water pump** stations in Lesson 16. Each micro:bit reads a soil moisture sensor and runs a water pump.

**The pump does not run until you press A.** When the micro:bit turns on, it shows a check and waits. This keeps it from pumping water as soon as it is plugged in. **A+B** stops it again.

## Buttons

* **A** sets ``outputchoice`` to "A" and clears the screen. The micro:bit starts checking the soil.
* **A+B** sets ``outputchoice`` back to "station" and shows a check. The pump only runs in half-second bursts, so it stops on its own.

#### ~ tutorialhint

```blocks
let outputchoice = ""
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    basic.showIcon(IconNames.Yes)
})
```

## Reading the soil and running the pump

``||basic:forever||`` reads the soil moisture and writes it to the computer, so it can be graphed with ``|Show data Device|``. While ``outputchoice`` is "A":

* 50% or wetter: happy face, pump off.
* Between 20% and 50%: straight face, pump off.
* 20% or less (dry): sad face, and the pump runs for half a second. It keeps running in short bursts until the soil is wetter.

#### ~ tutorialhint

```blocks
let input2 = 0
let outputchoice = ""
basic.forever(function () {
    input2 = opensciedModules.moisture1.moistureLevel()
    serial.writeValue("data from micro:bit", input2)
    if (outputchoice == "A") {
        if (input2 >= 50) {
            basic.showIcon(IconNames.Happy)
            opensciedModules.pump.setOn(false)
        } else if (input2 > 20 && input2 < 50) {
            basic.showLeds(`
                . . . . .
                . # . # .
                . . . . .
                . # # # .
                . . . . .
                `)
            opensciedModules.pump.setOn(false)
        } else {
            basic.showIcon(IconNames.Sad)
            opensciedModules.pump.timedRun(500)
        }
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
2. When the download finishes, the micro:bit shows a check.

Repeat for each of the seven stations. Then connect the soil moisture sensor and the pump to each Breakout Board, as the Lesson 16 Water Pump Setup - Teacher Reference shows. Press **A** on each micro:bit when the station is ready.

```template
// Lesson 16 water pump + soil moisture code: OpenSciEd's program (S17665-37475-56894-73790) as is.
// Shows a check and waits: press A to start (A+B = stop, check). 50% or wetter = happy, pump off; 21-49% = neutral,
// pump off; 20% or less = sad, pump runs for 0.5 s at a time. The moisture level also goes to the computer.

input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    basic.showIcon(IconNames.Yes)
})
let input2 = 0
let outputchoice = ""
outputchoice = "station"
basic.showIcon(IconNames.Yes)
basic.forever(function () {
    input2 = opensciedModules.moisture1.moistureLevel()
    serial.writeValue("data from micro:bit", input2)
    if (outputchoice == "A") {
        if (input2 >= 50) {
            basic.showIcon(IconNames.Happy)
            opensciedModules.pump.setOn(false)
        } else if (input2 > 20 && input2 < 50) {
            basic.showLeds(`
                . . . . .
                . # . # .
                . . . . .
                . # # # .
                . . . . .
                `)
            opensciedModules.pump.setOn(false)
        } else {
            basic.showIcon(IconNames.Sad)
            opensciedModules.pump.timedRun(500)
        }
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
```
