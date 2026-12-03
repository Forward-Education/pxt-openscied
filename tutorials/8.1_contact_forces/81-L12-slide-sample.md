# 8.1 L12: Force sensor system sample: slide (teacher reference)

## Before you start

This is OpenSciEd's sample program for the **slide force sensor system** in Lesson 12. It reads the slide sensor on the Breakout Board, under a foam panel bridged across two boxes; the cart pushes the slider.

It is a teacher reference. Groups design their own code in the force sensor design tutorial, which starts blank, so use this program to prepare and to support groups that get stuck, not as a handout. The setup deck's notes on slide 14 describe this program.

It is OpenSciEd's program, moved to the current OpenSciEd extension (v1.0.2).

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

The loop reads ``slider1 %`` into a variable over and over.

* **Setup** shows the reading, so groups can record it for their 5 N launches (Part 1). The 5 N launch should move the sensor about half to two-thirds of its range; groups add or remove washers to get there.
* **Test** shows a happy face over 50% and a sad face otherwise. Groups change 50 to the boundary they found. A+B = home (house).

Push the slider back to its starting point before each launch.

#### ~ tutorialhint

```blocks
let inputslide = 0
let status = ""
basic.forever(function () {
    inputslide = opensciedModules.slider1.position()
    if (status == "setup") {
        basic.showNumber(inputslide)
    } else if (status == "test") {
        if (inputslide > 50) {
            basic.showIcon(IconNames.Happy)
        } else {
            basic.showIcon(IconNames.Sad)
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
// Sample force sensor system: slide (teacher reference for the Lesson 12 design task, setup deck slide 14).
// OpenSciEd's sample program, moved to the current OpenSciEd extension (v1.0.2).
// A = setup (shows the slider position, 0 to 100%), B = test (happy over 50%, sad otherwise), A+B = home (house).
// Push the slider back to its starting point before each launch.
input.onButtonPressed(Button.A, function () {
    status = "setup"
})
input.onButtonPressed(Button.AB, function () {
    status = "home"
})
input.onButtonPressed(Button.B, function () {
    status = "test"
})
let inputslide = 0
let status = ""
status = "home"
basic.forever(function () {
    inputslide = opensciedModules.slider1.position()
    if (status == "setup") {
        basic.showNumber(inputslide)
    } else if (status == "test") {
        if (inputslide > 50) {
            basic.showIcon(IconNames.Happy)
        } else {
            basic.showIcon(IconNames.Sad)
        }
    } else {
        basic.showIcon(IconNames.House)
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
```
