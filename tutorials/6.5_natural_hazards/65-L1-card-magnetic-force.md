# 6.5 L1: Sensor card sample, magnetic force

## About this sample @showdialog

This sample program uses the compass, the micro:bit's built-in magnetic sensor. It goes with the Magnetic Force card in the Sensor and Coding Cards.

## The block

``||input:magnetic force (µT)||`` measures the magnetic force in microteslas (µT). Choose the direction from the drop-down:

* left to right (X)
* backwards and forwards (Y)
* up and down (Z)
* strength (a combination of X, Y, and Z)

This program shows the strength on the display, rounded to a whole number so it scrolls quickly. It sends the exact value to the computer for graphing, as "mforce (uT)".

```blocks
basic.forever(function () {
    basic.showNumber(Math.round(input.magneticForce(Dimension.Strength)))
    serial.writeValue("mforce (uT)", input.magneticForce(Dimension.Strength))
})
```

## Plug in the micro:bit @showdialog

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit @showdialog

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download and try it

1. Select ``|Download|`` to download the code to the micro:bit.
2. Select ``|Show data Device|`` to see the graph.
3. Bring a magnet slowly closer to the micro:bit, then move it away. The number gets bigger as the magnet gets closer. If the micro:bit asks you to tilt it to fill the screen, do that first: it is setting up the compass.

## Ideas to try (besides your own) @showdialog

* Make an alarm that goes off when a magnet comes near
* Change the display based on how close a magnet is to the micro:bit

```template
basic.forever(function () {
    basic.showNumber(Math.round(input.magneticForce(Dimension.Strength)))
    serial.writeValue("mforce (uT)", input.magneticForce(Dimension.Strength))
})
```
