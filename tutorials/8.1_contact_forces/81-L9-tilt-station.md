# 8.1 L9: Tilt station (teacher setup)

## Before you start

This is the program for the **tilt station** in the Lesson 9 Five Sensors Lab. You download the same program to both tilt station micro:bits.

At the station, students tilt the box toward or away from them. **A** shows a bar graph of the tilt (a full bar is 180 degrees), **B** shows the tilt angle in degrees (positive and negative show the direction), and **A+B** shows the station name.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start and buttons

``||basic:on start||`` sets ``station_name`` to "T", sets ``output`` to "AB" and shows the station name.

* **A** sets ``output`` to "A" and clears the screen.
* **B** sets ``output`` to "B" and clears the screen.
* **A+B** sets ``output`` back to "AB" and shows the station name again.

#### ~ tutorialhint

```blocks
let output = ""
let station_name = ""
station_name = "T"
output = "AB"
basic.showString(station_name)
input.onButtonPressed(Button.A, function () {
    output = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    output = "B"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    output = "AB"
    basic.showString(station_name)
})
```

## Showing the tilt

``||basic:forever||`` reads the pitch: how far the box is tilted toward or away from you. If ``output`` is "A", it plots a bar graph of the pitch without its sign (a full bar is 180 degrees). If it is "B", it shows the pitch as a number.

#### ~ tutorialhint

```blocks
let output = ""
basic.forever(function () {
    if (output == "A") {
        led.plotBarGraph(Math.abs(input.rotation(Rotation.Pitch)), 180)
    } else if (output == "B") {
        basic.showNumber(input.rotation(Rotation.Pitch))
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
2. When the download finishes, the micro:bit shows the letter **T**.

Repeat the download for the second tilt station micro:bit. Then attach each micro:bit to its CHARGE pack and box, as the Lesson 9 Sensor Station Setup - Teacher Reference shows.

```template
// Tilt station, used in Lesson 9 (its code is an optional extra reading in Lesson 11). OpenSciEd's program, unchanged.
// On start and A+B show the station name "T". A = bar graph of how far the box is tilted toward or away from you (the
// pitch without its sign; a full bar is 180 degrees). B = the pitch in degrees as a number (the sign shows the direction).
input.onButtonPressed(Button.A, function () {
    output = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    output = "AB"
    basic.showString(station_name)
})
input.onButtonPressed(Button.B, function () {
    output = "B"
    basic.clearScreen()
})
let output = ""
let station_name = ""
station_name = "T"
output = "AB"
basic.showString(station_name)
basic.forever(function () {
    if (output == "A") {
        led.plotBarGraph(Math.abs(input.rotation(Rotation.Pitch)), 180)
    } else if (output == "B") {
        basic.showNumber(input.rotation(Rotation.Pitch))
    }
})
```
