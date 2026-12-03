# 8.1 L9: Accelerometer station (teacher setup)

## Before you start

This is the program for the **accelerometer station** in the Lesson 9 Five Sensors Lab. You download the same program to both accelerometer station micro:bits.

At the station, students press **A** to see a bar graph of the acceleration side to side (X), **B** to see a bar graph of the acceleration up and down the box (Y), and **A+B** to show the station name. If the box is dropped, the micro:bit shows an X and plays a sad sound. Students read and change this same program in Lesson 11.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` sets ``station_name`` to "A", sets ``output`` to "AB", shows the station name and turns the volume up to 255 for the free fall sound.

#### ~ tutorialhint

```blocks
let output = ""
let station_name = ""
station_name = "A"
output = "AB"
basic.showString(station_name)
music.setVolume(255)
```

## Buttons

* **A** sets ``output`` to "X".
* **B** sets ``output`` to "Y".
* **A+B** sets ``output`` back to "AB" and shows the station name again.

#### ~ tutorialhint

```blocks
let output = ""
let station_name = ""
input.onButtonPressed(Button.A, function () {
    output = "X"
})
input.onButtonPressed(Button.B, function () {
    output = "Y"
})
input.onButtonPressed(Button.AB, function () {
    output = "AB"
    basic.showString(station_name)
})
```

## Showing the acceleration

``||basic:forever||`` checks ``output`` over and over. If it is "X", it plots a bar graph of the X acceleration; if it is "Y", the Y acceleration. A full bar is 1023 mg (about 1 g). After A+B, nothing is plotted.

#### ~ tutorialhint

```blocks
let output = ""
basic.forever(function () {
    if (output == "X") {
        led.plotBarGraph(input.acceleration(Dimension.X), 1023)
    } else if (output == "Y") {
        led.plotBarGraph(input.acceleration(Dimension.Y), 1023)
    }
})
```

## Dropping the box

``||input:on free fall||`` runs when the micro:bit is falling. It shows an X and plays a sad sound.

#### ~ tutorialhint

```blocks
input.onGesture(Gesture.FreeFall, function () {
    basic.showIcon(IconNames.No)
    music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.UntilDone)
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
2. When the download finishes, the micro:bit shows the letter **A**.

Repeat the download for the second accelerometer station micro:bit. Then attach each micro:bit to its CHARGE pack and box, as the Lesson 9 Sensor Station Setup - Teacher Reference shows.

```template
// Accelerometer station, used in Lesson 9 and read and changed in Lesson 11. OpenSciEd's program, unchanged.
// On start and A+B show the station name "A". A = bar graph of the X acceleration (side to side), B = bar graph of the
// Y acceleration (a full bar is 1023 mg, about 1 g). Dropping the box (free fall) shows an X and plays a sad sound.
input.onButtonPressed(Button.A, function () {
    output = "X"
})
input.onGesture(Gesture.FreeFall, function () {
    basic.showIcon(IconNames.No)
    music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.AB, function () {
    output = "AB"
    basic.showString(station_name)
})
input.onButtonPressed(Button.B, function () {
    output = "Y"
})
let output = ""
let station_name = ""
station_name = "A"
output = "AB"
basic.showString(station_name)
music.setVolume(255)
basic.forever(function () {
    if (output == "X") {
        led.plotBarGraph(input.acceleration(Dimension.X), 1023)
    } else if (output == "Y") {
        led.plotBarGraph(input.acceleration(Dimension.Y), 1023)
    }
})
```
