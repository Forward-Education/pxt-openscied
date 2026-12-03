# 8.1 L11: Tilt code

## Make sense of the tilt code

**With a partner**

This is the code for the tilt station from Lesson 9. Make sense of the code by annotating it. Identify loops, conditionals, variables, and other interesting features.

To annotate the code, right-click a block, choose **Add Comment**, and type your note in the comment box.

## On start and buttons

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

## Forever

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

## Discuss

**With your class**

How did your sensor's program use:

* variables?
* loops?
* conditionals?

What was new or interesting about your sensor's program?

## Modify and test the code

**With a partner**

Modify the code, one change at a time, based on your plan. Test the change using the simulator.

If the change works in the simulator, go on to the next steps to download it. If it does not work, debug your code and try again.

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows the letter **T**.

## Test it

1. Attach the micro:bit to the CHARGE pack on the box.
2. Turn on the CHARGE pack.
3. Test the change by moving the box.

If the change does not work, debug your code and try again.


```template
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
