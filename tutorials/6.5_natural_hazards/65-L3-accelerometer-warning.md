# 6.5 L3: Accelerometer warning (teacher setup)

## Before you start

This is the program for the **accelerometer station** micro:bits in Lesson 3: one for each pair of students, plus one for your demonstration station.

It uses the micro:bit's built-in accelerometer. On day 1, students graph its readings and find which shakes make it flash **!**. On day 2, they change the program themselves, using the student tutorial.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code. Repeat the download for every station micro:bit.

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

* It sets the accelerometer range to 8g, so the strongest reading it can give is 8000 mg.
* It stores the first reading in ``initialinput``. The program uses this resting value as its starting point.
* It sets ``status`` to "default", so no warnings are shown yet.
* It shows a heart for one second, then clears the display.

#### ~ tutorialhint

```blocks
let status = ""
let initialinput = 0
input.setAccelerometerRange(AcceleratorRange.EightG)
initialinput = input.acceleration(Dimension.Strength)
status = "default"
basic.showIcon(IconNames.Heart)
basic.pause(1000)
basic.clearScreen()
```

## Forever

``||basic:forever||`` reads the accelerometer again and again.

* It stores the strength of the motion, in mg, in ``nextinput``. A micro:bit lying still reads about 1000 mg.
* It sends that reading to the computer with the name "Input". This is the graph students see when they select ``|Show data Device|``.
* If the reading is bigger than ``maxinput``, it keeps it, so ``maxinput`` holds the strongest shake so far.

#### ~ tutorialhint

```blocks
let nextinput = 0
let maxinput = 0
basic.forever(function () {
    // The maximum value that can be detected is 8000 mg (or 8g)
    nextinput = input.acceleration(Dimension.Strength)
    serial.writeValue("Input", nextinput)
    if (nextinput > maxinput) {
        maxinput = nextinput
    }
})
```

## Every 500 ms

``||loops:every 500 ms||`` runs twice a second.

* It clears the display.
* If ``status`` is "warn", it calls ``DisplayNewWarning`` to check the strongest shake in the last half second.
* It sets ``maxinput`` back to the resting value, ready for the next half second.

#### ~ tutorialhint

```blocks
let maxinput = 0
let status = ""
let initialinput = 0
loops.everyInterval(500, function () {
    basic.clearScreen()
    if (status == "warn") {
        DisplayNewWarning()
    }
    maxinput = initialinput
})
function DisplayNewWarning () {
    if (maxinput > 2000 && maxinput < 4000) {
        basic.showString("!")
    }
}
```

## DisplayNewWarning

``DisplayNewWarning`` holds the warning. If the strongest shake is more than 2000 mg **and** less than 4000 mg, it shows **!**.

This is the part students change on day 2, to show different warnings for low, medium and high magnitude earthquakes. If a pair gets stuck, the teacher-only tutorial `65-L3-accelerometer-warning-MODIFY-KEY` shows one possible solution.

#### ~ tutorialhint

```blocks
let maxinput = 0
function DisplayNewWarning () {
    if (maxinput > 2000 && maxinput < 4000) {
        basic.showString("!")
    }
}
```

## Buttons A and B

* **B** turns warning mode on. The micro:bit shows **B**, and from then on it can show **!**.
* **A** turns warning mode off. The micro:bit shows **A** and stops showing warnings.

Both buttons also reset ``maxinput`` to the resting value.

#### ~ tutorialhint

```blocks
let maxinput = 0
let status = ""
let initialinput = 0
input.onButtonPressed(Button.B, function () {
    status = "warn"
    basic.showString("B")
    basic.pause(500)
    maxinput = initialinput
})
input.onButtonPressed(Button.A, function () {
    status = "default"
    basic.showString("A")
    basic.pause(500)
    maxinput = initialinput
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
2. When the download finishes, the micro:bit shows a heart for one second and then clears.
3. Select ``|Show data Device|``. A graph labelled "Input" appears. Shake the micro:bit and watch the graph change.

Repeat these steps for each station micro:bit. Keep this browser window open at each station, so students can graph their data.

```template
// Accelerometer warning starter (built-in accelerometer; students change it in Lesson 3). OpenSciEd's program.
// B = warning mode, A = default mode. The strongest shake in each 500 ms window is checked against 2000-4000 mg
// and shows "!".
// Only change: removed a start-up "serial write string" that wrote the word "default" to the computer and could
// add a stray graph in Show data.
input.onButtonPressed(Button.A, function () {
    status = "default"
    basic.showString("A")
    basic.pause(500)
    maxinput = initialinput
})
function DisplayNewWarning () {
    if (maxinput > 2000 && maxinput < 4000) {
        basic.showString("!")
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
