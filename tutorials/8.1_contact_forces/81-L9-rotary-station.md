# 8.1 L9: Rotary station (teacher setup)

## Before you start

This is the program for the **rotary station** in the Lesson 9 Five Sensors Lab. You download the same program to both rotary station micro:bits.

Each micro:bit sits in a Breakout Board with a Rotary Dial. When students turn the stick clockwise, the micro:bit shows a bar graph; when they turn it counterclockwise, it shows a number. **A** or **B** clears the screen between the two, and **A+B** shows the station name. Students read and change this same program in Lesson 11.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` sets ``station_name`` to "R" and shows it. **A+B** clears the screen and shows the station name again.

#### ~ tutorialhint

```blocks
let station_name = ""
station_name = "R"
basic.showString(station_name)
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    basic.showString(station_name)
})
```

## Buttons A and B

**A** and **B** both clear the screen. On the station card, students press one of them after turning the stick clockwise and before turning it counterclockwise.

#### ~ tutorialhint

```blocks
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
})
```

## Turning the dial

The dial position counts clicks. Each click is 18 degrees (20 clicks for a full turn).

* When the dial turns **clockwise**, the micro:bit plots a bar graph of the dial position (without its sign) x 18. A full bar is 360.
* When the dial turns **counterclockwise**, the micro:bit shows a number: the dial position x 18, the angle from the start. It counts down as the stick turns back toward the start (for example 72, 54, 36, 18, 0 after five clicks clockwise) and goes below 0 past it (-18, -36). OpenSciEd's program showed the position x 18 minus 360 without its sign, which counted up whichever way the stick was; we changed that one block.

#### ~ tutorialhint

```blocks
opensciedModules.dial1.onRotated(opensciedEnums.ClockwiseCounterclockwise.Clockwise, function () {
    led.plotBarGraph(Math.abs(opensciedModules.dial1.position()) * 18, 360)
})
opensciedModules.dial1.onRotated(opensciedEnums.ClockwiseCounterclockwise.Counterclockwise, function () {
    // Counts down as the stick turns back toward the start, and below 0 past it.
    basic.showNumber(opensciedModules.dial1.position() * 18)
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
2. When the download finishes, the micro:bit shows the letter **R**.

Repeat the download for the second rotary station micro:bit. Then put each micro:bit in a Breakout Board and connect the Rotary Dial, as the Lesson 9 Sensor Station Setup - Teacher Reference shows.

```template
// Rotary dial station, used in Lesson 9 and read and changed in Lesson 11. OpenSciEd's program on the current OpenSciEd
// extension (v1.0.2), with one fix (Jeremy, Dec 1): turning counterclockwise counts the angle back down. On start and
// A+B show the station name "R". Turning the dial clockwise plots a bar graph of the angle from the start (each click is
// 18 degrees; a full bar is 360). Turning it counterclockwise shows the angle from the start as a number (dial position
// x 18), so it counts down as the stick comes back and goes below 0 past the start. A and B clear the screen.
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
})
opensciedModules.dial1.onRotated(opensciedEnums.ClockwiseCounterclockwise.Clockwise, function () {
    led.plotBarGraph(Math.abs(opensciedModules.dial1.position()) * 18, 360)
})
opensciedModules.dial1.onRotated(opensciedEnums.ClockwiseCounterclockwise.Counterclockwise, function () {
    // Counts down as the stick turns back toward the start, and below 0 past it.
    basic.showNumber(opensciedModules.dial1.position() * 18)
})
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    basic.showString(station_name)
})
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
})
let station_name = ""
station_name = "R"
basic.showString(station_name)
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
```
