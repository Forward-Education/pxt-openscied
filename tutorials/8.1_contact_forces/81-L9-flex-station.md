# 8.1 L9: Flex station (teacher setup)

## Before you start @showdialog

This is the program for the **flex station** in the Lesson 9 Five Sensors Lab. You download the same program to both flex station micro:bits.

Each micro:bit sits in a Breakout Board with a Flex Sensor. At the station, students press **A** to see the bend as a number and **B** to see a face: happy up to 8%, asleep between 8% and 15%, sad above 15%. A reading of exactly 8% or 15% can switch between two faces. **A+B** shows the station letter. Students read and change this same program in Lesson 11.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` sets ``station_name`` to "F", sets ``output`` to "station" and shows the station name. **A+B** sets ``output`` back to "station" and shows the name again.

```blocks
let output = ""
let station_name = ""
station_name = "F"
output = "station"
basic.showString(station_name)
input.onButtonPressed(Button.AB, function () {
    output = "station"
    basic.showString(station_name)
})
```

## Buttons A and B

**A** sets ``output`` to "A". **B** sets ``output`` to "B".

```blocks
let output = ""
input.onButtonPressed(Button.A, function () {
    output = "A"
})
input.onButtonPressed(Button.B, function () {
    output = "B"
})
```

## Showing the bend

``||basic:forever||`` checks ``output`` over and over, about ten times a second.

* Every time, it sends the bend to the computer as "data from micro:bit", so students can graph it with ``|Show data Device|`` (Lesson 11 Student Procedure, steps 21 to 23).
* If it is "A", it shows the Flex Sensor reading (the bend, in %) as a number.
* If it is "B", it shows a face: happy when the bend is under 8%, asleep when it is over 8% and under 15%, sad when it is over 15%. At exactly 8% or 15%, the bend counts as both over and under, so two faces can take turns.

Students change the 8 and 15 in Lesson 11.

```blocks
let output = ""
basic.forever(function () {
    // Sends the bend to the computer, to graph with Show data.
    serial.writeValue("data from micro:bit", opensciedModules.flex1.flex())
    if (output == "A") {
        basic.showNumber(opensciedModules.flex1.flex())
    }
    if (output == "B") {
        if (opensciedModules.flex1.isPastThreshold(8, opensciedEnums.OverUnder.Under)) {
            basic.showIcon(IconNames.Happy)
        }
        if (opensciedModules.flex1.isPastThreshold(8, opensciedEnums.OverUnder.Over) && opensciedModules.flex1.isPastThreshold(15, opensciedEnums.OverUnder.Under)) {
            basic.showIcon(IconNames.Asleep)
        }
        if (opensciedModules.flex1.isPastThreshold(15, opensciedEnums.OverUnder.Over)) {
            basic.showIcon(IconNames.Sad)
        }
    }
    basic.pause(100)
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
2. When the download finishes, the micro:bit shows the letter **F**.

Repeat the download for the second flex station micro:bit. Then put each micro:bit in a Breakout Board and connect the Flex Sensor, as the Lesson 9 Sensor Station Setup - Teacher Reference shows.

```template
// Flex sensor station, used in Lesson 9 and read and changed in Lesson 11. OpenSciEd's program on the current OpenSciEd
// extension (v1.1.3), with one addition: it sends the bend to the computer as "data from micro:bit" (Show data), as the
// Lesson 11 Student Procedure expects, with a short pause so the graph is not flooded. On start and A+B show the station name "F"; A shows the
// bend (%) as a number; B shows a face: happy up to 8%, asleep between 8% and 15%, sad above 15%. A reading of exactly 8% or 15% can switch between two faces.
input.onButtonPressed(Button.A, function () {
    output = "A"
})
input.onButtonPressed(Button.AB, function () {
    output = "station"
    basic.showString(station_name)
})
input.onButtonPressed(Button.B, function () {
    output = "B"
})
let output = ""
let station_name = ""
station_name = "F"
output = "station"
basic.showString(station_name)
basic.forever(function () {
    // Sends the bend to the computer, to graph with Show data.
    serial.writeValue("data from micro:bit", opensciedModules.flex1.flex())
    if (output == "A") {
        basic.showNumber(opensciedModules.flex1.flex())
    }
    if (output == "B") {
        if (opensciedModules.flex1.isPastThreshold(8, opensciedEnums.OverUnder.Under)) {
            basic.showIcon(IconNames.Happy)
        }
        if (opensciedModules.flex1.isPastThreshold(8, opensciedEnums.OverUnder.Over) && opensciedModules.flex1.isPastThreshold(15, opensciedEnums.OverUnder.Under)) {
            basic.showIcon(IconNames.Asleep)
        }
        if (opensciedModules.flex1.isPastThreshold(15, opensciedEnums.OverUnder.Over)) {
            basic.showIcon(IconNames.Sad)
        }
    }
    basic.pause(100)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.1.3
```
