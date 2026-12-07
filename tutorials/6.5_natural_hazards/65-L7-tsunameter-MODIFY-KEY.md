# 6.5 L7: Tsunameter, one possible solution (teacher only)

## One possible solution @showdialog

This is one possible solution to the change students make on day 2 of Lesson 7. OpenSciEd gives no answer: each pair chooses its own warnings and thresholds.

The thresholds here are examples. The right values depend on each station's magnet and ruler test. Use this to help a pair that is stuck, not as a handout.

## DisplayNewWarning

Only ``DisplayNewWarning`` is different from the starter program. The if block is copied, giving two warning levels:

* **1** for a height of more than 50, up to 150
* **2** for a height of more than 150

Students find their own numbers by zeroing the reading with the magnet on the 20 cm mark and watching the graph as they move the magnet between 18 cm and 22 cm.

```blocks
let maxBUOYheight = 0
function DisplayNewWarning () {
    if (maxBUOYheight > 50 && maxBUOYheight <= 150) {
        basic.showString("1")
    }
    if (maxBUOYheight > 150) {
        basic.showString("2")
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
2. Put the front edge of the magnet on the 20 cm mark and press **A** to zero the reading.
3. Move the magnet, then touch the logo to see the warning.

```template
// One possible solution for the Lesson 7 change (teacher only). OpenSciEd gives no answer.
// The starter program with DisplayNewWarning changed to two warning levels. The thresholds are examples: real
// values depend on each station's magnet and ruler test (zeroed at 20 cm).
input.onButtonPressed(Button.A, function () {
    initialBUOYinput = BUOYinput
    basic.showString("-")
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
function DisplayNewWarning () {
    if (maxBUOYheight > 50 && maxBUOYheight <= 150) {
        basic.showString("1")
    }
    if (maxBUOYheight > 150) {
        basic.showString("2")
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
