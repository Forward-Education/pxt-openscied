# 6.5 L1: Sensor card sample, accelerometer

## About this sample @showdialog

This sample program uses the accelerometer, the micro:bit's built-in motion sensor. It goes with the Accelerometer card in the Sensor and Coding Cards.

## The block

``||input:acceleration (mg)||`` measures motion in milli-g (mg). Choose the direction from the drop-down:

* left to right (X)
* backwards and forwards (Y)
* up and down (Z)
* strength (a combination of X, Y, and Z)

This program sends all four to the computer for graphing, and shows the strength as a bar on the display. A micro:bit lying still reads about 1000 mg, because of gravity.

```blocks
basic.forever(function () {
    serial.writeValue("x", input.acceleration(Dimension.X))
    serial.writeValue("y", input.acceleration(Dimension.Y))
    serial.writeValue("z", input.acceleration(Dimension.Z))
    serial.writeValue("strength", input.acceleration(Dimension.Strength))
    led.plotBarGraph(input.acceleration(Dimension.Strength), 3000)
    basic.pause(100)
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
3. Move and shake the micro:bit. The bar on the display grows, and the four lines on the graph change.

## Ideas to try (besides your own) @showdialog

* Change the display to show something fun when you shake the micro:bit
* Record your steps for the day
* Send an alert if something of yours is moved

```template
basic.forever(function () {
    serial.writeValue("x", input.acceleration(Dimension.X))
    serial.writeValue("y", input.acceleration(Dimension.Y))
    serial.writeValue("z", input.acceleration(Dimension.Z))
    serial.writeValue("strength", input.acceleration(Dimension.Strength))
    led.plotBarGraph(input.acceleration(Dimension.Strength), 3000)
    basic.pause(100)
})
```
