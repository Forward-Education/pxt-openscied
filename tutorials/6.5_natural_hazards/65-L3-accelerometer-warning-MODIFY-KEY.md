# 6.5 L3: Accelerometer warning, one possible solution (teacher only)

## One possible solution @showdialog

This is one possible solution to the change students make on day 2 of Lesson 3. OpenSciEd gives no answer: each pair chooses its own outputs and ranges.

The thresholds here are examples. Use this to help a pair that is stuck, not as a handout.

## DisplayNewWarning

Only ``DisplayNewWarning`` is different from the starter program. The if block is copied twice, giving three warning levels:

* **L** for more than 1500 mg, up to 3000 mg
* **M** for more than 3000 mg, up to 5000 mg
* **H** for more than 5000 mg

A micro:bit lying still reads about 1000 mg, and the strongest reading is 8000 mg.

```blocks
let maxinput = 0
function DisplayNewWarning () {
    if (maxinput > 1500 && maxinput <= 3000) {
        basic.showString("L")
    }
    if (maxinput > 3000 && maxinput <= 5000) {
        basic.showString("M")
    }
    if (maxinput > 5000) {
        basic.showString("H")
    }
}
```

## Plug in the micro:bit @showdialog

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit @showdialog

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download and test

1. Select ``|Download|`` to download the code to the micro:bit.
2. Press **B** to turn on warning mode.
3. Shake the micro:bit gently, then harder, and watch for **L**, **M** and **H**.

```template
// One possible solution for the Lesson 3 change (teacher only). OpenSciEd gives no answer.
// The starter program with DisplayNewWarning changed to three warning levels shown as single characters.
// The thresholds are examples: resting is about 1000 mg and the maximum is 8000 mg.
input.onButtonPressed(Button.A, function () {
    status = "default"
    basic.showString("A")
    basic.pause(500)
    maxinput = initialinput
})
function DisplayNewWarning () {
    if (maxinput > 1500 && maxinput <= 3000) {
        basic.showString("L")
    }
    if (maxinput > 3000 && maxinput <= 5000) {
        basic.showString("M")
    }
    if (maxinput > 5000) {
        basic.showString("H")
    }
}
input.onButtonPressed(Button.B, function () {
    status = "warn"
    basic.showString("B")
    basic.pause(500)
    maxinput = initialinput
})
let nextinput = 0
let maxinput = 0
let status = ""
let initialinput = 0
input.setAccelerometerRange(AcceleratorRange.EightG)
initialinput = input.acceleration(Dimension.Strength)
status = "default"
basic.showIcon(IconNames.Heart)
basic.pause(1000)
basic.clearScreen()
loops.everyInterval(500, function () {
    basic.clearScreen()
    if (status == "warn") {
        DisplayNewWarning()
    }
    maxinput = initialinput
})
basic.forever(function () {
    // The maximum value that can be detected is 8000 mg (or 8g)
    nextinput = input.acceleration(Dimension.Strength)
    serial.writeValue("Input", nextinput)
    if (nextinput > maxinput) {
        maxinput = nextinput
    }
})
```
