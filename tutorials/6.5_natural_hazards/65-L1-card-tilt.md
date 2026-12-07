# 6.5 L1: Sensor card sample, tilt

## About this sample @showdialog

This sample program uses the accelerometer, which can also tell how the micro:bit is tilted. It goes with the Tilt card in the Sensor and Coding Cards.

## The block

``||input:rotation (°)||`` gives the tilt of the micro:bit in degrees. Choose the angle from the drop-down:

* Pitch: Angle around the X axis
* Roll: Angle around the Y axis

Both angles are 0 degrees when the micro:bit is facing upward. This program shows the pitch on the display and sends pitch and roll to the computer for graphing.

```blocks
basic.forever(function () {
    serial.writeValue("pitch", input.rotation(Rotation.Pitch))
    serial.writeValue("roll", input.rotation(Rotation.Roll))
    basic.showNumber(input.rotation(Rotation.Pitch))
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
3. Tilt the micro:bit forwards, backwards and to the sides. Watch the number on the display and the two lines on the graph.

## Ideas to try (besides your own) @showdialog

* Use the micro:bit as level
* Change the display or tone based on the angle of tilt

```template
basic.forever(function () {
    serial.writeValue("pitch", input.rotation(Rotation.Pitch))
    serial.writeValue("roll", input.rotation(Rotation.Roll))
    basic.showNumber(input.rotation(Rotation.Pitch))
})
```
