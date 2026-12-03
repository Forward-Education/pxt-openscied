# 8.1 L12: Force sensor system sample: accelerometer (teacher reference)

## Before you start

This is OpenSciEd's sample program for the **accelerometer force sensor system** in Lesson 12. The micro:bit sits in the jewelry box on a CHARGE battery; when the cart hits the box, the box jolts.

It is a teacher reference. Groups design their own code in the force sensor design tutorial, which starts blank, so use this program to prepare and to support groups that get stuck, not as a handout. The setup deck's notes on slide 7 describe this program.

One change from OpenSciEd's program: a collision jolt lasts a split second, and the original read the sensor only once per pass of the loop that also scrolls numbers and shows faces, so it usually missed the jolt. A second loop now keeps the biggest reading since the last button press.

## On start and buttons

* ``status`` starts as "home".
* **A** = setup, **B** = test, **A+B** = home. Each button also clears ``inputacceleration``, so press A or B just before each launch.

#### ~ tutorialhint

```blocks
let inputacceleration = 0
let status = ""
status = "home"
input.onButtonPressed(Button.A, function () {
    status = "setup"
    inputacceleration = 0
})
input.onButtonPressed(Button.B, function () {
    status = "test"
    inputacceleration = 0
})
input.onButtonPressed(Button.AB, function () {
    status = "home"
    inputacceleration = 0
})
```

## Keeping the biggest reading

This loop does nothing but read the accelerometer's **strength** (total acceleration in mg, so direction does not matter) and keep the biggest value in ``inputacceleration``. Resting on the table, the reading is about 1000 mg (gravity); a collision makes it jump for a split second.

#### ~ tutorialhint

```blocks
let reading = 0
let inputacceleration = 0
basic.forever(function () {
    // Forward change: keep the biggest reading since the last button press.
    reading = input.acceleration(Dimension.Strength)
    if (reading > inputacceleration) {
        inputacceleration = reading
    }
})
```

## Setup and test

* **Setup** shows ``inputacceleration``: the biggest reading since A was pressed. Groups record it for their 5 N launches (Part 1).
* **Test**: over 1400 mg shows a sad face (large collision) for 2 seconds, then clears the reading; otherwise a happy face. Groups change 1400 to the boundary they found.
* **Home** shows a house.

#### ~ tutorialhint

```blocks
let reading = 0
let inputacceleration = 0
let status = ""
basic.forever(function () {
    if (status == "setup") {
        basic.showNumber(inputacceleration)
    } else if (status == "test") {
        if (inputacceleration > 1400) {
            basic.showIcon(IconNames.Sad)
            basic.pause(2000)
            // Forward change: clear the reading after showing the result, ready for the next launch.
            inputacceleration = 0
        } else {
            basic.showIcon(IconNames.Happy)
        }
    } else {
        basic.showIcon(IconNames.House)
    }
})
```

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows a house.

Close the jewelry box as the Sensor System Card shows, then try a launch.

```template
// Sample force sensor system: accelerometer (teacher reference for the Lesson 12 design task, setup deck slide 7).
// OpenSciEd's sample program with one change: a second forever loop keeps the biggest reading since the last button
// press, so setup and test mode report the collision instead of missing it. A collision jolt lasts a split second, and the
// original read the sensor only once per pass of the loop that also scrolls numbers and shows faces.
// A = setup (shows the biggest reading), B = test (sad face = large collision, happy = small), A+B = home (house).
// Press A or B just before each launch: the button clears the reading.
input.onButtonPressed(Button.A, function () {
    status = "setup"
    inputacceleration = 0
})
input.onButtonPressed(Button.AB, function () {
    status = "home"
    inputacceleration = 0
})
input.onButtonPressed(Button.B, function () {
    status = "test"
    inputacceleration = 0
})
let reading = 0
let inputacceleration = 0
let status = ""
status = "home"
basic.forever(function () {
    // Forward change: keep the biggest reading since the last button press.
    reading = input.acceleration(Dimension.Strength)
    if (reading > inputacceleration) {
        inputacceleration = reading
    }
})
basic.forever(function () {
    if (status == "setup") {
        basic.showNumber(inputacceleration)
    } else if (status == "test") {
        if (inputacceleration > 1400) {
            basic.showIcon(IconNames.Sad)
            basic.pause(2000)
            // Forward change: clear the reading after showing the result, ready for the next launch.
            inputacceleration = 0
        } else {
            basic.showIcon(IconNames.Happy)
        }
    } else {
        basic.showIcon(IconNames.House)
    }
})
```
