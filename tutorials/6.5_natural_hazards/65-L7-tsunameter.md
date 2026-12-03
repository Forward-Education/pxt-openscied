# 6.5 L7: Local and wireless tsunameter (teacher setup)

## Before you start

This is the program for the **tsunameter station** micro:bits in Lesson 7: one for each pair of students.

The micro:bit's compass detects a magnet that students slide along a ruler, which stands in for a buoy rising and falling. It can also use live data sent by radio from a buoy over your wave tank.

Students change this program on day 2, using the student tutorial. The next steps explain each part. The last steps download it to the micro:bit. You do not need to change any code. Repeat the download for every station micro:bit.

## On start

``||basic:on start||`` sets the radio group to 1, the same group the buoys send on. It sets ``status`` to "L", for local data from the magnet and ruler, and shows **L**.

#### ~ tutorialhint

```blocks
let status = ""
radio.setGroup(1)
status = "L"
basic.showString(status)
```

## Button A: zero the reading

Pressing **A** takes the current reading as calm water height. Students do this with the magnet on the 20 cm mark. The micro:bit shows a dash and plays a short note.

#### ~ tutorialhint

```blocks
let BUOYinput = 0
let initialBUOYinput = 0
input.onButtonPressed(Button.A, function () {
    initialBUOYinput = BUOYinput
    basic.showString("-")
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
```

## Forever

``||basic:forever||`` runs again and again.

* In local mode, it estimates the distance to the magnet: the cube root of the magnetic force, multiplied by 1000 and rounded. The buoy height is that value minus the zeroed value.
* It keeps the biggest height so far in ``maxBUOYheight``.
* It sends the height to the computer with the name "Height", which students graph with ``|Show data Device|``.

#### ~ tutorialhint

```blocks
let BUOYheight = 0
let maxBUOYheight = 0
let BUOYinput = 0
let initialBUOYinput = 0
let status = ""
basic.forever(function () {
    if (status == "L") {
        BUOYinput = Math.round(1000 * input.magneticForce(Dimension.Strength) ** 0.33)
        BUOYheight = BUOYinput - initialBUOYinput
    }
    if (BUOYheight > maxBUOYheight) {
        maxBUOYheight = BUOYheight
    }
    serial.writeValue("Height", BUOYheight)
})
```

## Button B and wireless data

Pressing **B** switches between local mode (**L**) and wireless mode (**W**), and shows the letter.

In wireless mode, ``||radio:on radio received name value||`` takes each reading sent by the buoy over the wave tank, stores it as ``BUOYheight`` and graphs it as "Sensor0" or "Sensor1".

Storing the reading as ``BUOYheight`` is the one change from OpenSciEd's program. Without it, wireless mode graphed the buoy data, but the warning kept checking the last local reading, so it did not respond to the wave tank.

#### ~ tutorialhint

```blocks
let BUOYheight = 0
let label = ""
let status = ""
input.onButtonPressed(Button.B, function () {
    if (status == "W") {
        status = "L"
    } else if (status == "L") {
        status = "W"
    }
    basic.showString(status)
})
radio.onReceivedValue(function (name, value) {
    label = "Sensor" + name
    if (status == "W") {
        BUOYheight = value
        serial.writeValue(label, value)
    }
})
```

## Warnings

``DisplayNewWarning`` decides what warning to show. It is deliberately unfinished: it shows **!** for any rise at all. Students change it on day 2. If a pair gets stuck, the teacher-only tutorial `65-L7-tsunameter-MODIFY-KEY` shows one possible solution.

* Every 2 seconds, in wireless mode, the program calls ``DisplayNewWarning``. In both modes it then clears the display and resets ``maxBUOYheight``.
* Touching the logo calls ``DisplayNewWarning`` at any time, so students can test their warning in local mode.

#### ~ tutorialhint

```blocks
let maxBUOYheight = 0
let status = ""
function DisplayNewWarning () {
    if (maxBUOYheight > 0 && maxBUOYheight >= 0) {
        basic.showString("!")
    }
}
loops.everyInterval(2000, function () {
    if (status == "W") {
        DisplayNewWarning()
    }
    basic.clearScreen()
    maxBUOYheight = 0
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    DisplayNewWarning()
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
2. When the download finishes, the micro:bit shows **L**.

Repeat for each station micro:bit.

```template
// Local and wireless tsunameter starter (students change DisplayNewWarning in Lesson 7). OpenSciEd's program
// (S41218-22801-54018-77618). L = local magnet and ruler, W = wireless buoy data, A = zero the reading,
// B = switch L / W, logo = test the warning. DisplayNewWarning is deliberately unfinished: it shows "!" for any rise.
// FIX: in W mode the buoy's radio value is stored as BUOYheight, so the warning uses the live wave tank.
// OpenSciEd's kept using the last local reading.
input.onButtonPressed(Button.A, function () {
    initialBUOYinput = BUOYinput
    basic.showString("-")
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
function DisplayNewWarning () {
    if (maxBUOYheight > 0 && maxBUOYheight >= 0) {
        basic.showString("!")
    }
}
input.onButtonPressed(Button.B, function () {
    if (status == "W") {
        status = "L"
    } else if (status == "L") {
        status = "W"
    }
    basic.showString(status)
})
radio.onReceivedValue(function (name, value) {
    label = "Sensor" + name
    if (status == "W") {
        BUOYheight = value
        serial.writeValue(label, value)
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    DisplayNewWarning()
})
let BUOYheight = 0
let label = ""
let maxBUOYheight = 0
let BUOYinput = 0
let initialBUOYinput = 0
let status = ""
radio.setGroup(1)
status = "L"
basic.showString(status)
loops.everyInterval(2000, function () {
    if (status == "W") {
        DisplayNewWarning()
    }
    basic.clearScreen()
    maxBUOYheight = 0
})
basic.forever(function () {
    if (status == "L") {
        BUOYinput = Math.round(1000 * input.magneticForce(Dimension.Strength) ** 0.33)
        BUOYheight = BUOYinput - initialBUOYinput
    }
    if (BUOYheight > maxBUOYheight) {
        maxBUOYheight = BUOYheight
    }
    serial.writeValue("Height", BUOYheight)
})
```

```package
radio=radio
```
