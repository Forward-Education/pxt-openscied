# 8.1 L12: Force sensor system sample: rotary dial (teacher reference)

## Before you start

This is OpenSciEd's sample program for the **rotary dial force sensor system** in Lesson 12. It reads the rotary sensor on the Breakout Board, with a coffee stirrer that the box turns when the cart hits it.

It is a teacher reference. Groups design their own code in the force sensor design tutorial, which starts blank, so use this program to prepare and to support groups that get stuck, not as a handout. The setup deck's notes on slide 19 describe this program.

It is OpenSciEd's program on the current OpenSciEd extension (v1.0.2), with one fix: OpenSciEd's test mode showed which way the dial turned, not how far, so every collision got the same face. Test mode now compares how far the dial turned with a boundary, as the accelerometer and slide samples do, and A+B goes home.

## On start and buttons

* ``status`` starts as "home". **A** = setup, **B** = test, **A+B** = home.

#### ~ tutorialhint

```blocks
let status = ""
status = "home"
input.onButtonPressed(Button.A, function () {
    status = "setup"
})
input.onButtonPressed(Button.B, function () {
    status = "test"
})
input.onButtonPressed(Button.AB, function () {
    status = "home"
})
```

## Forever

The loop reads ``dial4 position`` into a variable over and over.

* **Setup** shows the reading, so groups can record it for their 5 N launches (Part 1). The 5 N launch should move the sensor about half to two-thirds of its range; groups add or remove washers to get there.
* **Test** compares how far the dial turned (in clicks, either way) with a boundary: past 3 clicks shows a sad face (large collision), otherwise a happy face. Groups change 3 to the boundary they found. A+B = home (house).

Turn the coffee stirrer back to its starting point before each launch. The dial position counts clicks (+1 clockwise, -1 counterclockwise) and does not reset by itself.

#### ~ tutorialhint

```blocks
let inputposition = 0
let status = ""
basic.forever(function () {
    inputposition = opensciedModules.dial4.position()
    if (status == "setup") {
        basic.showNumber(inputposition)
    } else if (status == "test") {
        // A larger collision turns the dial further. Change 3 to the boundary your group found.
        if (Math.abs(inputposition) > 3) {
            basic.showIcon(IconNames.Sad)
        } else {
            basic.showIcon(IconNames.Happy)
        }
    } else {
        basic.showIcon(IconNames.House)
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
2. When the download finishes, the micro:bit shows a house.

Set up the system as the Sensor System Card shows, then try a launch.

```template
// Sample force sensor system: rotary dial (teacher reference for the Lesson 12 design task, setup deck slide 19).
// OpenSciEd's sample program on the current OpenSciEd extension (v1.0.2), with one fix: test mode compares HOW FAR
// the dial turned with a boundary (small or large collision), like the accelerometer and slide samples, instead of
// which way it turned; and A+B goes home (house), as in the other two samples.
// A = setup (shows the dial position in clicks), B = test (sad face past 3 clicks = large collision, otherwise happy),
// A+B = home. Turn the coffee stirrer back to its starting point before each launch.
input.onButtonPressed(Button.A, function () {
    status = "setup"
})
input.onButtonPressed(Button.AB, function () {
    status = "home"
})
input.onButtonPressed(Button.B, function () {
    status = "test"
})
let inputposition = 0
let status = ""
status = "home"
basic.forever(function () {
    inputposition = opensciedModules.dial4.position()
    if (status == "setup") {
        basic.showNumber(inputposition)
    } else if (status == "test") {
        // A larger collision turns the dial further. Change 3 to the boundary your group found.
        if (Math.abs(inputposition) > 3) {
            basic.showIcon(IconNames.Sad)
        } else {
            basic.showIcon(IconNames.Happy)
        }
    } else {
        basic.showIcon(IconNames.House)
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
```
